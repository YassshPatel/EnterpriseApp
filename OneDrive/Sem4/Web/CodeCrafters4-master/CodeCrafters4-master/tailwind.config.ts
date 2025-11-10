import type { Config } from "tailwindcss";

const config: Config = {
  mode: "jit",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/common/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    fontFamily: {
      'epilogue': ['Sora', 'sans-serif'],
      'payOne': ['Paytone One', 'sans-serif'],
      'della': ['Dela Gothic One', 'sans-serif'],
      'unbound': ['Unbounded', 'sans-serif'],
      'sora': ['Sora', 'sans-serif'],
      'syne': ['Sora', 'sans-serif'],
      'nunito': ['Nunito', 'sans-serif'],

    },
    extend: {
      maxWidth: {
        '8xl': '80rem',
        '7xl': '70rem',
        '6xl': '60rem',
        '4xl': '40rem',

        // '6xl': '64rem',
        '70%': '70%',
        '75%': '75%',
      },
      colors: {
        themeColor: "#F9B452",
        'primary': "#50D890",
        'primary-hover': "#31c677",

        'light':'#ffffff',
        'light-secondary':'#EBECF1',

        'dark':'#111111',
        'dark-secondary':'#2a2a2a',
        'dark-secondary-bg':'#1e1e1e',


        'lighter':'#848484',
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
          'grid': "url('/imgs/images/grid.webp')",
          'griddark': "url('/imgs/images/griddark.webp')",
          'gre': "url('/imgs/GRE.png')",
          'greg': "url('/imgs/GREG.png')",

          'ser1': "url('/imgs/services/1.png')",

      },
    },
    screens: {
      'xs': '576px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    fontSize: {
      '14px': '0.8rem',
      '16px': '1rem',
      '18px': '1.125rem',
      '20px': '1.25rem',
      '24px': '1.5rem',
      '32px': '2rem',
      '40px': '2.5rem',
      '48px': '3rem',
      '56px': '3.5rem',
      '64px': '4rem',
      '80px': '5rem',
      '100px': '6.25rem',
      '120px': '7.5rem',
    },
    lineHeight: {
      '24px': '24px',
      '32px': '2rem',
      '64px': '4rem',
      '90px': '5.75rem',
      '100px': '6.25rem',
      '120px': '7.5rem',
      '160px': '10rem',
    }
  },
  plugins: [],
};
export default config;
