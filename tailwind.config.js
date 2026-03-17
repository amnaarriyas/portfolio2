module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brandText: '#F5E8DD', // Your fixed font color
      },
      fontFamily: {
      clash: ['var(--font-clash)', 'sans-serif'],
      serifItalic: ['var(--font-serif)', 'serif'],
    },
      fontWeight: {
        heading: 500, // Clash Display Medium
        regular: 400  // Clash Display Regular
      },
      keyframes: {
        swing: {
          "0%, 100%": { transform: "rotate(-2deg)" },
          "50%": { transform: "rotate(2deg)" },
        },
        scrollLeft: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-100%)" }
        },
        scrollRight: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(0)" }
        }
      },
      animation: {
        swing: "swing 3s ease-in-out infinite",
        "scroll-left": "scrollLeft 30s linear infinite",
        "scroll-right": "scrollRight 30s linear infinite"
      }
    }
  },
  plugins: []
};
