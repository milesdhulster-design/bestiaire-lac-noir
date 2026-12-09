<script setup>
import CreaturesList from '@/components/CreaturesList.vue'
import FavoritesAside from '@/components/FavoritesAside.vue'
</script>

<template>
  <!-- La vue ne fait que la mise en page : liste à gauche, résumé à droite -->
  <section class="grid gap-10 lg:grid-cols-3">
    <div class="lg:col-span-2">
      <CreaturesList />
    </div>
    <FavoritesAside />
  </section>
</template>
