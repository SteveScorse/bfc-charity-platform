/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Neutral palette
        'neutral-primary': '#FFFFFF',
        'neutral-secondary-soft': '#F5F5F5',
        'neutral-tertiary': '#E0E0E0',
        'default': '#D0D0D0',
        
        // Text colors
        'heading': '#1A1A1A',
        'body': '#4A4A4A',
        'fg-brand': '#0066CC',
        
        // Brand colors
        'brand': '#0066CC',
      },
      borderRadius: {
        'base': '4px',
      },
      spacing: {
        'base': '4px',
      },
    },
  },
  plugins: [],
}
