// File: tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "var(--color-primary)",
        secondary: "var(--color-secondary)",
        accent: "var(--color-accent)",
        "bg-light": "var(--color-bg-light)",
        "bg-dark": "var(--color-bg-dark)",
        "surface-light": "var(--color-surface-light)",
        "surface-dark": "var(--color-surface-dark)",
        "surface-alt-dark": "var(--color-surface-alt)",
        "border-dark": "var(--color-border-dark)",
        "text-light": "var(--color-text-light)",
        "text-dark": "var(--color-text-dark)",
        "muted-light": "var(--color-muted-light)",
        "muted-dark": "var(--color-muted-dark)"
      }
    }
  },
  plugins: []
};
