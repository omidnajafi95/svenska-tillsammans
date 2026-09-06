/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  // Dark mode follows the phone's own setting (prefers-color-scheme) but can be
  // forced by putting `data-theme="dark"` on <html> from the settings page.
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        // Warm, calm palette - soft terracotta + sage. Deliberately not
        // "corporate blue". Every value is also mirrored as a CSS variable in
        // index.css so plain CSS can reach it too.
        clay: {
          50: '#fdf6f2',
          100: '#fae9e0',
          200: '#f3d0bf',
          300: '#e9b096',
          400: '#dd8b6a',
          500: '#cf6d4b',
          600: '#b8563a',
          700: '#98442f',
          800: '#7b3a2b',
          900: '#653326',
        },
        sage: {
          50: '#f3f7f3',
          100: '#e3ede3',
          200: '#c7dac8',
          300: '#a1c0a4',
          400: '#76a17b',
          500: '#55825c',
          600: '#416848',
          700: '#35533b',
          800: '#2c4332',
          900: '#25382a',
        },
        sand: {
          50: '#fbf9f5',
          100: '#f5f0e7',
          200: '#e9e1d1',
          300: '#d9ccb4',
          400: '#c2af8e',
          500: '#ab9370',
          600: '#8d765a',
          700: '#725f4a',
          800: '#5d4e3f',
          900: '#4e4236',
        },
        ink: {
          50: '#f6f6f5',
          100: '#e7e6e4',
          200: '#cfcdc9',
          300: '#adaaa3',
          400: '#84807a',
          500: '#6a655f',
          600: '#54504b',
          700: '#45423e',
          800: '#3a3835',
          900: '#26241f',
          950: '#1a1917',
        },
      },
      fontFamily: {
        // Persian UI text. Vazirmatn is loaded from Google Fonts in index.html.
        fa: ['Vazirmatn', 'Tahoma', 'system-ui', 'sans-serif'],
        // Swedish practice text - a Latin face with clear a/å/ä/ö distinction.
        sv: ['"Source Sans 3"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      fontSize: {
        // Base body text is 18px per the design brief, not the Tailwind default 16px.
        base: ['1.125rem', { lineHeight: '1.75rem' }],
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      keyframes: {
        'pop-in': {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '60%': { transform: 'scale(1.04)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'fade-up': {
          '0%': { transform: 'translateY(8px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'soft-pulse': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.06)' },
        },
      },
      animation: {
        'pop-in': 'pop-in 320ms ease-out both',
        'fade-up': 'fade-up 260ms ease-out both',
        'soft-pulse': 'soft-pulse 1.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
