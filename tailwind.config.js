/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#09090b',
        'background-alt': '#131316',
        surface: '#131316',
        'surface-container': '#1f1f22',
        'surface-high': '#2a2a2d',
        outline: '#27272a',
        'outline-variant': '#3c4a42',
        primary: {
          DEFAULT: '#4edea3',
          container: '#10b981',
          dim: '#059669',
          glow: 'rgba(78, 222, 163, 0.15)',
        },
        secondary: {
          DEFAULT: '#4cd7f6',
          container: '#06b6d4',
          glow: 'rgba(76, 215, 246, 0.15)',
        },
        tertiary: {
          DEFAULT: '#ffb95f',
          container: '#f59e0b',
        },
        error: {
          DEFAULT: '#ffb4ab',
          container: '#ef4444',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'ping-slow': 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite',
        'radar-sweep': 'radarSweep 4s linear infinite',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite alternate',
      },
      keyframes: {
        radarSweep: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        glowPulse: {
          '0%': { opacity: '0.4', filter: 'drop-shadow(0 0 4px rgba(78, 222, 163, 0.3))' },
          '100%': { opacity: '1', filter: 'drop-shadow(0 0 12px rgba(78, 222, 163, 0.8))' },
        },
      },
      boxShadow: {
        'glow-primary': '0 0 20px -5px rgba(78, 222, 163, 0.35)',
        'glow-secondary': '0 0 20px -5px rgba(76, 215, 246, 0.35)',
        'glow-error': '0 0 20px -5px rgba(255, 180, 171, 0.35)',
        'inner-glow': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.06)',
      },
    },
  },
  plugins: [],
}
