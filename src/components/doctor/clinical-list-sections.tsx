'use client';

import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { surgeryYearRegex } from '@/lib/schemas';
import type { MedicationItem, SurgeryItem } from '@/lib/supabase/types';
import { cn } from '@/lib/utils';

const inpCls =
  'h-[44px] min-h-[44px] rounded-xl ios-glass-input px-3 text-base text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-action';
const delCls =
  'min-h-[44px] min-w-[44px] p-2 rounded-lg text-text-secondary hover:text-clinical-critical-text flex items-center justify-center';

export function MedicationsSection({
  meds,
  onChange,
}: {
  meds: MedicationItem[];
  onChange: (next: MedicationItem[]) => void;
}) {
  const [mName, setMName] = useState('');
  const [mDosage, setMDosage] = useState('');
  const [mFreq, setMFreq] = useState('');

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Current Medications</CardTitle>
        <CardDescription className="text-xs">Active prescriptions and dosages.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="divide-y divide-black/5">
          {meds.length === 0 ? (
            <p className="text-xs text-text-body-secondary italic py-2">No medications on file.</p>
          ) : (
            meds.map((m, i) => (
              <div key={i} className="flex items-center justify-between py-2">
                <div>
                  <p className="text-sm font-semibold text-text-primary">{m.name}</p>
                  <p className="text-xs text-text-body-secondary">{m.dosage} &bull; {m.frequency}</p>
                </div>
                <button type="button" onClick={() => onChange(meds.filter((_, idx) => idx !== i))} className={delCls} aria-label={`Remove medication ${m.name}`}>
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ))
          )}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (mName.trim() && mDosage.trim() && mFreq.trim()) {
              onChange([...meds, { name: mName.trim(), dosage: mDosage.trim(), frequency: mFreq.trim() }]);
              setMName('');
              setMDosage('');
              setMFreq('');
            }
          }}
          className="grid grid-cols-1 sm:grid-cols-4 gap-2 pt-2"
        >
          <input type="text" value={mName} onChange={(e) => setMName(e.target.value)} placeholder="Medication name" className={inpCls} />
          <input type="text" value={mDosage} onChange={(e) => setMDosage(e.target.value)} placeholder="Dosage (e.g. 5mg)" className={inpCls} />
          <input type="text" value={mFreq} onChange={(e) => setMFreq(e.target.value)} placeholder="Frequency" className={inpCls} />
          <Button type="submit" variant="secondary" size="default" className="min-h-[44px]">
            <Plus className="mr-1.5 h-4 w-4" aria-hidden="true" /> Add
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

export function SurgeriesSection({
  surgeries,
  onChange,
}: {
  surgeries: SurgeryItem[];
  onChange: (next: SurgeryItem[]) => void;
}) {
  const [sProc, setSProc] = useState('');
  const [sYear, setSYear] = useState('');
  const [surgeryError, setSurgeryError] = useState<string | null>(null);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Previous Surgeries</CardTitle>
        <CardDescription className="text-xs">Past surgical procedures.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="divide-y divide-black/5">
          {surgeries.length === 0 ? (
            <p className="text-xs text-text-body-secondary italic py-2">No surgeries recorded.</p>
          ) : (
            surgeries.map((sItem, i) => (
              <div key={i} className="flex items-center justify-between py-2">
                <div>
                  <p className="text-sm font-semibold text-text-primary">{sItem.procedure}</p>
                  <p className="text-xs text-text-body-secondary">Year: {sItem.year}</p>
                </div>
                <button type="button" onClick={() => onChange(surgeries.filter((_, idx) => idx !== i))} className={delCls} aria-label={`Remove surgery ${sItem.procedure}`}>
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ))
          )}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const proc = sProc.trim();
            const yr = sYear.trim();
            if (!proc) {
              setSurgeryError('Enter a surgical procedure name.');
              return;
            }
            if (!surgeryYearRegex.test(yr)) {
              setSurgeryError('Year must be a valid 4-digit year (1900–2099).');
              return;
            }
            setSurgeryError(null);
            onChange([...surgeries, { procedure: proc, year: yr }]);
            setSProc('');
            setSYear('');
          }}
          className="space-y-2 pt-2"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <input type="text" value={sProc} onChange={(e) => setSProc(e.target.value)} placeholder="Procedure" className={cn(inpCls, 'sm:col-span-2')} />
            <div className="flex gap-2">
              <input type="text" inputMode="numeric" maxLength={4} value={sYear} onChange={(e) => setSYear(e.target.value)} placeholder="YYYY" className={cn(inpCls, 'w-full')} />
              <Button type="submit" variant="secondary" size="default" className="min-h-[44px] shrink-0">
                <Plus className="mr-1.5 h-4 w-4" aria-hidden="true" /> Add
              </Button>
            </div>
          </div>
          {surgeryError && (
            <p className="text-xs font-medium text-clinical-critical-text" role="alert">
              {surgeryError}
            </p>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
