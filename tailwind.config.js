/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        dark: '#0F1419',
        darker: '#020617',
        muted: '#64748b',
        accent: '#fbbf24',
        'accent-2': '#f59e0b',
        'accent-3': '#d97706',
        border: '#1e293b',
      },
    },
  },
  plugins: [],
};
