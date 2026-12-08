/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        title: ['Plus Jakarta Sans', 'Manrope', 'Inter', 'ui-sans-serif', 'system-ui'],
        serif: ['Newsreader', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        canvas: '#FAF7F2',
        sand: '#F2EDE4',
        ink: {
          DEFAULT: '#1C1917',
          secondary: '#57534E',
          muted: '#78716C',
        },
        clay: {
          DEFAULT: '#C05E26',
          hover: '#A64E1C',
          soft: 'rgba(204, 107, 50, 0.11)',
        },
        amberwarm: '#E89B54',
      },
      animation: {
        'orb-drift': 'orb-drift 14s ease-in-out infinite',
        'fade-in': 'fade-in 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in-delayed': 'fade-in 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s forwards',
      },
      keyframes: {
        'orb-drift': {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '50%': { transform: 'translate(20px, -18px) scale(1.05)' },
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [{
      light: {
        "primary": "#C05E26",
        "primary-focus": "#A64E1C",
        "primary-content": "#ffffff",
        "secondary": "#E89B54",
        "secondary-focus": "#D4833B",
        "secondary-content": "#ffffff",
        "accent": "#0D9488",
        "accent-focus": "#0F766E",
        "accent-content": "#ffffff",
        "neutral": "#1C1917",
        "base-100": "#FAF7F2",
        "base-200": "#F2EDE4",
        "base-300": "#E7E0D3",
        "base-content": "#1C1917",
      }
    }],
  }
}
