'use client';

import React, { useState, useEffect } from 'react';
import { buildEmergencyUrl } from '@/lib/utils';
import { MediQrIdCard } from '@/components/qr/mediqr-id-card';

const DEMO_TRIAGE_TOKEN = '11111111-1111-1111-1111-111111111111';

/**
 * Landing Hero Interactive 3D Two-Sided CR80 MediQR Card Showcase.
 * Renders the exact Midnight-Navy Metallic Front & Brushed Pearl-Silver QR Back
 * card design (synthetic demo profile per N9, zero residential address per N1)
 * with live scannable QR pointing to the real zero-login demo triage page.
 */
export function HeroCr80Pass() {
  const [origin, setOrigin] = useState('');

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const demoUrl = origin
    ? buildEmergencyUrl(origin, DEMO_TRIAGE_TOKEN)
    : `https://mediqr-id.vercel.app/emergency/${DEMO_TRIAGE_TOKEN}`;

  return (
    <div className="w-full flex flex-col items-center">
      <MediQrIdCard
        holderName="Aarav Sharma"
        passId="MQR-204-BLR"
        bloodGroup="O+"
        emergencyUrl={demoUrl}
        emergencyContactName="Meera Sharma"
        emergencyContactRelation="Mother"
        emergencyContactPhone="+91 XXXXX 43210"
        showEmergencyContact={true}
        showControls={true}
      />
    </div>
  );
}
