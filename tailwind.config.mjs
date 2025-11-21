/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: {
          500: '#39ff14',
          600: '#2ee610',
          700: '#24cc0c',
          800: '#1ab308',
        },
        neutral: {
          50: '#ffffff',
          100: '#f5f5f5',
          200: '#e0e0e0',
          300: '#b4b4b4',
          400: '#a0a0a0',
          500: '#6b6b6b',
          600: '#4a4a4a',
          700: '#3a3a3a',
          800: '#2d2d2d',
          900: '#000000',
        },
      },
      fontFamily: {
        primary: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        'space-grotesk': ['Space Grotesk', 'sans-serif'],
      },
    },
  },
  plugins: [
    function ({ addBase }) {
      addBase({
        '*': {
          margin: '0',
          padding: '0',
          boxSizing: 'border-box',
        },
        'html': {
          fontSize: '16px',
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
        },
        'body': {
          fontFamily: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
          fontSize: '1rem',
          fontWeight: '400',
          lineHeight: '1.5',
          color: '#000000',
          backgroundColor: '#ffffff',
        },
        'h1, h2, h3, h4, h5, h6': {
          fontWeight: '700',
          lineHeight: '1.25',
          color: '#000000',
        },
        'h1': { fontSize: 'clamp(1.875rem, 2.5vw, 3rem)' },
        'h2': { fontSize: 'clamp(1.5rem, 2vw, 2.25rem)' },
        'h3': { fontSize: 'clamp(1.25rem, 1.5vw, 1.875rem)' },
        'h4': { fontSize: 'clamp(1.125rem, 1.25vw, 1.5rem)' },
        'h5': { fontSize: 'clamp(1rem, 1.125vw, 1.25rem)' },
        'h6': { fontSize: 'clamp(0.875rem, 1vw, 1.125rem)' },
        'p': {
          marginBottom: '1rem',
        },
        'p:last-child': {
          marginBottom: '0',
        },
        'a': {
          color: '#39ff14',
          textDecoration: 'none',
          transition: 'color 200ms ease-out',
          cursor: 'pointer',
        },
        'a:hover': {
          color: '#1ab308',
          cursor: 'pointer',
        },
        'button': {
          cursor: 'pointer',
        },
        'button:hover': {
          cursor: 'pointer',
        },
        'button:disabled': {
          cursor: 'not-allowed',
        },
        '[role="button"]': {
          cursor: 'pointer',
        },
        ':focus-visible': {
          outline: '2px solid #39ff14',
          outlineOffset: '2px',
        },
        '::selection': {
          backgroundColor: '#39ff14',
          color: '#ffffff',
        },
      });
    },
  ],
};
