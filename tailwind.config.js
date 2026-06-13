export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        pranared: '#B91C1C',
        pranasecondary: '#DC2626',
        pranagold: '#FACC15',
        pranamaroon: '#7B1E1E',
        pranacream: '#FFF7ED',
        pranaglow: '#FEF2F2',
        pranawhite: '#FFFFFF',
        pranadark: '#111827',
        pranatext: '#374151',
      },
      boxShadow: {
        premium: '0 20px 60px rgba(0,0,0,0.22)',
      },
      fontFamily: {
        elegant: ['"Cinzel", serif'],
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
};
