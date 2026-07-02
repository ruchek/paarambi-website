import type { Config } from 'tailwindcss';

/**
 * Tailwind consumes the CSS custom properties in src/styles/tokens.css.
 * Colors / spacing / radius reference var(--…); the type scale (Dosis display +
 * Open Sans body) is encoded here as part of the token layer.
 */
const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      inherit: 'inherit',
      white: '#ffffff',

      background: 'var(--color-background)',
      surface: 'var(--color-surface)',
      'surface-container-lowest': 'var(--color-surface-container-lowest)',
      'surface-container-low': 'var(--color-surface-container-low)',
      'surface-container': 'var(--color-surface-container)',
      'surface-container-high': 'var(--color-surface-container-high)',
      'surface-container-highest': 'var(--color-surface-container-highest)',
      'surface-variant': 'var(--color-surface-variant)',

      'on-surface': 'var(--color-on-surface)',
      'on-surface-variant': 'var(--color-on-surface-variant)',
      'on-background': 'var(--color-on-background)',

      'inverse-surface': 'var(--color-inverse-surface)',
      'inverse-surface-high': 'var(--color-inverse-surface-high)',
      'on-inverse': 'var(--color-on-inverse)',
      'on-inverse-variant': 'var(--color-on-inverse-variant)',

      outline: 'var(--color-outline)',
      'outline-variant': 'var(--color-outline-variant)',

      primary: 'var(--color-primary)',
      'on-primary': 'var(--color-on-primary)',
      'primary-container': 'var(--color-primary-container)',
      'on-primary-container': 'var(--color-on-primary-container)',
      'primary-hover': 'var(--color-primary-hover)',

      secondary: 'var(--color-secondary)',
      'on-secondary': 'var(--color-on-secondary)',
      'secondary-container': 'var(--color-secondary-container)',
      'on-secondary-container': 'var(--color-on-secondary-container)',

      error: 'var(--color-error)',
      'on-error': 'var(--color-on-error)',
      'error-container': 'var(--color-error-container)',
      'on-error-container': 'var(--color-on-error-container)',
    },

    fontFamily: {
      display: ['Dosis', 'system-ui', 'sans-serif'],
      body: ['"Open Sans"', 'system-ui', 'sans-serif'],
    },

    // Display/headline = Dosis (fluid clamps, hit spec at desktop); body/label = Open Sans.
    fontSize: {
      'display-xl': ['clamp(2.5rem, 7vw, 72px)', { lineHeight: '1.05', letterSpacing: '-0.01em', fontWeight: '700' }],
      'display-lg': ['clamp(2rem, 5.5vw, 56px)', { lineHeight: '1.08', letterSpacing: '-0.01em', fontWeight: '700' }],
      'headline-lg': ['clamp(1.75rem, 4.5vw, 40px)', { lineHeight: '1.15', letterSpacing: '-0.005em', fontWeight: '600' }],
      'headline-md': ['clamp(1.5rem, 3.5vw, 30px)', { lineHeight: '1.2', fontWeight: '600' }],
      'body-lg': ['18px', { lineHeight: '30px', fontWeight: '400' }],
      'body-md': ['16px', { lineHeight: '26px', fontWeight: '400' }],
      'label-md': ['14px', { lineHeight: '20px', letterSpacing: '0.08em', fontWeight: '600' }],
      'label-sm': ['12px', { lineHeight: '16px', letterSpacing: '0.08em', fontWeight: '600' }],
    },

    extend: {
      maxWidth: { container: 'var(--container-max)' },
      spacing: {
        unit: 'var(--space-unit)',
        gutter: 'var(--space-gutter)',
        'margin-desktop': 'var(--space-margin-desktop)',
        'margin-tablet': 'var(--space-margin-tablet)',
        'margin-mobile': 'var(--space-margin-mobile)',
        section: 'var(--space-section)',
      },
      borderRadius: {
        DEFAULT: 'var(--radius-default)',
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
        full: 'var(--radius-full)',
      },
      boxShadow: {
        e1: 'var(--elevation-1)',
        e2: 'var(--elevation-2)',
        primary: 'var(--elevation-primary)',
      },
      keyframes: {
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        'fade-up': { from: { opacity: '0', transform: 'translateY(16px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
      },
      animation: {
        'fade-in': 'fade-in 0.5s ease-out both',
        'fade-up': 'fade-up 0.6s ease-out both',
      },
      transitionTimingFunction: {
        // ease-out (quint) — micro-interactions decelerate naturally, no bounce.
        paarambi: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      zIndex: {
        nav: '40',
        drawer: '50',
        'modal-backdrop': '60',
        modal: '70',
        toast: '80',
        skiplink: '90',
      },
    },
  },
  plugins: [],
};

export default config;
