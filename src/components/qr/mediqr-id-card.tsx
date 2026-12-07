'use client';

import React, { useState, useId } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from 'framer-motion';
import { RotateCw } from 'lucide-react';
import { cardTiltSpring, cardFlipSpring } from '@/lib/motion';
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
  showFlipButton?: boolean;
  className?: string;
}

/**
 * Interactive two-sided CR80 MediQR Medical ID card (85.60 x 53.98 mm).
 * Uses separate motion layers for desktop pointer tilt (front only) and
 * central-axis 180deg flip so tilt never interrupts rotation or QR scanning.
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
  showFlipButton = true,
  className,
}: MediQrIdCardProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [internalFlipped, setInternalFlipped] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const arcPrefix = useId().replace(/:/g, '');

  const isControlled = typeof controlledFlipped === 'boolean';
  const flipped = isControlled ? controlledFlipped : internalFlipped;

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const glareX = useMotionValue(72);
  const glareY = useMotionValue(28);

  const rotateX = useSpring(useTransform(pointerY, [-1, 1], [6, -6]), cardTiltSpring);
  const rotateY = useSpring(useTransform(pointerX, [-1, 1], [-6, 6]), cardTiltSpring);

  const highlightBg = useMotionTemplate`radial-gradient(240px circle at ${glareX}% ${glareY}%, rgba(166, 203, 235, 0.24), rgba(8, 85, 186, 0.08) 45%, transparent 75%)`;

  const resetTilt = () => {
    pointerX.set(0);
    pointerY.set(0);
    setIsHovered(false);
  };

  const setFlipped = (next: boolean) => {
    if (next) {
      pointerX.jump(0);
      pointerY.jump(0);
      setIsHovered(false);
    }
    if (!isControlled) setInternalFlipped(next);
    onFlipChange?.(next);
  };

  const handleToggleFlip = () => setFlipped(!flipped);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || flipped || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(Math.max(-1, Math.min(1, nx)));
    pointerY.set(Math.max(-1, Math.min(1, ny)));
    glareX.set(((e.clientX - rect.left) / rect.width) * 100);
    glareY.set(((e.clientY - rect.top) / rect.height) * 100);
    if (!isHovered) setIsHovered(true);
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
      ? 'clamp(14px, 4.3cqw, 19px)'
      : cleanName.length > 18
        ? 'clamp(15px, 4.9cqw, 22px)'
        : 'clamp(17px, 5.7cqw, 25px)';

  return (
    <div className={cn('w-full max-w-[440px] mx-auto space-y-3', className)}>
      {/* Perspective Stage (generous padding prevents 7deg angled corners from clipping) */}
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        style={{ perspective: 1200 }}
        className="w-full py-7 sm:py-8 px-3"
      >
        {/* Resting Pose Layer: 7deg angled tilt on navy front, levels flat (0deg) on pearl-blue back */}
        <motion.div
          animate={{
            rotateZ: flipped ? 0 : -7,
            rotateX: flipped || prefersReducedMotion ? 0 : 3,
            rotateY: flipped || prefersReducedMotion ? 0 : -5,
          }}
          transition={prefersReducedMotion ? { duration: 0 } : cardFlipSpring}
          style={{ transformStyle: 'preserve-3d' }}
          className="w-full"
        >
          {/* Pointer Tilt Layer (front only; resets flat when flipped so back QR scans cleanly) */}
          <motion.div
            style={
              prefersReducedMotion || flipped
                ? { transformStyle: 'preserve-3d' }
                : { rotateX, rotateY, transformStyle: 'preserve-3d' }
            }
            className="w-full"
          >
            {/* Flip Layer (isolated 180deg central vertical axis turn) */}
            <motion.div
              role="button"
              tabIndex={0}
              aria-pressed={flipped}
              aria-label={
                flipped
                  ? `MediQR card back for ${cleanName}. Activate to flip to front.`
                  : `MediQR card front for ${cleanName}. Activate to flip to QR back.`
              }
              onClick={handleToggleFlip}
              onKeyDown={handleKeyDown}
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={prefersReducedMotion ? { duration: 0 } : cardFlipSpring}
              style={{
                transformStyle: 'preserve-3d',
                transformOrigin: '50% 50%',
              }}
              className={cn(
                'relative w-full aspect-[85.6/53.98] cursor-pointer select-none rounded-[14px] sm:rounded-[16px]',
                'shadow-[0_14px_34px_rgba(16,31,63,0.18),0_4px_12px_rgba(8,85,186,0.1)]',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-action focus-visible:ring-offset-2'
              )}
            >
              <MediQrFrontFace
                arcPrefix={arcPrefix}
                cleanName={cleanName}
                cleanPassId={cleanPassId}
                cleanBlood={cleanBlood}
                nameFontSize={nameFontSize}
                prefersReducedMotion={prefersReducedMotion}
                flipped={flipped}
                isHovered={isHovered}
                highlightBg={highlightBg}
              />

              <MediQrBackFace
                cleanPassId={cleanPassId}
                emergencyUrl={emergencyUrl}
                hasContact={hasContact}
                emergencyContactName={emergencyContactName}
                emergencyContactRelation={emergencyContactRelation}
                emergencyContactPhone={emergencyContactPhone}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Tactile Flip Button */}
      {showFlipButton && (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={handleToggleFlip}
            aria-pressed={flipped}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white/95 border border-[#101F3F]/15 px-5 text-xs font-semibold text-[#101F3F] shadow-xs hover:bg-white hover:border-[#0855BA]/40 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-action"
          >
            <RotateCw className="h-3.5 w-3.5 text-accent-action" aria-hidden="true" />
            <span>{flipped ? 'Flip card (Front)' : 'Flip card'}</span>
          </button>
        </div>
      )}
    </div>
  );
}
