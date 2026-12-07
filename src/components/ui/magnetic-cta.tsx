'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { SPRINGS } from '@/lib/motion';
import { useAuraContext } from '@/components/layout/aura-context';
import { cn } from '@/lib/utils';

export interface MagneticLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'royal' | 'secondary';
  auraFocus?: boolean;
}

/**
 * Magnetic link CTA matching mediqr.html's cursor pull & AuraContext CTA convergence.
 */
export function MagneticLink({
  href,
  children,
  className,
  variant = 'primary',
  auraFocus = true,
}: MagneticLinkProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const aura = useAuraContext();
  const linkRef = useRef<HTMLAnchorElement | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRINGS.magneticCta);
  const springY = useSpring(y, SPRINGS.magneticCta);

  const handleEnter = () => {
    if (auraFocus && aura && linkRef.current) {
      aura.focusElement(linkRef.current, 'cta');
    }
  };

  const handleMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.14;
    x.set(Math.max(-5, Math.min(5, dx)));
    y.set(Math.max(-4, Math.min(4, dy)));
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
    if (auraFocus && aura) {
      aura.clearFocus('cta');
    }
  };

  const variantClasses =
    variant === 'royal'
      ? 'aura-btn-royal'
      : variant === 'secondary'
        ? 'bg-white/90 text-navy border border-[#101E3C]/12 shadow-xs hover:border-royal-500/35 hover:text-royal-600'
        : 'aura-btn-primary';

  return (
    <motion.div
      style={prefersReducedMotion ? undefined : { x: springX, y: springY }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
      transition={SPRINGS.magneticCta}
      className="inline-flex"
    >
      <Link
        ref={linkRef}
        href={href}
        onPointerEnter={handleEnter}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        className={cn(
          'inline-flex h-[44px] min-h-[44px] items-center justify-center gap-2 rounded-[11px] px-5 text-sm font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-500 focus-visible:ring-offset-2',
          variantClasses,
          className
        )}
      >
        {children}
      </Link>
    </motion.div>
  );
}
