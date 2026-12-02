-- MediQR Hardening Migration: 0002_mediqr_hardening.sql
-- Security, privacy, and search integrity fixes over 0001_umbrella_schema.sql
-- Compliance: AGENTS.md (N1, N3, N10), DECISIONS.md (D1-D9), Rule 04

-- 1. Close QR revocation bypass (S1):
-- Emergency triage RPC MUST match strictly by p.qr_token = lookup_token (never p.patient_id).
create or replace function public.get_emergency_triage_by_token(lookup_token uuid)
returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'full_name', a.full_name,
    'contact_phone', a.contact_phone,
    'patient_code', p.patient_code,
    'age', p.age,
    'blood_group', p.blood_group,
    'emergency_contact_name', p.emergency_contact_name,
    'emergency_contact_phone', p.emergency_contact_phone,
    'emergency_contact_relation', p.emergency_contact_relation,
    'medical_conditions', coalesce(c.medical_conditions, '{}'),
    'current_medication', coalesce(c.current_medication, '[]'::jsonb),
    'previous_surgeries', coalesce(c.previous_surgeries, '[]'::jsonb),
    'allergies', coalesce(c.allergies, '{}'),
    'last_appointment_date', c.last_appointment_date,
    'is_doctor_verified', coalesce(c.is_doctor_verified, false),
    'updated_at', c.updated_at
  )
  from public.patient_profiles p
  join public.accounts a on a.id = p.patient_id
  left join public.clinical_records c on c.patient_id = p.patient_id
  where p.qr_token = lookup_token;
$$;
revoke all on function public.get_emergency_triage_by_token(uuid) from public, anon, authenticated;
grant execute on function public.get_emergency_triage_by_token(uuid) to anon, authenticated;

-- 2. Restrict doctor appointment update ownership (S2):
-- Approved physicians may only update/complete/cancel their own appointments.
drop policy if exists ap_update_doctor on public.appointments;
create policy ap_update_doctor on public.appointments
  for update to authenticated
  using ((select public.is_approved_doctor()) and doctor_id = (select auth.uid()))
  with check ((select public.is_approved_doctor()) and doctor_id = (select auth.uid()));

-- 3. Allow patients to read their verifying physician's name (S3):
-- Covers both appointment physicians and the doctor who verified clinical_records.
drop policy if exists accounts_select_my_doctors on public.accounts;
create policy accounts_select_my_doctors on public.accounts
  for select to authenticated
  using (
    role = 'doctor'
    and (
      exists (
        select 1 from public.appointments ap
        where ap.doctor_id = accounts.id and ap.patient_id = (select auth.uid())
      )
      or exists (
        select 1 from public.clinical_records cr
        where cr.last_updated_by_doctor_id = accounts.id and cr.patient_id = (select auth.uid())
      )
    )
  );

-- 4. Harden patient_profiles age check, default MQR- patient code prefix, and safe signup trigger (S4):
do $$
begin
  alter table public.patient_profiles
    add constraint patient_profiles_age_chk check (age >= 0 and age <= 130);
exception
  when duplicate_object then null;
end $$;

alter table public.patient_profiles
  alter column patient_code set default ('MQR-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6)));

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  meta jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
  v_role public.user_role := case when meta->>'role' = 'doctor'
    then 'doctor'::public.user_role else 'patient'::public.user_role end;
  v_age integer := case
    when (meta->>'age') ~ '^\d{1,3}$' then least(greatest((meta->>'age')::int, 0), 130)
    else 0
  end;
begin
  insert into public.accounts (
    id,
    email,
    role,
    full_name,
    contact_phone,
    medical_license_number,
    specialization,
    doctor_status
  ) values (
    new.id,
    new.email,
    v_role,
    coalesce(nullif(meta->>'full_name', ''), 'Unknown'),
    coalesce(meta->>'contact_phone', ''),
    case when v_role = 'doctor' then meta->>'medical_license_number' end,
    case when v_role = 'doctor' then meta->>'specialization' end,
    case when v_role = 'doctor' then 'pending' end
  );

  if v_role = 'patient' then
    insert into public.patient_profiles (
      patient_id,
      age,
      blood_group,
      emergency_contact_name,
      emergency_contact_phone,
      emergency_contact_relation
    ) values (
      new.id,
      v_age,
      case when meta->>'blood_group' in ('A+','A-','B+','B-','AB+','AB-','O+','O-')
        then meta->>'blood_group' else 'Unknown' end,
      coalesce(meta->>'emergency_contact_name', ''),
      coalesce(meta->>'emergency_contact_phone', ''),
      coalesce(meta->>'emergency_contact_relation', '')
    );
  end if;

  return new;
end $$;
revoke all on function public.handle_new_user() from public, anon, authenticated;

-- 5. Digit-normalized phone lookup RPC for approved physicians (F3):
-- Strips punctuation/dashes/spaces from stored numbers so '+1-555-0101' matches '5550101'.
create or replace function public.search_patients_by_phone_digits(p_digits text)
returns table (patient_id uuid)
language plpgsql stable security definer set search_path = '' as $$
declare
  v_digits text := regexp_replace(coalesce(p_digits, ''), '\D', '', 'g');
begin
  if not public.is_approved_doctor() then
    raise exception 'Insufficient privileges';
  end if;

  if length(v_digits) < 7 then
    return;
  end if;

  return query
  select distinct p.patient_id
  from public.patient_profiles p
  join public.accounts a on a.id = p.patient_id
  where regexp_replace(coalesce(a.contact_phone, ''), '\D', '', 'g') like '%' || v_digits || '%'
     or regexp_replace(coalesce(p.emergency_contact_phone, ''), '\D', '', 'g') like '%' || v_digits || '%'
  limit 20;
end $$;
revoke all on function public.search_patients_by_phone_digits(text) from public, anon, authenticated;
grant execute on function public.search_patients_by_phone_digits(text) to authenticated;
