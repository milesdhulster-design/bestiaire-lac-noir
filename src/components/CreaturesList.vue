<script setup>
import CreatureCard from '@/components/CreatureCard.vue'
</script>

<template>
  <div>
    <div class="mb-8 flex items-end justify-between">
      <h1 class="poster-title font-title text-4xl text-ocre">Bestiaire</h1>
      <p class="font-display text-xl tracking-widest text-algue">6 créatures à l'affiche</p>
    </div>

    <div class="grid gap-8 sm:grid-cols-2">
      <!-- Provisoire : 6 cartes identiques, les vraies données arrivent au commit 8 -->
      <CreatureCard v-for="n in 6" :key="n" />
    </div>
  </div>
</template>
