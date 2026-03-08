import { createApp } from 'vue'
import App from './App.vue'

// Import PrimeVue et son thème
import PrimeVue from 'primevue/config'
import Aura from '@primevue/themes/aura' // thème par défaut, on peut changer

// Import du CSS global (tailwind + primeicons)
import './assets/main.css'

const app = createApp(App)

// On installe PrimeVue avec le thème Aura
app.use(PrimeVue, {
  theme: {
    preset: Aura
  }
})

app.mount('#app')