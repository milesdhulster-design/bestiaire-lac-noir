<script setup>
import { useRoute } from 'vue-router'
import { useBestiaryStore } from '@/stores/bestiary'

// Route courante : sert à mettre en évidence le lien de l'écran affiché
const route = useRoute()

// L'en-tête lit le nombre de favoris dans la mémoire commune
const bestiary = useBestiaryStore()

const links = [
  { name: 'bestiary', label: 'Bestiaire' },
  { name: 'invocation', label: 'Invoquer' },
]
</script>

<template>
  <!-- En-tête commun à tous les écrans : reste en dehors des vues -->
  <header class="border-b-4 border-double border-papier/50 bg-abysse/70">
    <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5">
      <RouterLink :to="{ name: 'bestiary' }" class="block">
        <span class="block font-display text-sm tracking-[0.4em] text-algue">
          UNE SÉANCE DE MINUIT
        </span>
        <span class="poster-title block font-title text-4xl text-ocre sm:text-5xl">
          Le Bestiaire du Lac Noir
        </span>
      </RouterLink>

      <!-- RouterLink change d'écran sans recharger la page -->
      <nav class="flex gap-3 font-display text-xl tracking-widest">
        <RouterLink
          v-for="link in links"
          :key="link.name"
          :to="{ name: link.name }"
          class="border-2 px-4 py-1"
          :class="
            route.name === link.name
              ? 'border-ocre bg-ocre text-encre'
              : 'border-papier/70 hover:border-ocre hover:text-ocre'
          "
        >
          {{ link.label }}
          <!-- Compteur de favoris, uniquement sur le lien du bestiaire -->
          <span v-if="link.name === 'bestiary'" :aria-label="`${bestiary.favoritesCount} favoris`">
            ♥ {{ bestiary.favoritesCount }}
          </span>
        </RouterLink>
      </nav>
    </div>
  </header>
</template>
