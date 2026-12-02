'use client';

import React from 'react';
import Link from 'next/link';
import { AlertCircle, RefreshCw, ArrowLeft } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function PatientPortalError({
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
          <h1 className="text-xl font-bold text-text-primary">Unable to Load Patient Portal</h1>
          <p className="text-sm text-text-body-secondary leading-relaxed">
            A temporary connection issue prevented loading your medical ID. Your stored records remain safe.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Button type="button" variant="primary" className="flex-1" onClick={reset}>
            <RefreshCw className="mr-2 h-4 w-4" aria-hidden="true" />
            Try Again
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
