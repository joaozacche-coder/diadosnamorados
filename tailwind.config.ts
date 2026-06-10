
import type {Config} from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        body: ['Inter', 'sans-serif'],
        headline: ['Space Grotesk', 'sans-serif'],
        meme: ['Bebas Neue', 'sans-serif'],
        accent: ['Caveat', 'cursive'],
      },
      colors: {
        background: '#FAFAF8',
        foreground: '#0D0D0D',
        coral: '#FF4D4D',
        yellow: '#FFD93D',
        neon: '#39FF14',
        card: {
          DEFAULT: '#FAFAF8',
          foreground: '#0D0D0D',
        },
        popover: {
          DEFAULT: '#FAFAF8',
          foreground: '#0D0D0D',
        },
        primary: {
          DEFAULT: '#FF4D4D',
          foreground: '#FAFAF8',
        },
        secondary: {
          DEFAULT: '#FFD93D',
          foreground: '#0D0D0D',
        },
        muted: {
          DEFAULT: '#E5E5E5',
          foreground: '#737373',
        },
        accent: {
          DEFAULT: '#FFD93D',
          foreground: '#0D0D0D',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: '#0D0D0D',
        input: '#E5E5E5',
        ring: '#FF4D4D',
      },
      borderRadius: {
        lg: '0.5rem',
        md: '0.25rem',
        sm: '0.125rem',
      },
      keyframes: {
        glitch: {
          '0%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)', filter: 'hue-rotate(90deg)' },
          '40%': { transform: 'translate(-2px, -2px)', filter: 'hue-rotate(180deg)' },
          '60%': { transform: 'translate(2px, 2px)', filter: 'hue-rotate(270deg)' },
          '80%': { transform: 'translate(2px, -2px)', filter: 'hue-rotate(360deg)' },
          '100%': { transform: 'translate(0)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-4px)' },
          '75%': { transform: 'translateX(4px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      },
      animation: {
        glitch: 'glitch 0.2s linear infinite',
        shake: 'shake 0.2s ease-in-out infinite',
        float: 'float 3s ease-in-out infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;
