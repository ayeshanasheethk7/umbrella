'use client';

import React from 'react';
import Link from 'next/link';
import { AlertCircle, RefreshCw, ArrowLeft } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function DoctorPortalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center p-6">
      <Card variant="critical" className="max-w-md w-full text-center space-y-4">
        <AlertCircle className="mx-auto h-10 w-10 text-clinical-critical" aria-hidden="true" />
        <div className="space-y-1">
          <h1 className="text-xl font-bold text-text-primary">Clinical Workspace Unavailable</h1>
          <p className="text-sm text-text-body-secondary leading-relaxed">
            We could not reach the clinical database right now. Please retry or check your network connection.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Button type="button" variant="primary" className="flex-1" onClick={reset}>
            <RefreshCw className="mr-2 h-4 w-4" aria-hidden="true" />
            Retry
          </Button>
          <Link href="/" className="flex-1">
            <Button type="button" variant="secondary" className="w-full">
              <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
              Home
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
