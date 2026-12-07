'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Shield, AlertCircle, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { loginSchema } from '@/lib/schemas';
import { safeNext } from '@/lib/utils';
import { mapAuthError } from '@/lib/errors';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

function LoginForm() {
  const searchParams = useSearchParams();
  const nextUrl = searchParams.get('next');
  const callbackError = searchParams.get('error');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [authError, setAuthError] = useState<string | null>(
    callbackError === 'auth_callback_failed'
      ? 'Email verification link expired or was already used. Please sign in or request a new confirmation.'
      : null
  );
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setFieldErrors({});

    const result = loginSchema.safeParse({ email, password });
    if (!result.success) {
      const errors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) {
          errors[String(err.path[0])] = err.message;
        }
      });
      setFieldErrors(errors);
      return;
    }

    setIsLoading(true);

    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signInWithPassword({
        email: result.data.email,
        password: result.data.password,
      });

      if (error) {
        setAuthError(mapAuthError(error));
        setIsLoading(false);
        return;
      }

      if (data.user) {
        // Query server role & doctor status from public.accounts per Non-negotiable N3
        const { data: account } = await supabase
          .from('accounts')
          .select('role, doctor_status')
          .eq('id', data.user.id)
          .single();

        const defaultTarget =
          account?.role === 'doctor'
            ? account.doctor_status === 'approved'
              ? '/portal/doctor'
              : '/portal/doctor/pending'
            : '/portal/patient';

        const destination = nextUrl ? safeNext(nextUrl, defaultTarget) : defaultTarget;

        window.location.assign(destination);
      }
    } catch (err) {
      setAuthError(mapAuthError(err));
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md shadow-ceiling">
      <CardHeader className="text-center pb-6">
        <div
          style={{ background: 'linear-gradient(135deg, #101E3C, #1D4ED8)' }}
          className="mx-auto mb-3.5 flex h-12 w-12 items-center justify-center rounded-[14px] text-white shadow-[0_6px_18px_rgba(29,78,216,0.28)]"
        >
          <Shield className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-royal-600 mb-1">
          Secure Access
        </p>
        <CardTitle className="font-display text-2xl font-extrabold tracking-[-0.03em] text-navy">
          Sign in to{' '}
          <span className="h1-accent text-[1.12em]">MediQR</span>
        </CardTitle>
        <CardDescription className="text-sm text-text-body-secondary mt-1.5">
          Access your emergency medical ID or physician clinical workspace.
        </CardDescription>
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

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <Input
            id="login-email"
            type="email"
            label="Email Address"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={fieldErrors.email}
            placeholder="patient@example.com"
          />

          <Input
            id="login-password"
            type={showPassword ? 'text' : 'password'}
            label="Password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={fieldErrors.password}
            placeholder="Enter your password"
            rightElement={
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg text-text-body-secondary hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-action"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            }
          />

          <Button
            type="submit"
            variant="navy"
            size="lg"
            className="w-full mt-2 font-semibold"
            isLoading={isLoading}
          >
            Sign In
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-text-body-secondary border-t border-black/5 pt-5">
          Don&apos;t have a MediQR account?{' '}
          <Link
            href="/signup"
            className="font-medium text-accent-action hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-action rounded-sm"
          >
            Sign Up
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

export default function LoginPage() {
  return (
    <div className="flex min-h-[calc(100vh-140px)] items-center justify-center px-4 py-12">
      <Suspense fallback={<div className="text-sm text-text-body-secondary">Loading sign in...</div>}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
