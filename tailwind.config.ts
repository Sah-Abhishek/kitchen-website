import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Light theme: warm paper backgrounds, dark ink text, deep saffron accent.
        paper: "#f7f1e6", // primary page background
        linen: "#efe5d4", // alternating section / card background
        espresso: "#241910", // dark text (also text on accent buttons)
        cream: "#2a1d12", // headings (dark on light)
        sand: "#6f6151", // muted secondary text & hairline borders
        saffron: "#bf6516", // accent — deepened for contrast on cream
        turmeric: "#a8540f",
        leaf: "#4f6b46",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      transitionTimingFunction: {
        "out-strong": "cubic-bezier(0.23, 1, 0.32, 1)",
        "in-out-strong": "cubic-bezier(0.77, 0, 0.175, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
