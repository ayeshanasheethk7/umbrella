'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from 'framer-motion';
import { RotateCw, ExternalLink } from 'lucide-react';
import { SPRINGS } from '@/lib/motion';
import { buildEmergencyUrl } from '@/lib/utils';
import { HeroCr80FrontFace, HeroCr80BackFace } from './hero-cr80-faces';

const DEMO_TRIAGE_TOKEN = '11111111-1111-1111-1111-111111111111';

/**
 * 60fps 3D-tilting & spring-flipping CR80 Emergency Medical Pass (Hero Right Tab 1).
 * Uses strictly synthetic demo details (N9) and zero residential address/dependents (N1).
 */
export function HeroCr80Pass() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [isFlipped, setIsFlipped] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [origin, setOrigin] = useState('');

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(30);

  const rotateX = useSpring(useTransform(mouseY, [-1, 1], [8, -8]), SPRINGS.tactileCard);
  const rotateY = useSpring(useTransform(mouseX, [-1, 1], [-10, 10]), SPRINGS.tactileCard);
  const glareBg = useMotionTemplate`radial-gradient(260px circle at ${glareX}% ${glareY}%, rgba(13, 148, 136, 0.14), rgba(255, 255, 255, 0.35) 35%, transparent 72%)`;

  const resetTilt = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  const handleToggle = () => {
    if (!isFlipped) {
      mouseX.jump(0);
      mouseY.jump(0);
      setIsHovered(false);
    }
    setIsFlipped((prev) => !prev);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || isFlipped || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(Math.max(-1, Math.min(1, nx)));
    mouseY.set(Math.max(-1, Math.min(1, ny)));
    glareX.set(((e.clientX - rect.left) / rect.width) * 100);
    glareY.set(((e.clientY - rect.top) / rect.height) * 100);
    if (!isHovered) setIsHovered(true);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleToggle();
    }
  };

  const demoUrl = origin
    ? buildEmergencyUrl(origin, DEMO_TRIAGE_TOKEN)
    : `https://mediqr-id.vercel.app/emergency/${DEMO_TRIAGE_TOKEN}`;

  return (
    <div className="w-full max-w-[468px] mx-auto space-y-4">
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        style={{ perspective: 1200 }}
        className="w-full"
      >
        <motion.div
          style={
            prefersReducedMotion || isFlipped
              ? { transformStyle: 'preserve-3d' }
              : { rotateX, rotateY, transformStyle: 'preserve-3d' }
          }
          className="w-full"
        >
          <motion.div
            role="button"
            tabIndex={0}
            aria-pressed={isFlipped}
            aria-label={
              isFlipped
                ? 'Roadside triage view active. Activate to flip back to CR80 pass front.'
                : 'CR80 Emergency Medical Pass front for Aarav Menon. Activate to flip to roadside triage view.'
            }
            onClick={handleToggle}
            onKeyDown={handleKeyDown}
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={prefersReducedMotion ? { duration: 0 } : SPRINGS.cr80Flip}
            style={{
              transformStyle: 'preserve-3d',
              transformOrigin: '50% 50%',
            }}
            className="relative w-full aspect-[1.586/1] cursor-pointer select-none rounded-[20px] shadow-pass-3d focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] focus-visible:ring-offset-2"
          >
            <HeroCr80FrontFace
              demoUrl={demoUrl}
              prefersReducedMotion={prefersReducedMotion}
              isFlipped={isFlipped}
              isHovered={isHovered}
              glareBg={glareBg}
            />
            <HeroCr80BackFace />
          </motion.div>
        </motion.div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={handleToggle}
          aria-pressed={isFlipped}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white border border-slate-200 px-4 text-xs font-semibold text-[#0F172A] shadow-xs hover:border-[#0D9488]/40 hover:text-[#0F766E] active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]"
        >
          <RotateCw className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
          <span>{isFlipped ? 'Flip to CR80 Pass Front' : 'Flip to Roadside View'}</span>
        </button>

        <Link
          href={`/emergency/${DEMO_TRIAGE_TOKEN}`}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 text-xs font-semibold text-[#0D9488] hover:text-[#0F766E] hover:bg-[#F0FDFA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]"
        >
          <span>Open Live Demo Triage</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
