import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--bg-canvas, #f8fafc)',
        surface: 'var(--bg-surface, #ffffff)',
        'surface-subtle': 'var(--bg-surface-subtle, #f1f5f9)',
        vault: 'var(--bg-vault, #090f1e)',
        navy: 'var(--navy-satin, #0f172a)',
        'navy-deep': 'var(--navy-deep, #090f1e)',
        'ice-accent': 'var(--ice-accent, #99f6e4)',
        'teal-clinical': 'var(--accent-action, #0d9488)',
        'coral-triage': 'var(--clinical-critical, #f43f5e)',
        'text-primary': 'var(--text-primary, #0f172a)',
        'text-secondary': 'var(--text-secondary, #64748b)',
        'text-body-secondary': 'var(--text-body-secondary, #475569)',
        'text-tertiary': 'var(--text-body-secondary, #475569)',
        'accent-action': 'var(--accent-action, #0d9488)',
        'accent-action-hover': 'var(--accent-action-hover, #0f766e)',
        'accent-action-active': 'var(--accent-action-active, #115e59)',
        'clinical-critical': 'var(--clinical-critical, #f43f5e)',
        'clinical-critical-text': 'var(--clinical-critical-text, #be123c)',
        'clinical-critical-hover': 'var(--clinical-critical-hover, #e11d48)',
        'clinical-critical-active': 'var(--clinical-critical-active, #be123c)',
        'clinical-verified': 'var(--clinical-verified, #10b981)',
        'clinical-verified-text': 'var(--clinical-verified-text, #047857)',
        'clinical-pending': 'var(--clinical-pending, #d97706)',
        'clinical-pending-text': 'var(--clinical-pending-text, #92400e)',
        'border-hairline': 'var(--border-hairline-color, rgba(15, 23, 42, 0.08))',
        hairline: 'var(--border-hairline-color, rgba(15, 23, 42, 0.08))',
      },
      fontFamily: {
        display: [
          'var(--font-display)',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        sans: [
          'var(--font-inter)',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
        mono: [
          'var(--font-mono)',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          'monospace',
        ],
      },
      boxShadow: {
        ceiling: '0 1px 2px rgba(15,23,42,.04), 0 8px 24px -4px rgba(15,23,42,.06)',
        'card-hover': '0 4px 12px rgba(15,23,42,.06), 0 20px 40px -12px rgba(13,148,136,.14)',
        'pass-3d': '0 24px 48px -12px rgba(15,23,42,.22), 0 0 0 1px rgba(15,23,42,.08)',
      },
      borderRadius: {
        card: '16px',
      },
    },
  },
  plugins: [],
};

export default config;
