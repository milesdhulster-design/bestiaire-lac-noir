<script setup>
import { useBestiaryStore } from '@/stores/bestiary'
import CreaturesToolbar from '@/components/CreaturesToolbar.vue'
import CreatureCard from '@/components/CreatureCard.vue'

// La liste lit les créatures visibles (filtrées) directement dans la mémoire commune
const bestiary = useBestiaryStore()
</script>

<template>
  <div>
    <div class="mb-6 flex items-end justify-between">
      <h1 class="poster-title font-title text-4xl text-ocre">Bestiaire</h1>
      <p class="font-display text-xl tracking-widest text-algue">
        {{ bestiary.visibleCreatures.length }} / {{ bestiary.creatures.length }} créatures à
        l'affiche
      </p>
    </div>

    <CreaturesToolbar />

    <div v-if="bestiary.visibleCreatures.length" class="grid gap-8 sm:grid-cols-2">
      <!-- Une seule donnée descend vers la carte : la créature elle-même -->
      <CreatureCard
        v-for="creature in bestiary.visibleCreatures"
        :key="creature.id"
        :creature="creature"
      />
    </div>

    <!-- Aucune créature ne correspond au filtre (ou bestiaire vide) -->
    <p v-else class="text-papier/70">Aucune créature ne rôde ici… pour l'instant.</p>
  </div>
</template>
