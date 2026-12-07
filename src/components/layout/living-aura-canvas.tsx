'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { useAuraContext } from './aura-context';
import {
  createInitialAuroraNodes,
  dampValue,
  drawAuroraNexusFrame,
} from '@/lib/aura-renderer';

/**
 * MediQR — Adaptive Living Aura™ (Aurora Nexus Engine)
 * Full-viewport physics canvas continuously interpolating active pointer tracking,
 * CTA magnetic convergence, Emergency Lookup focus mode, and idle breathing drift.
 */
export function LivingAuraCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pathname = usePathname();
  const auraCtx = useAuraContext();

  const intensityRef = useRef(pathname === '/' ? 1.0 : 0.68);
  intensityRef.current = pathname === '/' ? 1.0 : 0.68;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarseQuery = window.matchMedia('(pointer: coarse)');
    let reducedMotion = motionQuery.matches;
    let isMobile = coarseQuery.matches || window.innerWidth < 768;

    const TILE_SIZE = 28;
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let tileGlow = new Float32Array(0);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      isMobile = coarseQuery.matches || width < 768;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / TILE_SIZE) + 1;
      rows = Math.ceil(height / TILE_SIZE) + 1;
      tileGlow = new Float32Array(cols * rows);
    };
    resize();

    let mouseX = 0.68;
    let mouseY = 0.42;
    let smoothAimX = 0.68;
    let smoothAimY = 0.42;
    let prevPx = width * 0.68;
    let prevPy = height * 0.42;
    let pointerSpeed = 0;
    let lastMoveTime = performance.now();

    let idleBlend = 0;
    let calmBlend = 0;
    let ctaBlend = 0;
    let surfaceScale = intensityRef.current;

    const auroraNodes = createInitialAuroraNodes();

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      mouseX = Math.max(0, Math.min(1, e.clientX / Math.max(width, 1)));
      mouseY = Math.max(0, Math.min(1, e.clientY / Math.max(height, 1)));
      lastMoveTime = performance.now();
    };

    let rafId = 0;
    let lastFrame = performance.now();

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      if (!reducedMotion && rafId === 0) {
        lastFrame = performance.now();
        rafId = requestAnimationFrame(render);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    motionQuery.addEventListener('change', onMotionChange);

    const render = (now: number) => {
      rafId = 0;
      if (document.hidden) {
        rafId = requestAnimationFrame(render);
        lastFrame = now;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastFrame) / 1000));
      lastFrame = now;
      const t = now * 0.00048;

      const targetState = auraCtx?.targetRef.current;
      const mode = targetState?.mode ?? 'default';

      let ctxFocusX = targetState?.focusX ?? 0.5;
      let ctxFocusY = targetState?.focusY ?? 0.45;
      if (mode !== 'default' && targetState?.element && targetState.element.isConnected) {
        const rect = targetState.element.getBoundingClientRect();
        ctxFocusX = Math.max(0.05, Math.min(0.95, (rect.left + rect.width / 2) / Math.max(width, 1)));
        ctxFocusY = Math.max(0.05, Math.min(0.95, (rect.top + rect.height / 2) / Math.max(height, 1)));
      }

      const wantsIdle = mode === 'default' && (isMobile || now - lastMoveTime > 2200);
      idleBlend = dampValue(idleBlend, wantsIdle ? 1 : 0, 1.8, dt);
      calmBlend = dampValue(calmBlend, mode === 'lookup' ? 1 : 0, 3.2, dt);
      ctaBlend = dampValue(ctaBlend, mode === 'cta' ? 1 : 0, 3.5, dt);
      surfaceScale = dampValue(surfaceScale, intensityRef.current, 2.5, dt);

      const breathX = 0.65 + Math.sin(t) * 0.11 + Math.cos(t * 0.45) * 0.04;
      const breathY = 0.46 + Math.cos(t * 0.82) * 0.09;

      const rawAimX = mode !== 'default' ? ctxFocusX : mouseX * (1 - idleBlend) + breathX * idleBlend;
      const rawAimY = mode !== 'default' ? ctxFocusY : mouseY * (1 - idleBlend) + breathY * idleBlend;

      smoothAimX = dampValue(smoothAimX, rawAimX, 5.2, dt);
      smoothAimY = dampValue(smoothAimY, rawAimY, 5.2, dt);

      const { px, py } = drawAuroraNexusFrame({
        ctx,
        width,
        height,
        dt,
        t,
        isMobile,
        surfaceScale,
        ctaBlend,
        calmBlend,
        smoothAimX,
        smoothAimY,
        pointerSpeed,
        auroraNodes,
        tileSize: TILE_SIZE,
        cols,
        rows,
        tileGlow,
      });

      const moveDelta = Math.hypot(px - prevPx, py - prevPy);
      pointerSpeed = dampValue(pointerSpeed, Math.min(1, moveDelta / 22), 6, dt);
      prevPx = px;
      prevPy = py;

      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, [auraCtx]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
