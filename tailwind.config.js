/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        palestine: {
          red: '#CE1126',
          green: '#007A3D', 
          black: '#000000',
          white: '#FFFFFF'
        },
        israel: {
          blue: '#0038B8',
          white: '#FFFFFF',
          star: '#0038B8'
        },
        crypto: {
          gold: '#F7931A',
          dark: '#1A1A1A',
          gray: '#2D2D2D'
        }
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
        'spin-slow': 'spin 3s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'shake': 'shake 0.5s ease-in-out infinite',
        'zoom': 'zoom 0.3s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'fade-in': 'fadeIn 1s ease-in',
        'scale-up': 'scaleUp 0.3s ease-out'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' }
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(247, 147, 26, 0.5)' },
          '100%': { boxShadow: '0 0 20px rgba(247, 147, 26, 0.8)' }
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-5px)' },
          '75%': { transform: 'translateX(5px)' }
        },
        zoom: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.05)' }
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        slideDown: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        scaleUp: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        }
      },
      backgroundImage: {
        'gradient-palestine': 'linear-gradient(135deg, #CE1126 0%, #007A3D 50%, #000000 100%)',
        'gradient-israel': 'linear-gradient(135deg, #0038B8 0%, #FFFFFF 50%, #0038B8 100%)',
        'gradient-crypto': 'linear-gradient(135deg, #F7931A 0%, #1A1A1A 100%)',
        'gradient-battle': 'linear-gradient(135deg, #CE1126 0%, #000000 25%, #007A3D 50%, #0038B8 75%, #F7931A 100%)'
      },
      fontFamily: {
        'display': ['Orbitron', 'monospace'],
        'battle': ['Rajdhani', 'sans-serif']
      }
    },
  },
  plugins: [],
}