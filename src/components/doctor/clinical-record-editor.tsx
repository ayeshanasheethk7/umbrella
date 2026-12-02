'use client';

import React, { useState, useEffect, useTransition } from 'react';
import { Save, Plus, Trash2, AlertTriangle, ShieldCheck, Clock, RefreshCw, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge, AllergyAlert } from '@/components/ui/badge';
import { MedicationsSection, SurgeriesSection } from './clinical-list-sections';
import { updateClinicalRecordAction } from '@/app/portal/doctor/actions';
import type { ClinicalRecordRow, MedicationItem, SurgeryItem } from '@/lib/supabase/types';
import { cn } from '@/lib/utils';

export interface ClinicalRecordEditorProps {
  patientId: string;
  initialRecord: ClinicalRecordRow;
  onRecordUpdated?: (updated: ClinicalRecordRow, verifyingDoctorName: string) => void;
  onDirtyChange?: (dirty: boolean) => void;
  onReloadRequest?: () => void;
}

const inpCls =
  'h-[44px] min-h-[44px] rounded-xl ios-glass-input px-3 text-base text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-action';
const delCls =
  'min-h-[44px] min-w-[44px] p-2 rounded-lg text-text-secondary hover:text-clinical-critical-text flex items-center justify-center';

const Tag = ({ text, onRemove, isCrit }: { text: string; onRemove: () => void; isCrit?: boolean }) => (
  <span
    className={cn(
      'inline-flex items-center gap-1 pl-3.5 pr-1 py-0.5 rounded-full text-xs font-semibold min-h-[44px]',
      isCrit ? 'ios-glass-card-critical text-clinical-critical-text' : 'ios-glass-pill text-text-primary'
    )}
  >
    <span>{text}</span>
    <button type="button" onClick={onRemove} className={delCls} aria-label={`Remove ${text}`}>
      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
    </button>
  </span>
);

export const ClinicalRecordEditor: React.FC<ClinicalRecordEditorProps> = ({
  patientId,
  initialRecord,
  onRecordUpdated,
  onDirtyChange,
  onReloadRequest,
}) => {
  const [conditions, setConditions] = useState<string[]>(initialRecord.medical_conditions || []);
  const [newCond, setNewCond] = useState('');
  const [allergies, setAllergies] = useState<string[]>(initialRecord.allergies || []);
  const [newAllergy, setNewAllergy] = useState('');
  const [meds, setMeds] = useState<MedicationItem[]>(
    Array.isArray(initialRecord.current_medication)
      ? (initialRecord.current_medication as unknown as MedicationItem[])
      : []
  );
  const [surgeries, setSurgeries] = useState<SurgeryItem[]>(
    Array.isArray(initialRecord.previous_surgeries)
      ? (initialRecord.previous_surgeries as unknown as SurgeryItem[])
      : []
  );

  const [expectedUpdatedAt, setExpectedUpdatedAt] = useState(initialRecord.updated_at);
  const [isPending, startTransition] = useTransition();
  const [conflictError, setConflictError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const isVerified = initialRecord.is_doctor_verified;
  const s = JSON.stringify;
  const isDirty =
    s(conditions) !== s(initialRecord.medical_conditions || []) ||
    s(allergies) !== s(initialRecord.allergies || []) ||
    s(meds) !== s(initialRecord.current_medication || []) ||
    s(surgeries) !== s(initialRecord.previous_surgeries || []);
  const canSave = isDirty || !isVerified;

  useEffect(() => {
    onDirtyChange?.(isDirty);
  }, [isDirty, onDirtyChange]);

  const handleSave = () => {
    setErr(null);
    setConflictError(null);
    setSuccessMsg(null);
    startTransition(async () => {
      const res = await updateClinicalRecordAction({
        patient_id: patientId,
        expectedUpdatedAt,
        medical_conditions: conditions,
        current_medication: meds,
        previous_surgeries: surgeries,
        allergies,
      });
      if (res.ok) {
        setExpectedUpdatedAt(res.data.record.updated_at);
        setSuccessMsg('Clinical record updated and physician verified successfully.');
        onRecordUpdated?.(res.data.record, res.data.verifyingDoctorName);
      } else if (res.conflict) {
        setConflictError(res.error);
      } else {
        setErr(res.error);
      }
    });
  };

  return (
    <div className="space-y-6">
      {conflictError && (
        <div role="alert" className="rounded-2xl border-2 border-clinical-pending bg-clinical-pending/10 p-4 text-clinical-pending-text">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex-1 text-sm">
              <p className="font-bold text-base">Concurrency Conflict Detected</p>
              <p className="mt-1 leading-relaxed">{conflictError}</p>
              <div className="mt-3">
                <Button type="button" variant="secondary" size="sm" onClick={onReloadRequest} className="min-h-[44px]">
                  <RefreshCw className="mr-2 h-4 w-4" aria-hidden="true" /> Reload Latest Record
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {successMsg && (
        <div role="status" className="rounded-2xl border border-clinical-verified/30 bg-clinical-verified/10 p-3.5 text-xs text-clinical-verified-text flex items-center gap-2 font-medium">
          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{successMsg}</span>
        </div>
      )}

      {err && (
        <div role="alert" className="rounded-2xl border border-clinical-critical/30 bg-clinical-critical/10 p-3.5 text-xs text-clinical-critical-text font-medium">
          {err}
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-surface border border-black/10">
        <div className="flex items-center gap-2 flex-wrap">
          {isVerified ? (
            <Badge variant="verified" icon={<ShieldCheck className="h-4 w-4" />}>
              Doctor Verified Record
            </Badge>
          ) : (
            <Badge variant="pending" icon={<Clock className="h-4 w-4" />}>
              Self-Reported Baseline (Unverified)
            </Badge>
          )}
          <span className="text-xs text-text-body-secondary">
            Updated: {new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(expectedUpdatedAt))}
          </span>
        </div>
        <Button
          type="button"
          variant="primary"
          size="default"
          isLoading={isPending}
          disabled={!canSave || Boolean(conflictError)}
          onClick={handleSave}
          className="min-h-[44px] sm:w-auto w-full"
        >
          <Save className="mr-2 h-4 w-4" aria-hidden="true" />
          {!isVerified && !isDirty ? 'Verify Medical Baseline' : 'Save & Verify Record'}
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Critical Allergies</CardTitle>
          <CardDescription className="text-xs">Substances causing adverse reactions.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <AllergyAlert allergies={allergies} />
          <div className="flex flex-wrap gap-2 pt-2">
            {allergies.map((a, i) => (
              <Tag key={i} text={a} onRemove={() => setAllergies(allergies.filter((_, idx) => idx !== i))} isCrit />
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const v = newAllergy.trim();
              if (v && !allergies.includes(v)) {
                setAllergies([...allergies, v]);
                setNewAllergy('');
              }
            }}
            className="flex gap-2"
          >
            <input type="text" value={newAllergy} onChange={(e) => setNewAllergy(e.target.value)} placeholder="Add critical allergy..." className={cn(inpCls, 'flex-1')} />
            <Button type="submit" variant="secondary" size="default" className="min-h-[44px]">
              <Plus className="mr-1.5 h-4 w-4" aria-hidden="true" /> Add
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Chronic Medical Conditions</CardTitle>
          <CardDescription className="text-xs">Active diagnoses and conditions.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {conditions.length === 0 ? (
              <p className="text-xs text-text-body-secondary italic">No conditions on file.</p>
            ) : (
              conditions.map((c, i) => (
                <Tag key={i} text={c} onRemove={() => setConditions(conditions.filter((_, idx) => idx !== i))} />
              ))
            )}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const v = newCond.trim();
              if (v && !conditions.includes(v)) {
                setConditions([...conditions, v]);
                setNewCond('');
              }
            }}
            className="flex gap-2"
          >
            <input type="text" value={newCond} onChange={(e) => setNewCond(e.target.value)} placeholder="Add chronic condition..." className={cn(inpCls, 'flex-1')} />
            <Button type="submit" variant="secondary" size="default" className="min-h-[44px]">
              <Plus className="mr-1.5 h-4 w-4" aria-hidden="true" /> Add
            </Button>
          </form>
        </CardContent>
      </Card>

      <MedicationsSection meds={meds} onChange={setMeds} />
      <SurgeriesSection surgeries={surgeries} onChange={setSurgeries} />
    </div>
  );
};
