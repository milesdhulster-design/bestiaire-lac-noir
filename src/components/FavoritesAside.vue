<script setup>
import { useBestiaryStore } from '@/stores/bestiary'

// Le résumé lit les favoris et les valeurs calculées dans la mémoire commune
const bestiary = useBestiaryStore()
</script>

<template>
  <aside class="relative h-fit border-y-4 border-abysse bg-abysse/80 px-9 py-5 lg:sticky lg:top-6">
    <div class="film absolute inset-y-0 left-0 w-6" aria-hidden="true"></div>
    <div class="film absolute inset-y-0 right-0 w-6" aria-hidden="true"></div>

    <p class="font-display text-sm tracking-[0.4em] text-algue">SÉANCE DE MINUIT</p>
    <h2 class="font-title text-3xl text-ocre">Mes favoris</h2>
    <hr class="my-4 border-papier/20" />

    <ul v-if="bestiary.favoritesCount" class="space-y-3">
      <li
        v-for="creature in bestiary.favorites"
        :key="creature.id"
        class="flex items-center justify-between gap-2"
      >
        <div>
          <p class="font-display text-xl leading-5 text-ocre">{{ creature.name }}</p>
          <p class="text-base text-papier/70">♥ {{ creature.hp }} · ♠ {{ creature.attack }}</p>
        </div>
        <button
          type="button"
          :aria-label="`Retirer ${creature.name} des favoris`"
          class="border border-papier/40 px-2 text-papier/70 hover:border-sang hover:text-sang"
          @click="bestiary.toggleFavorite(creature.id)"
        >
          ✕
        </button>
      </li>
    </ul>

    <!-- Message affiché à la place de la liste quand il n'y a aucun favori -->
    <p v-else class="text-papier/70">
      Aucun favori pour l'instant. Qui oses-tu inviter à la séance ?
    </p>

    <dl class="mt-6 space-y-2 border-t-2 border-papier/20 pt-4">
      <div class="flex justify-between font-display text-xl tracking-widest">
        <dt>FAVORIS</dt>
        <dd class="text-ocre">{{ bestiary.favoritesCount }}</dd>
      </div>
      <div class="flex justify-between font-display text-xl tracking-widest">
        <dt>PV TOTAUX</dt>
        <dd class="text-ocre">{{ bestiary.totalHp }}</dd>
      </div>
      <div class="flex justify-between font-display text-xl tracking-widest">
        <dt>ATTAQUE TOTALE</dt>
        <dd class="text-ocre">{{ bestiary.totalAttack }}</dd>
      </div>
      <div class="flex justify-between font-display text-xl tracking-widest">
        <dt>ATTAQUE MOYENNE</dt>
        <!-- toFixed(1) : affichage avec une décimale (ex. 15.0) -->
        <dd class="text-ocre">{{ bestiary.averageAttack.toFixed(1) }}</dd>
      </div>
    </dl>
  </aside>
</template>
