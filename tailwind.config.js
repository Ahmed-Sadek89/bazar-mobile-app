/** @type {import('tailwindcss').Config} */
const plugin = require('tailwindcss/plugin');

const fontUtility = (fontFamily, fontWeight, fontSize, lineHeight = 'normal', letterSpacing = '0') => ({
  fontFamily,
  fontWeight,
  fontSize,
  lineHeight,
  letterSpacing,
});

module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      fontFamily: {
        sans: ['OpenSans-Regular'],
        roboto: ['Roboto-Regular'],
      },
      colors: {
        gray: { 50: '#FAFAFA', 100: '#F5F5F5', 200: '#E8E8E8', 300: '#D6D6D6', 400: '#B8B8B8', 500: '#A6A6A6', 600: '#7A7A7A', 700: '#454545', 800: '#292929', 900: '#121212' },
        primary: { 50: '#FAF9FD', 100: '#E5DEF8', 200: '#CABCEF', 300: '#A28CE0', 400: '#7D64C3', 500: '#54408C', 600: '#352368', 700: '#251554', 800: '#10052F', 900: '#09031B' },
        white: '#FFFFFF',
        yellow: '#F5BE00',
        orange: '#FF8C39',
        red: '#EF5A56',
        blue: '#3784FB',
      },
    },
  },
  plugins: [
    plugin(({ addUtilities }) => {
      addUtilities({
        '.heading-h1': fontUtility('OpenSans-Bold', '700', '40px'),
        '.heading-h2': fontUtility('OpenSans-Bold', '700', '32px', '1', '0'),
        '.heading-h3': fontUtility('OpenSans-Bold', '700', '24px', '1.35', '-0.03em'),
        '.heading-h4': fontUtility('OpenSans-Bold', '700', '20px', '1.4', '-0.03em'),
        '.heading-h5': fontUtility('OpenSans-Bold', '700', '18px', '1.35', '-0.03em'),
        '.heading-h6': fontUtility('OpenSans-Bold', '700', '16px', '1.5', '0.3px'),
        '.body-18-medium': fontUtility('Roboto-Medium', '500', '18px', '1.5', '0.3px'),
        '.body-16-SemiBold': fontUtility('Roboto-SemiBold', '600', '16px', '1.5'),
        '.body-16-Medium': fontUtility('Roboto-Medium', '500', '16px', '1.5'),
        '.body-16-Regular': fontUtility('Roboto-Regular', '400', '16px', '1.5'),
        '.body-14-Bold': fontUtility('Roboto-Bold', '700', '14px', '1.4', '0.3px'),
        '.body-14-SemiBold': fontUtility('Roboto-SemiBold', '600', '14px', '1.4'),
        '.body-14-Medium': fontUtility('Roboto-Medium', '500', '14px', '1.4'),
        '.body-14-Regular': fontUtility('Roboto-Regular', '400', '14px', '1.4'),
        '.body-12-Bold': fontUtility('Roboto-Bold', '700', '12px', '1.35', '0.3px'),
        '.body-12-SemiBold': fontUtility('Roboto-SemiBold', '600', '12px', '1.35'),
        '.body-12-Medium': fontUtility('Roboto-Medium', '500', '12px', '1.35'),
        '.body-12-Regular': fontUtility('Roboto-Regular', '400', '12px', '1.35'),
      });
    }),
  ],
};
