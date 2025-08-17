/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./pages/**/*.{js,ts,jsx,tsx}","./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        neon: { green:'#39FF14', pink:'#FF00E6', purple:'#9B5CFF', blue:'#00E7FF' }
      }
    }
  },
  plugins: [],
};
