import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        greenDeep: {
          DEFAULT: '#0A1A12', // Midnight Forest (Deeper)
          light: '#142D21',
          dark: '#050D09',
          muted: '#1A3328',
        },
        beigeLight: {
          DEFAULT: '#FDFCF9',
          dark: '#F5F2EB',
          accent: '#FFFFFF',
        },
        goldAccent: {
          DEFAULT: '#D4AF37', // Pure Luxury Gold
          light: '#E5C76B',
          dark: '#B8860B',
          glow: '#F9E8A1',
        },
        charcoal: '#0F0F0F',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Cormorant Garamond', 'Playfair Display', 'serif'],
      },
      boxShadow: {
        soft: '0 10px 30px rgba(0, 0, 0, 0.04)',
        premium: '0 30px 60px -12px rgba(0, 0, 0, 0.45)', // Much deeper
        glass: '0 8px 32px 0 rgba(0, 0, 0, 0.3)',
        'gold-glow': '0 0 40px rgba(212, 175, 55, 0.25)',
      },
      backgroundImage: {
        'gradient-premium': 'linear-gradient(135deg, #0A1A12 0%, #142D21 100%)',
        'gradient-gold': 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)',
        'mesh-dark': 'radial-gradient(at 0% 0%, rgba(20, 45, 33, 0.15) 0, transparent 50%), radial-gradient(at 100% 100%, rgba(212, 175, 55, 0.05) 0, transparent 50%)',
      },
      animation: {
        'reveal': 'reveal 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'scale-up': 'scaleUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'float-slow': 'float 8s ease-in-out infinite',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'liquid': 'liquid 10s ease-in-out infinite',
      },
      keyframes: {
        reveal: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleUp: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(40px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        liquid: {
          '0%, 100%': { 'border-radius': '60% 40% 30% 70% / 60% 30% 70% 40%' },
          '50%': { 'border-radius': '30% 60% 70% 30% / 50% 60% 30% 60%' },
        }
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
        '5xl': '3rem',
      }
    }
  },
  plugins: []
};

export default config;
