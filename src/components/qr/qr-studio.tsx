'use client';

import React, { useState, useEffect, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  QrCode,
  ExternalLink,
  RefreshCw,
  Download,
  Printer,
  AlertTriangle,
  CheckCircle2,
  CreditCard,
  Copy,
  Check,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CardPreview } from '@/components/qr/card-preview';
import { RotateTokenModal } from '@/components/qr/rotate-token-modal';
import { buildEmergencyUrl } from '@/lib/utils';
import { exportQrPng, exportCr80Pdf } from '@/lib/qr-export';
import { rotateQrTokenAction } from '@/app/portal/patient/actions';
import type { BloodGroup } from '@/lib/supabase/types';

export interface QrStudioProps {
  initialQrToken: string;
  patientCode: string;
  patientName: string;
  bloodGroup: BloodGroup;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  emergencyContactRelation?: string;
  className?: string;
}

function isPreviewOrLocalOrigin(origin: string): boolean {
  try {
    const hostname = new URL(origin).hostname.toLowerCase();
    if (hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '0.0.0.0') return true;
    return hostname.endsWith('.vercel.app') && hostname.includes('-git-');
  } catch {
    return false;
  }
}

export const QrStudio: React.FC<QrStudioProps> = ({
  initialQrToken,
  patientCode,
  patientName,
  bloodGroup,
  emergencyContactName = '',
  emergencyContactPhone = '',
  emergencyContactRelation = '',
  className = '',
}) => {
  const [qrToken, setQrToken] = useState(initialQrToken);
  const [origin, setOrigin] = useState('');
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<'qr' | 'card'>('card');
  const [isRotateModalOpen, setIsRotateModalOpen] = useState(false);
  const [isRotating, setIsRotating] = useState(false);
  const [rotateSuccess, setRotateSuccess] = useState<string | null>(null);
  const [rotateError, setRotateError] = useState<string | null>(null);
  const [isExportingPng, setIsExportingPng] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const qrContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOrigin(window.location.origin);
    setMounted(true);
  }, []);

  const emergencyUrl = mounted && origin ? buildEmergencyUrl(origin, qrToken) : '';
  const isNonProd = mounted && isPreviewOrLocalOrigin(origin);

  const handleCopyUrl = async () => {
    if (!emergencyUrl) return;
    try {
      await navigator.clipboard.writeText(emergencyUrl);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = emergencyUrl;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleConfirmRotation = async () => {
    setIsRotating(true);
    setRotateError(null);
    setRotateSuccess(null);
    try {
      const res = await rotateQrTokenAction();
      if (res.ok) {
        setQrToken(res.data.qrToken);
        setRotateSuccess('Emergency QR code regenerated. Please re-download and reprint your wallet card.');
        setIsRotateModalOpen(false);
      } else {
        setRotateError(res.error || 'Failed to rotate QR token.');
      }
    } catch {
      setRotateError('Error rotating QR token.');
    } finally {
      setIsRotating(false);
    }
  };

  const handleExportPng = async () => {
    const svgElement = qrContainerRef.current?.querySelector('svg');
    if (!mounted || !svgElement) return;
    setIsExportingPng(true);
    try {
      await exportQrPng({ svgElement, patientCode, patientName, bloodGroup });
    } catch {
      setRotateError('Failed to generate PNG image.');
    } finally {
      setIsExportingPng(false);
    }
  };

  const handleExportPdf = async () => {
    const svgElement = qrContainerRef.current?.querySelector('svg');
    if (!mounted || !svgElement) return;
    setIsExportingPdf(true);
    try {
      await exportCr80Pdf({
        svgElement,
        patientCode,
        patientName,
        bloodGroup,
        emergencyContactName,
        emergencyContactPhone,
        emergencyContactRelation,
        emergencyUrl,
      });
    } catch {
      setRotateError('Failed to generate PDF card.');
    } finally {
      setIsExportingPdf(false);
    }
  };

  return (
    <Card className={`p-6 space-y-5 ${className}`}>
      <div className="flex flex-col gap-3 border-b border-black/5 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <QrCode className="h-5 w-5 text-accent-action" aria-hidden="true" />
            <h3 className="font-semibold text-text-primary text-base">Emergency QR Studio</h3>
          </div>
          <p className="text-xs text-text-body-secondary mt-0.5">
            Zero-login emergency pass for first responders and roadside triage.
          </p>
        </div>

        <div className="grid grid-cols-2 rounded-full bg-canvas border border-black/10 p-1" role="tablist">
          {([
            { id: 'card' as const, label: 'ID Card', icon: <CreditCard className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> },
            { id: 'qr' as const, label: 'QR Code', icon: <QrCode className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> },
          ]).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[44px] px-3 py-1.5 text-xs font-semibold rounded-full transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap ${
                activeTab === tab.id ? 'bg-surface text-text-primary shadow-xs font-bold' : 'text-text-body-secondary'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {rotateSuccess && (
        <div role="status" className="p-3.5 rounded-2xl ios-glass-card-verified flex items-start gap-2.5 text-xs text-clinical-verified-text">
          <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{rotateSuccess}</span>
        </div>
      )}

      {rotateError && (
        <div role="alert" className="p-3.5 rounded-2xl ios-glass-card-critical flex items-start gap-2.5 text-xs text-clinical-critical-text">
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{rotateError}</span>
        </div>
      )}

      <div className={activeTab === 'qr' ? 'flex flex-col items-center space-y-4' : 'hidden'}>
        <div
          ref={qrContainerRef}
          className="w-[224px] h-[224px] sm:w-[236px] sm:h-[236px] flex items-center justify-center p-3 bg-white rounded-2xl border border-black/10 shadow-sm"
        >
          {!mounted || !emergencyUrl ? (
            <div className="w-full h-full bg-black/5 rounded-xl animate-pulse flex items-center justify-center">
              <QrCode className="h-12 w-12 text-black/20" />
            </div>
          ) : (
            <QRCodeSVG
              value={emergencyUrl}
              size={224}
              level="Q"
              fgColor="rgb(0, 0, 0)"
              bgColor="rgb(255, 255, 255)"
              marginSize={4}
              className="w-full h-full"
            />
          )}
        </div>

        <div className="text-center space-y-1.5">
          <span className="inline-block px-3 py-1 rounded-full text-[11px] font-mono font-bold ios-glass-pill text-text-body-secondary">
            ID: {patientCode}
          </span>
          <p className="text-xs text-text-body-secondary max-w-xs">
            Point any mobile camera at this code to open the public emergency triage view.
          </p>
        </div>
      </div>

      {activeTab === 'card' && (
        <CardPreview
          patientCode={patientCode}
          patientName={patientName}
          bloodGroup={bloodGroup}
          emergencyUrl={emergencyUrl}
          emergencyContactName={emergencyContactName}
          emergencyContactPhone={emergencyContactPhone}
          emergencyContactRelation={emergencyContactRelation}
        />
      )}

      {isNonProd && (
        <div role="status" className="p-3 bg-clinical-pending/10 border border-clinical-pending/30 rounded-xl flex items-start gap-2.5 text-xs text-clinical-pending-text">
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-0.5">
            <span className="font-semibold">Testing environment</span>
            <p className="leading-relaxed">
              This QR points to {origin}. Cards printed here only work while that site is online.
            </p>
          </div>
        </div>
      )}

      <div className="pt-2 border-t border-black/5 space-y-2.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <Button type="button" variant="secondary" onClick={handleExportPng} disabled={!mounted || isExportingPng} className="w-full min-h-[44px] text-xs font-semibold flex items-center justify-center gap-2">
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{isExportingPng ? 'Generating...' : 'Save PNG'}</span>
          </Button>
          <Button type="button" variant="secondary" onClick={handleExportPdf} disabled={!mounted || isExportingPdf} className="w-full min-h-[44px] text-xs font-semibold flex items-center justify-center gap-2">
            <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{isExportingPdf ? 'Generating...' : 'Print Card (PDF)'}</span>
          </Button>
        </div>

        <Button type="button" variant="ghost" onClick={handleCopyUrl} disabled={!mounted || !emergencyUrl} className="w-full min-h-[44px] text-xs font-semibold border border-black/10">
          {copiedLink ? (
            <>
              <Check className="h-4 w-4 mr-1.5 text-clinical-verified-text" aria-hidden="true" />
              <span className="text-clinical-verified-text">Emergency Link Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 mr-1.5" aria-hidden="true" />
              <span>Copy Emergency Triage Link</span>
            </>
          )}
        </Button>

        <div className="flex flex-col gap-1 pt-1 text-xs">
          <a
            href={mounted ? `/emergency/${qrToken}` : '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 text-accent-action hover:underline min-h-[44px] font-medium"
            aria-label="Preview emergency triage page in new tab"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Preview Public Emergency View</span>
          </a>

          <Button type="button" variant="ghost" onClick={() => setIsRotateModalOpen(true)} className="text-clinical-critical-text hover:bg-clinical-critical/10 min-h-[44px] text-xs font-medium">
            <RefreshCw className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
            <span>Regenerate Emergency QR Code</span>
          </Button>
        </div>
      </div>

      <RotateTokenModal
        isOpen={isRotateModalOpen}
        isRotating={isRotating}
        onClose={() => setIsRotateModalOpen(false)}
        onConfirm={handleConfirmRotation}
      />
    </Card>
  );
};
