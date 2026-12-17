/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        paper: '#FAFAF6',
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#F1F3ED',
        },
        ink: {
          50: '#F1F3ED',
          100: '#E3E7DF',
          200: '#D3DAD0',
          300: '#A6B2A5',
          400: '#7A867B',
          500: '#606A61', // #FAFAF6 대비 5.38:1 (AA 통과)
          600: '#4B574E',
          700: '#39433D', // 9.82:1
          800: '#212922', // 14.29:1 (본문 기본)
          900: '#1C251F',
          950: '#18211C', // 16+:1 (헤딩)
        },
        brand: {
          50: '#F0F6F0',
          100: '#E4EFE6',
          200: '#C7DECF',
          300: '#9AC5AA',
          400: '#70A889',
          500: '#478969',
          600: '#326F55',
          700: '#235D49', // #FAFAF6 대비 7.34:1 (차분한 보태니컬 파인 그린 링크/강조)
          800: '#174331', // hover
          900: '#113426',
        },
        viewer: '#151B18',
      },
      fontFamily: {
        sans: ['"Source Sans 3"', '"Apple SD Gothic Neo"', '"Malgun Gothic"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Source Serif 4"', 'Georgia', '"Times New Roman"', 'serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
};
