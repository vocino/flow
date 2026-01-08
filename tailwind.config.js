/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Vocino Design System - Foundations
        bg: '#0F1419',
        'surface-1': '#161B22',
        'surface-2': '#1E242C',
        selection: '#263040',
        border: '#2B3440',
        
        // Text
        'text-primary': '#E6EDF3',
        'text-secondary': '#9BA7B4',
        'text-muted': '#6B7785',
        'text-disabled': '#4B5563',
        
        // Brand + Accents
        brand: '#00CCFF',
        'accent-blue': '#4DA3FF',
        'accent-purple': '#9D7CFF',
        
        // Semantic States
        success: '#3DFA9A',
        warning: '#E6E87A',
        attention: '#FFB86B',
        danger: '#FF5C5C',
      },
      fontFamily: {
        sans: ['Source Sans 3', 'sans-serif'],
        serif: ['Source Serif 4', 'serif'],
        mono: ['Source Code Pro', 'monospace'],
      },
      spacing: {
        '4': '4px',
        '8': '8px',
        '12': '12px',
        '16': '16px',
        '24': '24px',
        '32': '32px',
        '48': '48px',
      },
      borderRadius: {
        'button': '12px',
        'card': '16px',
        'modal': '18px',
      },
      boxShadow: {
        'elevation-1': '0 6px 18px rgba(0, 0, 0, 0.35)',
        'elevation-2': '0 12px 32px rgba(0, 0, 0, 0.45)',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(90deg, #00CCFF 0%, #4DA3FF 100%)',
      },
    },
  },
  plugins: [],
}
