'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { User, Stethoscope, AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs } from '@/components/ui/tabs';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { createClient } from '@/lib/supabase/client';
import { patientSignupSchema, doctorSignupSchema } from '@/lib/schemas';
import { mapAuthError } from '@/lib/errors';
import { PatientSignupForm } from '@/components/auth/patient-signup-form';
import { DoctorSignupForm } from '@/components/auth/doctor-signup-form';

function SignupContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialRoleParam = searchParams.get('role');
  const [role, setRole] = useState<'patient' | 'doctor'>(
    initialRoleParam === 'doctor' ? 'doctor' : 'patient'
  );

  useEffect(() => {
    if (initialRoleParam === 'doctor' || initialRoleParam === 'patient') {
      setRole(initialRoleParam);
    }
  }, [initialRoleParam]);

  const [authError, setAuthError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [doctorPendingNotice, setDoctorPendingNotice] = useState<{
    needsEmailConfirmation: boolean;
  } | null>(null);
  const [confirmationNotice, setConfirmationNotice] = useState<string | null>(null);

  const handlePatientSubmit = async (
    formData: Record<string, unknown>,
    setFieldErrors: (e: Record<string, string>) => void
  ) => {
    setAuthError(null);
    setFieldErrors({});

    const result = patientSignupSchema.safeParse(formData);
    if (!result.success) {
      const errors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) errors[String(err.path[0])] = err.message;
      });
      setFieldErrors(errors);
      return;
    }

    setIsLoading(true);
    try {
      const supabase = createClient();
      const emailRedirectTo = `${window.location.origin}/auth/callback?next=/portal/patient`;
      const { data, error } = await supabase.auth.signUp({
        email: result.data.email,
        password: result.data.password,
        options: {
          emailRedirectTo,
          data: {
            role: 'patient',
            full_name: result.data.fullName,
            contact_phone: result.data.contactPhone,
            age: result.data.age,
            blood_group: result.data.bloodGroup,
            emergency_contact_name: result.data.emergencyContactName,
            emergency_contact_phone: result.data.emergencyContactPhone,
            emergency_contact_relation: result.data.emergencyContactRelation,
          },
        },
      });

      if (error) {
        setAuthError(mapAuthError(error));
        setIsLoading(false);
        return;
      }

      if (!data.session) {
        setConfirmationNotice(
          'Account created successfully! Check your email to confirm your account, then sign in.'
        );
        setIsLoading(false);
        return;
      }

      window.location.assign('/portal/patient');
    } catch (err) {
      setAuthError(mapAuthError(err));
      setIsLoading(false);
    }
  };

  const handleDoctorSubmit = async (
    formData: Record<string, unknown>,
    setFieldErrors: (e: Record<string, string>) => void
  ) => {
    setAuthError(null);
    setFieldErrors({});

    const result = doctorSignupSchema.safeParse(formData);
    if (!result.success) {
      const errors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) errors[String(err.path[0])] = err.message;
      });
      setFieldErrors(errors);
      return;
    }

    setIsLoading(true);
    try {
      const supabase = createClient();
      const emailRedirectTo = `${window.location.origin}/auth/callback?next=/portal/doctor/pending`;
      const { data, error } = await supabase.auth.signUp({
        email: result.data.email,
        password: result.data.password,
        options: {
          emailRedirectTo,
          data: {
            role: 'doctor',
            full_name: result.data.fullName,
            contact_phone: result.data.contactPhone,
            medical_license_number: result.data.medicalLicenseNumber,
            specialization: result.data.specialization,
          },
        },
      });

      if (error) {
        setAuthError(mapAuthError(error));
        setIsLoading(false);
        return;
      }

      setDoctorPendingNotice({ needsEmailConfirmation: !data.session });
      setIsLoading(false);
    } catch (err) {
      setAuthError(mapAuthError(err));
      setIsLoading(false);
    }
  };

  if (doctorPendingNotice) {
    return (
      <div className="flex min-h-[calc(100vh-140px)] items-center justify-center px-4 py-12">
        <Card className="w-full max-w-lg shadow-ceiling">
          <CardHeader className="text-center pb-6">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-clinical-pending/12 text-clinical-pending-text">
              <Clock className="h-7 w-7" aria-hidden="true" />
            </div>
            <CardTitle className="text-2xl font-bold tracking-tight text-text-primary">
              Verification Pending
            </CardTitle>
            <CardDescription className="text-base text-text-body-secondary mt-2">
              Physician accounts require administrative license verification.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-text-body-secondary leading-relaxed">
              Your registration has been recorded with status{' '}
              <strong className="text-clinical-pending-text">pending</strong>. Clinical lookup and charting
              privileges remain locked until your license is verified.
            </p>
            {doctorPendingNotice.needsEmailConfirmation && (
              <div className="rounded-xl bg-accent-action/10 border border-accent-action/20 p-3 text-xs text-text-primary leading-relaxed">
                Check your inbox to confirm your email address before signing in.
              </div>
            )}
            <div className="pt-2">
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                onClick={() => router.push('/login')}
              >
                Proceed to Sign In
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (confirmationNotice) {
    return (
      <div className="flex min-h-[calc(100vh-140px)] items-center justify-center px-4 py-12">
        <Card className="w-full max-w-lg shadow-ceiling">
          <CardHeader className="text-center pb-6">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-clinical-verified/12 text-clinical-verified-text">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </div>
            <CardTitle className="text-2xl font-bold tracking-tight text-text-primary">
              Check Your Email
            </CardTitle>
            <CardDescription className="text-base text-text-body-secondary mt-2">
              Confirmation link dispatched
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-text-body-secondary leading-relaxed">
              {confirmationNotice}
            </p>
            <div className="pt-2">
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                onClick={() => router.push('/login')}
              >
                Return to Sign In
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100vh-140px)] items-center justify-center px-4 py-12">
      <Card className="w-full max-w-xl shadow-ceiling">
        <CardHeader className="text-center pb-4">
          <p className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-royal-600 mb-1">
            MediQR Onboarding
          </p>
          <CardTitle className="font-display text-2xl font-extrabold tracking-[-0.03em] text-navy">
            Create your{' '}
            <span className="h1-accent text-[1.12em]">MediQR ID</span>
          </CardTitle>
          <CardDescription className="text-sm text-text-body-secondary mt-1.5">
            Choose your account type to issue emergency credentials or request physician access.
          </CardDescription>

          <div className="flex justify-center pt-4">
            <Tabs
              tabs={[
                {
                  id: 'patient',
                  label: 'Patient ID',
                  icon: <User className="h-4 w-4" />,
                },
                {
                  id: 'doctor',
                  label: 'Physician',
                  icon: <Stethoscope className="h-4 w-4" />,
                },
              ]}
              activeTab={role}
              onChange={(tabId) => {
                setRole(tabId as 'patient' | 'doctor');
                setAuthError(null);
              }}
            />
          </div>
        </CardHeader>

        <CardContent>
          {authError && (
            <div
              className="mb-5 flex items-start gap-3 rounded-2xl ios-glass-card-critical p-4 text-sm text-clinical-critical-text"
              role="alert"
            >
              <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="leading-snug">{authError}</div>
            </div>
          )}

          {role === 'patient' ? (
            <PatientSignupForm
              isLoading={isLoading}
              onSubmit={handlePatientSubmit}
            />
          ) : (
            <DoctorSignupForm
              isLoading={isLoading}
              onSubmit={handleDoctorSubmit}
            />
          )}

          <div className="mt-6 text-center text-sm text-text-body-secondary border-t border-black/5 pt-5">
            Already have a MediQR account?{' '}
            <Link
              href="/login"
              className="font-medium text-accent-action hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-action rounded-sm"
            >
              Sign In
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function SignupPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[calc(100vh-140px)] items-center justify-center text-sm text-text-body-secondary">
          Loading registration...
        </div>
      }
    >
      <SignupContent />
    </Suspense>
  );
}
