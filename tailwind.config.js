// Config Tailwind - on dit à tailwind où chercher les classes
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts}', // tous les fichiers vue et js
  ],
  theme: {
    extend: {
      // on peut ajouter des couleurs custom ici si besoin
    },
  },
  plugins: [],
}