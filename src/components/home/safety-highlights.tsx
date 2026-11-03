import React from 'react';
import { PhoneCall, Lock, HeartPulse } from 'lucide-react';

export const SafetyHighlights: React.FC = () => {
  return (
    <section className="w-full max-w-5xl px-4 py-16 md:py-24">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-[22px] ios-glass-card p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl ios-glass-pill shadow-xs text-clinical-critical mb-4">
            <PhoneCall className="h-5 w-5" />
          </div>
          <h3 className="text-base font-bold text-text-primary">56px One-Tap Call</h3>
          <p className="mt-2 text-xs text-text-body-secondary leading-relaxed">
            First responders can immediately dial primary emergency contacts directly from roadside triage
            screens with zero delay or login gates.
          </p>
        </div>

        <div className="rounded-[22px] ios-glass-card p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl ios-glass-pill shadow-xs text-accent-action mb-4">
            <Lock className="h-5 w-5" />
          </div>
          <h3 className="text-base font-bold text-text-primary">Zero Address Leaks (N1)</h3>
          <p className="mt-2 text-xs text-text-body-secondary leading-relaxed">
            Residential addresses and dependents are completely excluded from emergency database RPC projections,
            preventing physical home burglaries during accidents.
          </p>
        </div>

        <div className="rounded-[22px] ios-glass-card p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl ios-glass-pill shadow-xs text-clinical-verified mb-4">
            <HeartPulse className="h-5 w-5" />
          </div>
          <h3 className="text-base font-bold text-text-primary">Verified Clinical Badges</h3>
          <p className="mt-2 text-xs text-text-body-secondary leading-relaxed">
            Clear visual distinction between patient self-reported baselines and licensed physician
            verified medical history.
          </p>
        </div>
      </div>
    </section>
  );
};
