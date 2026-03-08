<template>
  <!-- test rapide : tailwind + primevue ensemble -->
  <div class="min-h-screen bg-gray-100 flex items-center justify-center">
    <div class="bg-white p-8 rounded-xl shadow-md text-center">
      <h1 class="text-3xl font-bold text-gray-800 mb-4">Mon Portfolio</h1>
      <!-- Bouton PrimeVue pour vérifier que ça marche -->
      <Button label="Hello PrimeVue 👋" icon="pi pi-check" />
    </div>
  </div>
</template>

<script setup>
// Import du composant Button de PrimeVue
import Button from 'primevue/button'
</script>