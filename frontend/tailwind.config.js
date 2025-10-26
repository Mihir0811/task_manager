/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#A78BFA',
          DEFAULT: '#8B5CF6',
          dark: '#7C3AED',
        },
        secondary: '#F3F4F6',
        background: '#FFFFFF',
        'text-primary': '#1F2937',
        'text-secondary': '#6B7280',
        accent: '#EC4899',
        success: '#10B981',
        error: '#EF4444',
      },
    },
  },
  plugins: [],
}
