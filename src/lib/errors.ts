/**
 * Friendly error mappers for MediQR
 * Translates low-level network, auth, and Postgres errors into calm user-facing messages
 * per Rule 02 #7 (never expose raw DB errors or stack traces).
 */

function extractMessage(err: unknown): string {
  if (!err) return '';
  if (typeof err === 'string') return err;
  if (err instanceof Error) return err.message;
  if (typeof err === 'object' && 'message' in err) {
    const msg = (err as { message?: unknown }).message;
    return typeof msg === 'string' ? msg : '';
  }
  return '';
}

export function mapAuthError(err: unknown): string {
  const raw = extractMessage(err).trim();
  const lower = raw.toLowerCase();

  if (
    lower.includes('failed to fetch') ||
    lower.includes('networkerror') ||
    lower.includes('fetch failed') ||
    lower.includes('load failed') ||
    lower.includes('err_name_not_resolved') ||
    lower.includes('network request failed')
  ) {
    return 'Unable to reach the authentication service. Please check your internet connection or verify the Supabase configuration and try again.';
  }

  if (lower.includes('invalid login credentials') || lower.includes('invalid_credentials')) {
    return 'Invalid email or password. Please check your credentials and try again.';
  }

  if (lower.includes('email not confirmed')) {
    return 'Please confirm your email address using the verification link we sent you before signing in.';
  }

  if (lower.includes('user already registered') || lower.includes('already been registered')) {
    return 'An account with this email already exists. Try signing in instead.';
  }

  if (lower.includes('too many requests') || lower.includes('rate limit')) {
    return 'Too many sign-in attempts. Please wait a minute and try again.';
  }

  if (lower.includes('password should be at least') || lower.includes('weak_password')) {
    return 'Please choose a stronger password (at least 8 characters).';
  }

  if (lower.includes('database error') || lower.includes('unexpected_failure')) {
    return 'The authentication service could not complete this request. Please try again in a moment.';
  }

  return 'Authentication could not be completed. Please review your details and try again.';
}

export function mapDbError(err: unknown, fallback: string): string {
  const raw = extractMessage(err).trim();
  const lower = raw.toLowerCase();

  if (!raw) return fallback;

  if (
    lower.includes('failed to fetch') ||
    lower.includes('networkerror') ||
    lower.includes('fetch failed')
  ) {
    return 'Unable to connect to the clinical database. Please check your connection and try again.';
  }

  if (lower.includes('doctor-verified') || lower.includes('already doctor-verified')) {
    return 'This medical baseline has been officially verified by a physician and can no longer be self-edited. Please consult your doctor for updates.';
  }

  if (lower.includes('too many entries')) {
    return 'Maximum 50 conditions and 50 allergies are permitted per submission.';
  }

  if (lower.includes('permission denied') || lower.includes('insufficient privileges') || lower.includes('row-level security')) {
    return 'You do not have permission to perform this action.';
  }

  if (lower.includes('duplicate key') || lower.includes('unique constraint')) {
    return 'A conflicting record already exists. Please refresh and try again.';
  }

  if (lower.includes('stale record') || lower.includes('conflict')) {
    return 'This clinical record was updated by another session. Reload the latest version before saving.';
  }

  return fallback;
}
