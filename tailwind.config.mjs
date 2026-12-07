import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['selector', '[data-theme="dark"]'],
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        loom: {
          canvas: 'var(--bg-canvas)',
          panel: 'var(--bg-panel)',
          card: 'var(--bg-card)',
          cardHover: 'var(--bg-card-hover)',
          terminal: 'var(--bg-terminal)',
          border: 'var(--border-subtle)',
          ink: 'var(--text-primary)',
          muted: 'var(--text-secondary)',
          cyan: 'var(--accent-cyan)',
          emerald: 'var(--accent-emerald)',
          indigo: 'var(--accent-indigo)',
          amber: 'var(--accent-amber)',
          rose: 'var(--accent-rose)',
          // Raw brand literals matching Etherloom desktop studio
          darkCanvas: '#0D1321',
          darkPanel: '#111827',
          darkCard: '#162032',
          paperCanvas: '#FAF9F6',
          paperCard: '#F3F1EC',
          paperPanel: '#EFECE6',
          streamCyan: '#22D3EE',
          hvfEmerald: '#10B981',
          electricIndigo: '#6366F1',
          signalAmber: '#F59E0B',
          exploitRose: '#F43F5E',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk Variable"', '"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter Variable"', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', '"JetBrains Mono"', '"SF Mono"', 'Menlo', 'Consolas', 'monospace'],
      },
      maxWidth: {
        prose: '72ch',
      },
      boxShadow: {
        'loom-cyan': '0 0 0 1px rgba(34, 211, 238, 0.4), 0 12px 30px -8px rgba(34, 211, 238, 0.16)',
        'loom-card': '0 12px 32px -10px rgba(4, 8, 16, 0.45)',
      },
    },
  },
  plugins: [typography],
};
