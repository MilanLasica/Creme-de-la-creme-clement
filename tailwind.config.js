/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.5rem',
        lg: '2rem',
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
      },
    },
    extend: {
      colors: {
        // Vanilla & Cinnamon Brand Colors
        vanilla: {
          50: '#FEFDFB',
          100: '#FAF8F3',
          200: '#F5F3EE',
          300: '#F0EDE8',
          400: '#EBE7E1',
          500: '#E6E2DB',
          600: '#CFC8BF',
          700: '#B8AEA3',
          800: '#9D9690',
          900: '#6B6660',
        },
        cinnamon: {
          50: '#F7F0ED',
          100: '#EFE1DB',
          200: '#E4CFC4',
          300: '#D4A894',
          400: '#C4967F',
          500: '#B4846C', // Primary cinnamon
          600: '#9A6F5B',
          700: '#7E5A4A',
          800: '#62453A',
          900: '#46302A',
        },
        cream: {
          DEFAULT: '#FFF9F0',
          50: '#FFFCF8',
          100: '#FFF9F0',
        },
        warmWhite: '#FFFFFF',
        
        // Semantic Colors (warm palette)
        sage: {
          DEFAULT: '#7FA881',
          50: '#F0F5F0',
          100: '#E1EBE2',
          500: '#7FA881',
          600: '#6B8E6D',
          700: '#577459',
        },
        honey: {
          DEFAULT: '#E8B86D',
          50: '#FDF8F0',
          100: '#FBF1E1',
          500: '#E8B86D',
          600: '#D9A554',
          700: '#CA923B',
        },
        terracotta: {
          DEFAULT: '#C97064',
          50: '#FBF3F2',
          100: '#F7E7E5',
          500: '#C97064',
          600: '#B45B4F',
          700: '#9F463A',
        },
        
        // Text Colors
        text: {
          primary: '#2D2A26',
          secondary: '#6B6660',
          tertiary: '#9D9690',
          inverse: '#FFFFFF',
        },
        
        // Border Colors
        border: {
          light: '#E8E4DF',
          medium: '#CFC8BF',
          dark: '#B8AEA3',
        },
        
        // UI Semantic Colors (aliases)
        primary: {
          DEFAULT: '#B4846C',
          hover: '#9A6F5B',
          light: '#D4A894',
        },
        success: '#7FA881',
        warning: '#E8B86D',
        error: '#C97064',
        background: '#FAF8F3',
        surface: '#FFF9F0',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Courier New', 'monospace'],
      },
      fontSize: {
        // Custom type scale
        'hero': ['3rem', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '700' }],
        'h1': ['2.25rem', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '700' }],
        'h2': ['1.75rem', { lineHeight: '1.4', letterSpacing: '-0.01em', fontWeight: '600' }],
        'h3': ['1.25rem', { lineHeight: '1.5', fontWeight: '600' }],
        'body-lg': ['1.125rem', { lineHeight: '1.6' }],
        'body': ['1rem', { lineHeight: '1.6' }],
        'body-sm': ['0.875rem', { lineHeight: '1.5' }],
        'caption': ['0.75rem', { lineHeight: '1.4', letterSpacing: '0.01em', fontWeight: '500' }],
      },
      spacing: {
        // 8px base spacing scale
        '0': '0',
        '1': '0.25rem',  // 4px
        '2': '0.5rem',   // 8px
        '3': '0.75rem',  // 12px
        '4': '1rem',     // 16px
        '5': '1.5rem',   // 24px
        '6': '2rem',     // 32px
        '8': '3rem',     // 48px
        '10': '4rem',    // 64px
        '12': '6rem',    // 96px
        '16': '8rem',    // 128px
      },
      borderRadius: {
        sm: '0.25rem',   // 4px
        DEFAULT: '0.5rem',   // 8px
        md: '0.75rem',   // 12px
        lg: '1rem',      // 16px
        xl: '1.5rem',    // 24px
        full: '9999px',
      },
      boxShadow: {
        'sm': '0 2px 4px rgba(45, 42, 38, 0.06)',
        'DEFAULT': '0 4px 6px rgba(45, 42, 38, 0.1)',
        'md': '0 6px 12px rgba(45, 42, 38, 0.12)',
        'lg': '0 12px 24px rgba(45, 42, 38, 0.15)',
        'xl': '0 20px 40px rgba(45, 42, 38, 0.2)',
        '2xl': '0 30px 60px rgba(45, 42, 38, 0.25)',
        'inner': 'inset 0 2px 4px rgba(45, 42, 38, 0.06)',
        'focus': '0 0 0 3px rgba(180, 132, 108, 0.3)',
      },
      animation: {
        'fade-in': 'fade-in 0.3s ease-out',
        'fade-out': 'fade-out 0.3s ease-in',
        'slide-up': 'slide-up 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'slide-down': 'slide-down 0.3s ease-out',
        'scale-in': 'scale-in 0.2s ease-out',
        'scale-out': 'scale-out 0.15s ease-in',
        'bounce-soft': 'bounce-soft 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'skeleton-pulse': 'skeleton-pulse 1.5s ease-in-out infinite',
        'spin-slow': 'spin 3s linear infinite',
        'toast-slide-in': 'toast-slide-in 0.2s ease-out',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-out': {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'slide-down': {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'scale-in': {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'scale-out': {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '100%': { transform: 'scale(0.9)', opacity: '0' },
        },
        'bounce-soft': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' },
        },
        'skeleton-pulse': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        },
        'toast-slide-in': {
          '0%': { transform: 'translateX(400px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'bounce': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },
      transitionDuration: {
        '50': '50ms',
        '100': '100ms',
        '250': '250ms',
        '400': '400ms',
        '600': '600ms',
      },
    },
  },
  plugins: [],
}
