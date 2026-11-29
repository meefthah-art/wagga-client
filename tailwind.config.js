/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      colors: {
        hill: "#1F5F46",
        lake: "#2A7F9E",
        sand: "#F6EFE0",
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        wagga: {
          primary: "#1F5F46",
          "primary-content": "#FFFFFF",
          secondary: "#2A7F9E",
          "secondary-content": "#FFFFFF",
          accent: "#C98B3A",
          "accent-content": "#FFFFFF",
          neutral: "#17261F",
          "neutral-content": "#F6EFE0",
          "base-100": "#FFFFFF",
          "base-200": "#F6EFE0",
          "base-300": "#E6D9BD",
          "base-content": "#17261F",
          info: "#2A7F9E",
          success: "#2E8B57",
          warning: "#C98B3A",
          error: "#B3412F",
        },
      },
    ],
  },
};
