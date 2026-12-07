'use client';

import React, { createContext, useContext, useRef, useCallback } from 'react';

export type AuraContextMode = 'default' | 'cta' | 'lookup';

export interface AuraTargetState {
  mode: AuraContextMode;
  /** Viewport-normalized coordinates (0..1) of the active context focus element */
  focusX: number;
  focusY: number;
  /** Optional element reference so coordinates remain accurate on scroll/resize */
  element: HTMLElement | null;
}

interface AuraContextValue {
  targetRef: React.MutableRefObject<AuraTargetState>;
  focusElement: (el: HTMLElement | null, mode: Exclude<AuraContextMode, 'default'>) => void;
  clearFocus: (mode?: AuraContextMode) => void;
}

const AuraContext = createContext<AuraContextValue | null>(null);

export function AuraProvider({ children }: { children: React.ReactNode }) {
  const targetRef = useRef<AuraTargetState>({
    mode: 'default',
    focusX: 0.5,
    focusY: 0.45,
    element: null,
  });

  const focusElement = useCallback(
    (el: HTMLElement | null, mode: Exclude<AuraContextMode, 'default'>) => {
      if (!el || typeof window === 'undefined') return;
      const rect = el.getBoundingClientRect();
      const vw = Math.max(window.innerWidth, 1);
      const vh = Math.max(window.innerHeight, 1);
      targetRef.current = {
        mode,
        focusX: Math.max(0.05, Math.min(0.95, (rect.left + rect.width / 2) / vw)),
        focusY: Math.max(0.05, Math.min(0.95, (rect.top + rect.height / 2) / vh)),
        element: el,
      };
    },
    []
  );

  const clearFocus = useCallback((mode?: AuraContextMode) => {
    if (mode && targetRef.current.mode !== mode) return;
    targetRef.current = {
      ...targetRef.current,
      mode: 'default',
      element: null,
    };
  }, []);

  return (
    <AuraContext.Provider value={{ targetRef, focusElement, clearFocus }}>
      {children}
    </AuraContext.Provider>
  );
}

export function useAuraContext(): AuraContextValue | null {
  return useContext(AuraContext);
}
