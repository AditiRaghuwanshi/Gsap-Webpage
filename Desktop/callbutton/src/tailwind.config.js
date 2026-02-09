/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      keyframes: {
        pulseRing1: {
          '0%': { transform: 'scale(0.85)', opacity: '0.5' },
          '70%': { transform: 'scale(1.4)', opacity: '0.2' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
        pulseRing2: {
          '0%': { transform: 'scale(0.85)', opacity: '0.35' },
          '70%': { transform: 'scale(1.5)', opacity: '0.15' },
          '100%': { transform: 'scale(1.75)', opacity: '0' },
        },
        pulseRing3: {
          '0%': { transform: 'scale(0.85)', opacity: '0.22' },
          '70%': { transform: 'scale(1.6)', opacity: '0.1' },
          '100%': { transform: 'scale(1.9)', opacity: '0' },
        },
        pulseRing4: {
          '0%': { transform: 'scale(0.85)', opacity: '0.12' },
          '70%': { transform: 'scale(1.7)', opacity: '0.05' },
          '100%': { transform: 'scale(2)', opacity: '0' },
        },
      },
      animation: {
        pulseRing1: 'pulseRing1 2s infinite cubic-bezier(0.4,0,0.6,1)',
        pulseRing2: 'pulseRing2 2s infinite cubic-bezier(0.4,0,0.6,1) 0.3s',
        pulseRing3: 'pulseRing3 2s infinite cubic-bezier(0.4,0,0.6,1) 0.6s',
        pulseRing4: 'pulseRing4 2s infinite cubic-bezier(0.4,0,0.6,1) 0.9s',
      },
    },
  },
  plugins: [],
};
