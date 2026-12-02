'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { mapDbError } from '@/lib/errors';
import {
  updateDemographicsSchema,
  baselineSubmissionSchema,
  type UpdateDemographicsInput,
  type BaselineSubmissionInput,
} from '@/lib/schemas';
import type { Json } from '@/lib/supabase/types';

export type ActionSuccess<T = unknown> = {
  ok: true;
  data: T;
};

export type ActionFailure = {
  ok: false;
  error: string;
  fieldErrors?: Record<string, string>;
};

export type ActionResponse<T = unknown> = ActionSuccess<T> | ActionFailure;

/**
 * Server Action: Update patient demographics and identity details
 */
export async function updateDemographicsAction(
  rawData: unknown
): Promise<ActionResponse<{ message: string }>> {
  try {
    const supabase = createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (!user || authError) {
      return {
        ok: false,
        error: 'Unauthorized. Your session has expired; please sign in again.',
      };
    }

    let inputToValidate: unknown = rawData;
    if (rawData instanceof FormData) {
      const dependentsRaw = rawData.get('spouseDependents');
      let parsedDependents: unknown = [];
      if (typeof dependentsRaw === 'string' && dependentsRaw.trim()) {
        try {
          parsedDependents = JSON.parse(dependentsRaw);
        } catch {
          parsedDependents = [];
        }
      }

      inputToValidate = {
        fullName: rawData.get('fullName'),
        contactPhone: rawData.get('contactPhone') || '',
        age: rawData.get('age'),
        bloodGroup: rawData.get('bloodGroup'),
        emergencyContactName: rawData.get('emergencyContactName'),
        emergencyContactPhone: rawData.get('emergencyContactPhone'),
        emergencyContactRelation: rawData.get('emergencyContactRelation'),
        residentialAddress: rawData.get('residentialAddress') || '',
        spouseDependents: parsedDependents,
      };
    }

    const parseResult = updateDemographicsSchema.safeParse(inputToValidate);
    if (!parseResult.success) {
      const fieldErrors: Record<string, string> = {};
      parseResult.error.errors.forEach((err) => {
        const key = err.path.join('.');
        fieldErrors[key] = err.message;
      });

      return {
        ok: false,
        error: parseResult.error.errors[0]?.message || 'Validation failed. Please review the highlighted fields.',
        fieldErrors,
      };
    }

    const data: UpdateDemographicsInput = parseResult.data;

    const { error: accountError } = await supabase
      .from('accounts')
      .update({
        full_name: data.fullName,
        contact_phone: data.contactPhone || '',
      })
      .eq('id', user.id);

    if (accountError) {
      return {
        ok: false,
        error: mapDbError(accountError, 'Unable to update your name or phone number. Please try again.'),
      };
    }

    const { error: profileError } = await supabase
      .from('patient_profiles')
      .update({
        age: data.age,
        blood_group: data.bloodGroup,
        emergency_contact_name: data.emergencyContactName,
        emergency_contact_phone: data.emergencyContactPhone,
        emergency_contact_relation: data.emergencyContactRelation,
        residential_address: data.residentialAddress || '',
        spouse_dependents: (data.spouseDependents || []) as unknown as Json,
      })
      .eq('patient_id', user.id);

    if (profileError) {
      return {
        ok: false,
        error: mapDbError(profileError, 'Unable to update your demographic profile. Please try again.'),
      };
    }

    revalidatePath('/portal/patient');

    return {
      ok: true,
      data: { message: 'Profile details saved successfully.' },
    };
  } catch (err: unknown) {
    return {
      ok: false,
      error: mapDbError(err, 'An unexpected error occurred while saving your profile.'),
    };
  }
}

/**
 * Server Action: Submit self-reported medical baseline (DECISIONS D7 & D3)
 */
export async function submitBaselineAction(
  rawData: unknown
): Promise<ActionResponse<{ message: string }>> {
  try {
    const supabase = createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (!user || authError) {
      return {
        ok: false,
        error: 'Unauthorized. Your session has expired; please sign in again.',
      };
    }

    let inputToValidate: unknown = rawData;
    if (rawData instanceof FormData) {
      const conditionsRaw = rawData.get('conditions');
      const allergiesRaw = rawData.get('allergies');
      let parsedConditions: unknown = [];
      let parsedAllergies: unknown = [];

      if (typeof conditionsRaw === 'string' && conditionsRaw.trim()) {
        try {
          parsedConditions = JSON.parse(conditionsRaw);
        } catch {
          parsedConditions = conditionsRaw.split(',').map((s) => s.trim()).filter(Boolean);
        }
      }
      if (typeof allergiesRaw === 'string' && allergiesRaw.trim()) {
        try {
          parsedAllergies = JSON.parse(allergiesRaw);
        } catch {
          parsedAllergies = allergiesRaw.split(',').map((s) => s.trim()).filter(Boolean);
        }
      }

      inputToValidate = {
        conditions: parsedConditions,
        allergies: parsedAllergies,
      };
    }

    const parseResult = baselineSubmissionSchema.safeParse(inputToValidate);
    if (!parseResult.success) {
      const fieldErrors: Record<string, string> = {};
      parseResult.error.errors.forEach((err) => {
        const key = err.path.join('.');
        fieldErrors[key] = err.message;
      });

      return {
        ok: false,
        error: parseResult.error.errors[0]?.message || 'Invalid medical baseline submission.',
        fieldErrors,
      };
    }

    const { conditions, allergies }: BaselineSubmissionInput = parseResult.data;

    const { error: rpcError } = await supabase.rpc('submit_self_reported_baseline', {
      p_conditions: conditions,
      p_allergies: allergies,
    });

    if (rpcError) {
      return {
        ok: false,
        error: mapDbError(rpcError, 'Unable to save your medical baseline. Please try again.'),
      };
    }

    revalidatePath('/portal/patient');

    return {
      ok: true,
      data: { message: 'Medical baseline updated successfully.' },
    };
  } catch (err: unknown) {
    return {
      ok: false,
      error: mapDbError(err, 'An unexpected error occurred while saving your baseline.'),
    };
  }
}

/**
 * Server Action: Rotate active QR emergency token (DECISIONS D3)
 */
export async function rotateQrTokenAction(): Promise<ActionResponse<{ qrToken: string; message: string }>> {
  try {
    const supabase = createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (!user || authError) {
      return {
        ok: false,
        error: 'Unauthorized. Please sign in again.',
      };
    }

    const { data: newToken, error: rpcError } = await supabase.rpc('regenerate_qr_token');

    if (rpcError || !newToken) {
      return {
        ok: false,
        error: mapDbError(rpcError, 'Unable to regenerate your emergency QR token. Please try again.'),
      };
    }

    revalidatePath('/portal/patient');

    return {
      ok: true,
      data: {
        qrToken: newToken,
        message: 'Emergency QR code rotated. Previous physical copies are now invalid.',
      },
    };
  } catch (err: unknown) {
    return {
      ok: false,
      error: mapDbError(err, 'An unexpected error occurred while rotating your QR token.'),
    };
  }
}
