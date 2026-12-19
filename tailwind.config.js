/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './resources/js/**/*.js',
    './bootstrap/**/*.js',
    './app/**/*.js',
    './config/**/*.js',
    './routes/**/*.js',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Space Grotesk Variable', 'Space Grotesk', 'sans-serif'],
        sans: ['Inter Variable', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono Variable', 'JetBrains Mono', 'monospace'],
      },
      colors: {
        obsidian: '#0A0A0A',
        surface: '#121212',
        surfaceHover: '#171717',
        hairline: '#1E1E1E',
        hairlineLight: '#2B2B2B',
        offwhite: '#F4F4F5',
        muted: '#8E8E93',
        accent: '#FF4D00',
        volt: '#E5FF00',
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
