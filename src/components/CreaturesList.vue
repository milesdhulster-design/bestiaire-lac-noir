<script setup>
import { useBestiaryStore } from '@/stores/bestiary'
import CreatureCard from '@/components/CreatureCard.vue'

// La liste lit les créatures directement dans la mémoire commune
const bestiary = useBestiaryStore()
</script>

<template>
  <div>
    <div class="mb-8 flex items-end justify-between">
      <h1 class="poster-title font-title text-4xl text-ocre">Bestiaire</h1>
      <p class="font-display text-xl tracking-widest text-algue">
        {{ bestiary.creatures.length }} créatures à l'affiche
      </p>
    </div>

    <div class="grid gap-8 sm:grid-cols-2">
      <!-- Une seule donnée descend vers la carte : la créature elle-même -->
      <CreatureCard
        v-for="creature in bestiary.creatures"
        :key="creature.id"
        :creature="creature"
      />
    </div>
  </div>
</template>
