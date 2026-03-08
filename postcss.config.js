// PostCSS est nécessaire pour que Tailwind soit compilé
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {}, // ajoute les préfixes pour les vieux navigateurs
  },
}