<script setup>
import AppHeader from '@/components/AppHeader.vue'
</script>

<template>
  <AppHeader />

  <!-- Zone où le routeur affiche la vue correspondant à l'adresse -->
  <main class="mx-auto max-w-6xl px-4 py-10">
    <!-- v-slot récupère le composant de la vue courante pour l'animer.
         mode="out-in" : l'ancien écran part avant que le nouveau n'arrive. -->
    <RouterView v-slot="{ Component }">
      <Transition name="screen" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>
  </main>

  <!-- Pied de page commun -->
  <footer class="mt-20 border-t-4 border-double border-papier/50 bg-abysse/70 py-8 text-center">
    <p class="font-title text-3xl text-ocre">— Fin ? —</p>
    <p class="mt-2 font-display text-lg tracking-widest text-papier/60">
      EAFC Charlemagne · Défi Framework côté client
    </p>
  </footer>
</template>
