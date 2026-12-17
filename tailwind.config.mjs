/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        paper: '#FFFFFF',
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#F6F7F9',
          subtle: '#FBFCFD',
        },
        ink: {
          50: '#F9FAFB',
          100: '#F3F4F6',
          200: '#E5E7EB',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#4B5563',
          700: '#374151',
          800: '#27303F',
          900: '#1F2937',
          950: '#111827',
        },
        brand: {
          50: '#FFF7F8',
          100: '#FCEEEF',
          200: '#F3D0D8',
          300: '#E5A3B2',
          400: '#D86C84',
          500: '#CC2D4F',
          600: '#C3002F',
          700: '#9E0025',
          800: '#85001F',
          900: '#6B0018',
        },
        sejong: {
          crimson: '#C3002F',
          slate: '#344456',
        },
        viewer: '#0F1419',
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', '"Noto Sans KR"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['"Source Serif 4"', '"Noto Sans KR"', 'Georgia', 'serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
};
