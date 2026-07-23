/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#3B82F6', // Blue-500
          dark: '#2563EB', // Blue-600
        },
        secondary: {
          light: '#1E40AF', // Blue-800
          dark: '#1E3A8A', // Blue-900
        },
      },
    },
  },
  plugins: [],
};