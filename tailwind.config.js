/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FBBF24',
        secondary: '#1E293B',
        accent: '#2563EB',
      },
    },
  },
  plugins: [],
}

