'use client';

import React, { useState, useId, useRef, useEffect, useCallback } from 'react';
import { useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { MediQrFrontFace, MediQrBackFace } from './mediqr-card-faces';

export interface MediQrIdCardProps {
  holderName: string;
  passId: string;
  bloodGroup: string;
  emergencyUrl: string;
  emergencyContactName?: string;
  emergencyContactRelation?: string;
  emergencyContactPhone?: string;
  showEmergencyContact?: boolean;
  isFlipped?: boolean;
  onFlipChange?: (flipped: boolean) => void;
  showControls?: boolean;
  className?: string;
}

const DEFAULT_REST_X = 7;
const DEFAULT_REST_Y = -13;

/**
 * Interactive 360deg Physics-Damped Two-Sided CR80 MediQR Card (85.60 x 53.98 mm).
 * Combines the physical Midnight-Navy & Brushed Pearl-Silver MediQR card design
 * with mediqr.html's smooth drag-to-rotate 3D physics, prismatic cursor sheen,
 * click-to-flip settling flat for effortless QR scanning, and dark frosted control pill.
 */
export function MediQrIdCard({
  holderName,
  passId,
  bloodGroup,
  emergencyUrl,
  emergencyContactName = '',
  emergencyContactRelation = '',
  emergencyContactPhone = '',
  showEmergencyContact = true,
  isFlipped: controlledFlipped,
  onFlipChange,
  showControls = true,
  className,
}: MediQrIdCardProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [internalFlipped, setInternalFlipped] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const arcPrefix = useId().replace(/:/g, '');

  const isControlled = typeof controlledFlipped === 'boolean';
  const flipped = isControlled ? controlledFlipped : internalFlipped;

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const pivotRef = useRef<HTMLDivElement | null>(null);
  const frontSheenRef = useRef<HTMLDivElement | null>(null);
  const backSheenRef = useRef<HTMLDivElement | null>(null);

  // Mutable 60fps physics state (dt-normalized exponential damping)
  const stateRef = useRef({
    targetX: DEFAULT_REST_X,
    targetY: DEFAULT_REST_Y,
    currentX: DEFAULT_REST_X,
    currentY: DEFAULT_REST_Y,
    flipped: false,
    dragging: false,
    startX: 0,
    startY: 0,
    baseTargetX: DEFAULT_REST_X,
    baseTargetY: DEFAULT_REST_Y,
    moved: 0,
  });

  // Sync controlled/internal flip into physics target (levels completely flat on back for QR scanning)
  useEffect(() => {
    const s = stateRef.current;
    s.flipped = flipped;
    if (flipped) {
      s.targetX = 0;
      s.targetY = 0;
    } else if (!s.dragging) {
      s.targetX = DEFAULT_REST_X;
      s.targetY = DEFAULT_REST_Y;
    }
    if (prefersReducedMotion && pivotRef.current) {
      pivotRef.current.style.transform = `rotateX(0deg) rotateY(${flipped ? 180 : 0}deg)`;
    }
  }, [flipped, prefersReducedMotion]);

  // Continuous dt-normalized damped 3D physics loop
  useEffect(() => {
    if (prefersReducedMotion) {
      if (pivotRef.current) {
        pivotRef.current.style.transform = `rotateX(0deg) rotateY(${flipped ? 180 : 0}deg)`;
      }
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const s = stateRef.current;
      const totalTargetY = s.targetY + (s.flipped ? 180 : 0);
      const factor = 1 - Math.exp(-9.5 * dt);

      s.currentX += (s.targetX - s.currentX) * factor;
      s.currentY += (totalTargetY - s.currentY) * factor;

      if (pivotRef.current) {
        pivotRef.current.style.transform = `rotateX(${s.currentX.toFixed(2)}deg) rotateY(${s.currentY.toFixed(2)}deg)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion, flipped]);

  const setFlipped = useCallback(
    (next: boolean) => {
      if (!isControlled) setInternalFlipped(next);
      onFlipChange?.(next);
    },
    [isControlled, onFlipChange]
  );

  const handleToggleFlip = useCallback(() => {
    setFlipped(!flipped);
  }, [flipped, setFlipped]);

  const handleReset = useCallback(() => {
    const s = stateRef.current;
    s.targetX = DEFAULT_REST_X;
    s.targetY = DEFAULT_REST_Y;
    setFlipped(false);
  }, [setFlipped]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const s = stateRef.current;
    s.dragging = true;
    s.moved = 0;
    s.startX = e.clientX;
    s.startY = e.clientY;
    s.baseTargetX = s.targetX;
    s.baseTargetY = s.targetY;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const rect = viewport.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const sx = ((e.clientX - rect.left) / rect.width) * 100;
    const sy = ((e.clientY - rect.top) / rect.height) * 100;

    if (frontSheenRef.current) {
      frontSheenRef.current.style.setProperty('--sx', `${sx.toFixed(1)}%`);
      frontSheenRef.current.style.setProperty('--sy', `${sy.toFixed(1)}%`);
    }
    if (backSheenRef.current) {
      backSheenRef.current.style.setProperty('--sx', `${(100 - sx).toFixed(1)}%`);
      backSheenRef.current.style.setProperty('--sy', `${sy.toFixed(1)}%`);
    }

    if (!isHovered) setIsHovered(true);

    const s = stateRef.current;
    if (s.dragging && !prefersReducedMotion) {
      const dx = e.clientX - s.startX;
      const dy = e.clientY - s.startY;
      s.moved = Math.hypot(dx, dy);
      s.targetY = s.baseTargetY + dx * 0.48;
      s.targetX = Math.max(-65, Math.min(65, s.baseTargetX - dy * 0.38));
    } else if (!prefersReducedMotion && !s.flipped && e.pointerType === 'mouse') {
      // Gentle hover tilt response when not actively dragging
      const nx = (sx / 100) * 2 - 1;
      const ny = (sy / 100) * 2 - 1;
      s.targetX = DEFAULT_REST_X - ny * 4.5;
      s.targetY = DEFAULT_REST_Y + nx * 6.5;
    }
  };

  const handlePointerUp = () => {
    const s = stateRef.current;
    if (prefersReducedMotion) {
      handleToggleFlip();
      return;
    }
    if (!s.dragging) return;
    s.dragging = false;
    setIsDragging(false);
    if (s.moved < 6) {
      handleToggleFlip();
    }
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    const s = stateRef.current;
    if (!s.dragging && !s.flipped) {
      s.targetX = DEFAULT_REST_X;
      s.targetY = DEFAULT_REST_Y;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleToggleFlip();
    }
  };

  const cleanName = holderName.trim() || 'Medical ID Holder';
  const cleanPassId = passId.trim() || 'MQR-000-000';
  const cleanBlood = bloodGroup.trim() || 'O+';
  const hasContact =
    showEmergencyContact &&
    Boolean(emergencyContactName.trim() || emergencyContactPhone.trim());

  const nameFontSize =
    cleanName.length > 26
      ? 'clamp(14px, 4.4cqw, 20px)'
      : cleanName.length > 18
        ? 'clamp(16px, 5.1cqw, 24px)'
        : 'clamp(18px, 6.2cqw, 29px)';

  return (
    <div className={cn('w-full max-w-[495px] mx-auto flex flex-col items-center', className)}>
      {/* 3D Perspective Stage */}
      <div style={{ perspective: 1600 }} className="w-full py-3 sm:py-4">
        <div
          ref={viewportRef}
          role="button"
          tabIndex={0}
          aria-pressed={flipped}
          aria-label={
            flipped
              ? `MediQR card back for ${cleanName}. Activate to flip to navy front.`
              : `MediQR card front for ${cleanName}. Drag to rotate in 3D or activate to flip to QR back.`
          }
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            stateRef.current.dragging = false;
            setIsDragging(false);
          }}
          onPointerLeave={handlePointerLeave}
          onKeyDown={handleKeyDown}
          style={{ touchAction: 'none' }}
          className={cn(
            'relative w-full aspect-[85.6/53.98] select-none rounded-[20px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-500 focus-visible:ring-offset-4',
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          )}
        >
          <div
            ref={pivotRef}
            style={{
              transformStyle: 'preserve-3d',
              willChange: 'transform',
              transform: prefersReducedMotion
                ? `rotateY(${flipped ? 180 : 0}deg)`
                : `rotateX(${DEFAULT_REST_X}deg) rotateY(${DEFAULT_REST_Y}deg)`,
            }}
            className="relative h-full w-full rounded-[20px] shadow-pass-3d"
          >
            <MediQrFrontFace
              arcPrefix={arcPrefix}
              cleanName={cleanName}
              cleanPassId={cleanPassId}
              cleanBlood={cleanBlood}
              nameFontSize={nameFontSize}
              isHovered={isHovered}
              sheenRef={frontSheenRef}
            />

            <MediQrBackFace
              cleanPassId={cleanPassId}
              emergencyUrl={emergencyUrl}
              hasContact={hasContact}
              emergencyContactName={emergencyContactName}
              emergencyContactRelation={emergencyContactRelation}
              emergencyContactPhone={emergencyContactPhone}
              sheenRef={backSheenRef}
            />
          </div>
        </div>
      </div>

      {/* Signature Frosted Dark Pill Caption (exact mediqr.html design) */}
      {showControls && (
        <div className="mt-5 inline-flex items-center gap-3 rounded-full bg-navy/80 backdrop-blur-md border border-glacier/25 px-4 py-1.5 font-mono text-[11.5px] text-pearl shadow-[0_8px_24px_-6px_rgba(16,30,60,0.35)]">
          <span className="hidden sm:inline text-pearl/90">Drag to rotate 3D</span>
          <span className="hidden sm:inline opacity-35" aria-hidden="true">|</span>
          <button
            type="button"
            onClick={handleToggleFlip}
            aria-pressed={flipped}
            className="min-h-[32px] px-1 font-mono font-medium text-glacier hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-glacier rounded"
          >
            {flipped ? 'Show Front \u21BB' : 'Flip Card \u21BB'}
          </button>
          <span className="opacity-35" aria-hidden="true">|</span>
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[32px] px-1 font-mono font-medium text-glacier hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-glacier rounded"
          >
            Reset
          </button>
        </div>
      )}
    </div>
  );
}
