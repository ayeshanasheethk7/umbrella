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
        canvas: 'var(--bg-canvas, #e5f3fc)',
        surface: 'var(--bg-surface, #ffffff)',
        navy: 'var(--navy-satin, #101f3f)',
        'navy-deep': 'var(--navy-deep, #0b162e)',
        'ice-accent': 'var(--ice-accent, #a6cbeb)',
        'text-primary': 'var(--text-primary, #101f3f)',
        'text-secondary': 'var(--text-secondary, #5c728e)',
        'text-body-secondary': 'var(--text-body-secondary, #435772)',
        'text-tertiary': 'var(--text-body-secondary, #435772)',
        'accent-action': 'var(--accent-action, #0855ba)',
        'accent-action-hover': 'var(--accent-action-hover, #0a62d4)',
        'accent-action-active': 'var(--accent-action-active, #064498)',
        'clinical-critical': 'var(--clinical-critical, #e03131)',
        'clinical-critical-text': 'var(--clinical-critical-text, #c92a2a)',
        'clinical-critical-hover': 'var(--clinical-critical-hover, #f03e3e)',
        'clinical-critical-active': 'var(--clinical-critical-active, #b02525)',
        'clinical-verified': 'var(--clinical-verified, #16a34a)',
        'clinical-verified-text': 'var(--clinical-verified-text, #15803d)',
        'clinical-pending': 'var(--clinical-pending, #d97706)',
        'clinical-pending-text': 'var(--clinical-pending-text, #92400e)',
        'border-hairline': 'var(--border-hairline-color, rgba(16, 31, 63, 0.12))',
        hairline: 'var(--border-hairline-color, rgba(16, 31, 63, 0.12))',
      },
      fontFamily: {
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
          'var(--font-ibm-plex-mono)',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          'monospace',
        ],
      },
      boxShadow: {
        ceiling: '0 1px 2px rgba(0,0,0,.04), 0 8px 24px rgba(0,0,0,.06)',
      },
      borderRadius: {
        card: '18px',
      },
    },
  },
  plugins: [],
};

export default config;
