/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          indigo: {
            50: '#EEF2FF',
            100: '#E0E7FF',
            500: '#4F46E5',
            600: '#4338CA',
            900: '#312E81',
          },
          purple: {
            400: '#A78BFA',
            500: '#7C3AED',
            600: '#6D28D9',
          },
          cyan: {
            400: '#22D3EE',
            500: '#06B6D4',
            600: '#0891B2',
          },
        },
        neutral: {
          50: 'var(--neutral-50)',
          100: 'var(--neutral-100)',
          200: 'var(--neutral-200)',
          300: 'var(--neutral-300)',
          400: 'var(--neutral-400)',
          600: 'var(--neutral-600)',
          700: 'var(--neutral-700)',
          900: 'var(--neutral-900)',
        },
        success: {
          500: 'var(--success-500)',
        },
        warning: {
          500: 'var(--warning-500)',
        },
        error: {
          500: 'var(--error-500)',
        },
        info: {
          500: 'var(--info-500)',
        },
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        body: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Courier New', 'monospace'],
      },
      fontSize: {
        xs: ['12px', '16px'],
        sm: ['14px', '20px'],
        base: ['16px', '24px'],
        lg: ['18px', '28px'],
        xl: ['20px', '28px'],
        '2xl': ['24px', '32px'],
        '3xl': ['30px', '36px'],
        '4xl': ['36px', '40px'],
        '5xl': ['48px', '56px'],
        '6xl': ['64px', '72px'],
      },
      letterSpacing: {
        tight: '-0.02em',
        normal: '0em',
        wide: '0.05em',
      },
      spacing: {
        1: '4px',
        2: '8px',
        3: '12px',
        4: '16px',
        6: '24px',
        8: '32px',
        12: '48px',
        16: '64px',
        24: '96px',
        32: '128px',
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        '2xl': '24px',
        full: '9999px',
      },
      boxShadow: {
        sm: '0 1px 2px 0 rgba(0,0,0,0.05)',
        card: '0 4px 12px -2px rgba(79,70,229,0.08), 0 2px 4px -1px rgba(0,0,0,0.04)',
        'card-hover': '0 12px 24px -4px rgba(79,70,229,0.15), 0 4px 8px -2px rgba(0,0,0,0.08)',
        modal: '0 20px 40px -8px rgba(79,70,229,0.25), 0 8px 16px -4px rgba(0,0,0,0.12)',
        'dark-card': '0 4px 12px rgba(124,58,237,0.15)',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 50%, #06B6D4 100%)',
        'gradient-subtle': 'linear-gradient(180deg, var(--neutral-50) 0%, var(--neutral-100) 100%)',
        'gradient-card': 'linear-gradient(145deg, rgba(79,70,229,0.05) 0%, rgba(6,182,212,0.05) 100%)',
      },
      transitionDuration: {
        fast: '150ms',
        normal: '250ms',
        slow: '350ms',
        slower: '500ms',
      },
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0, 0, 0.2, 1)',
        'ease-in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'ease-in-out-cubic': 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
    },
  },
  plugins: [],
}
