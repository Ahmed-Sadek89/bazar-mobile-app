const cssVar = (name) => `var(--${name})`;

module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],

  presets: [require("nativewind/preset")],

  theme: {
    extend: {
      fontFamily: {
        sans: ["OpenSans-Regular"],
        roboto: ["Roboto-Regular"],
      },

      colors: {
        gray: {
          50: cssVar("gray-50"),
          100: cssVar("gray-100"),
          200: cssVar("gray-200"),
          300: cssVar("gray-300"),
          400: cssVar("gray-400"),
          500: cssVar("gray-500"),
          600: cssVar("gray-600"),
          700: cssVar("gray-700"),
          800: cssVar("gray-800"),
          900: cssVar("gray-900"),
        },

        primary: {
          50: cssVar("primary-50"),
          100: cssVar("primary-100"),
          200: cssVar("primary-200"),
          300: cssVar("primary-300"),
          400: cssVar("primary-400"),
          500: cssVar("primary-500"),
          600: cssVar("primary-600"),
          700: cssVar("primary-700"),
          800: cssVar("primary-800"),
          900: cssVar("primary-900"),
        },

        white: cssVar("white"),
        yellow: cssVar("yellow"),
        orange: cssVar("orange"),
        red: cssVar("red"),
        blue: cssVar("blue"),
      },
    },
  },
};