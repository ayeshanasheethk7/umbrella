import React from 'react';

/**
 * Dedicated isolated layout for /emergency/[token]
 * Light theme forced, maximum contrast, zero framer-motion, zero global header/footer (DECISIONS D13).
 */
export default function EmergencyLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-theme="light" className="min-h-screen bg-canvas text-text-primary">
      {children}
    </div>
  );
}
