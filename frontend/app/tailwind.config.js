// tailwind.config.js
export default {
    content: [
      "./index.html",                 // Vite
      "./src/**/*.{js,ts,jsx,tsx}",   // React files
    ],
    darkMode: 'class',
    theme: {
      extend: {},
    },
    plugins: [
      require('flowbite/plugin')
    ],
  }
  