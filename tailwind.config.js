
const plugin = require("tailwindcss/plugin");

const cssVar = (name) => `var(--${name})`;

const fontUtility = (
  fontFamily,
  fontWeight,
  fontSize,
  lineHeight = "normal",
  letterSpacing = "normal"
) => ({
  fontFamily,
  fontWeight,
  fontSize,
  lineHeight,
  letterSpacing,
});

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

  plugins: [
    plugin(({ addUtilities }) => {
      addUtilities({
        ".heading-h1": fontUtility("OpenSans-Bold", "700", "40px"),
        ".heading-h2": fontUtility("OpenSans-Bold", "700", "32px", "1", "0"),
        ".heading-h3": fontUtility("OpenSans-Bold", "700", "24px", "1.35", "-0.03em"),
        ".heading-h4": fontUtility("OpenSans-Bold", "700", "20px", "1.4", "-0.03em"),
        ".heading-h5": fontUtility("OpenSans-Bold", "700", "18px", "1.35", "-0.03em"),
        ".heading-h6": fontUtility("OpenSans-Bold", "700", "16px", "1.5", "0.3px"),

        ".body-18-medium": fontUtility("Roboto-Medium", "500", "18px", "1.5", "0.3px"),
        ".body-16-SemiBold": fontUtility("Roboto-SemiBold", "600", "16px", "1.5"),
        ".body-16-Medium": fontUtility("Roboto-Medium", "500", "16px", "1.5"),
        ".body-16-Regular": fontUtility("Roboto-Regular", "400", "16px", "1.5"),
        ".body-14-Bold": fontUtility("Roboto-Bold", "700", "14px", "1.4", "0.3px"),
        ".body-14-SemiBold": fontUtility("Roboto-SemiBold", "600", "14px", "1.4"),
        ".body-14-Medium": fontUtility("Roboto-Medium", "500", "14px", "1.4"),
        ".body-14-Regular": fontUtility("Roboto-Regular", "400", "14px", "1.4"),
        ".body-12-Bold": fontUtility("Roboto-Bold", "700", "12px", "1.35", "0.3px"),
        ".body-12-SemiBold": fontUtility("Roboto-SemiBold", "600", "12px", "1.35"),
        ".body-12-Medium": fontUtility("Roboto-Medium", "500", "12px", "1.35"),
        ".body-12-Regular": fontUtility("Roboto-Regular", "400", "12px", "1.35"),
      });
    }),
  ],
};
