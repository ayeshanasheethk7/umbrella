import React from 'react';
import { AlertOctagon } from 'lucide-react';

interface TriageAllergiesAlertProps {
  allergies: string[];
}

/**
 * High-contrast critical allergy alert banner using design system tokens.
 * Non-negotiables: N1, N7, N8, D10
 */
export const TriageAllergiesAlert: React.FC<TriageAllergiesAlertProps> = ({ allergies }) => {
  if (!allergies || allergies.length === 0) {
    return (
      <section className="ios-glass-card rounded-[22px] p-5">
        <div className="flex items-center gap-2 mb-2">
          <AlertOctagon className="w-5 h-5 text-text-body-secondary shrink-0" aria-hidden="true" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-text-body-secondary">
            Allergies
          </h3>
        </div>
        <p className="text-sm text-text-body-secondary">
          No known drug or environmental allergies reported.
        </p>
      </section>
    );
  }

  return (
    <section
      role="alert"
      className="rounded-[20px] border-2 border-clinical-critical bg-[#fff5f5] p-4 sm:p-5 shadow-ceiling"
    >
      <div className="flex items-center gap-2 mb-2.5">
        <AlertOctagon className="w-5 h-5 text-clinical-critical-text shrink-0" aria-hidden="true" />
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-clinical-critical-text">
          CRITICAL ALLERGIES ALERT
        </h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {allergies.map((allergy, idx) => (
          <span
            key={idx}
            className="px-3.5 py-1.5 bg-clinical-critical text-white text-base font-bold rounded-xl"
          >
            {allergy}
          </span>
        ))}
      </div>
    </section>
  );
};
