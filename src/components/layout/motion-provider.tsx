'use client';

import React from 'react';
import { MotionConfig } from 'framer-motion';

/**
 * Client-side MotionConfig wrapper honoring prefers-reduced-motion (N8).
 * Imported only inside authenticated/marketing layouts so /emergency/[token] ships 0 kB framer-motion (D13).
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
