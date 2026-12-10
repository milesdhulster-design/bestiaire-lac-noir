<script setup>
import { CREATURE_TYPES, useBestiaryStore } from '@/stores/bestiary'

// La barre d'outils écrit directement le choix de filtre dans la mémoire commune
const bestiary = useBestiaryStore()
</script>

<template>
  <div class="mb-8 flex flex-wrap gap-4 font-display text-lg tracking-widest">
    <label class="flex items-center gap-2">
      <span class="text-algue">TYPE</span>
      <select
        v-model="bestiary.typeFilter"
        class="border-2 border-papier/70 bg-abysse px-2 py-1 text-papier focus:border-ocre focus:outline-none"
      >
        <option value="all">Tous</option>
        <option v-for="type in CREATURE_TYPES" :key="type" :value="type">{{ type }}</option>
      </select>
    </label>
  </div>
</template>
