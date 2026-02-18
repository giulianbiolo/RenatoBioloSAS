/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./pages/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./lib/**/*.{js,jsx,ts,tsx}",
    "./locales/**/*.{js,jsx,ts,tsx}",
    "./App.tsx",
    "./index.tsx",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#78350f', // amber-900
          foreground: '#fffbeb', // amber-50
        },
        secondary: {
          DEFAULT: '#f5f5f4', // stone-100
          foreground: '#44403c', // stone-700
        },
        muted: {
          DEFAULT: '#e7e5e4', // stone-200
          foreground: '#57534e', // stone-600
        },
        accent: {
          DEFAULT: '#d97706', // amber-600
          foreground: '#ffffff',
        },
        background: '#ffffff',
        foreground: '#0c0a09', // stone-950
      }
    },
  },
  plugins: [],
}

