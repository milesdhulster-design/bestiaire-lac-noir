<script setup>
import { computed } from 'vue'
import { useBestiaryStore } from '@/stores/bestiary'

const props = defineProps({
  creature: { type: Object, required: true },
})

// Les gestes passent directement par la mémoire commune (aucun emit vers le parent)
const bestiary = useBestiaryStore()

// Numéro affiché sur deux chiffres : 1 → « 01 »
const number = computed(() => String(props.creature.id).padStart(2, '0'))

// Demande confirmation avant de bannir : l'action est définitive.
// La question à l'utilisateur relève de l'interface, donc du composant ;
// le store, lui, se contente de supprimer.
function confirmRemove() {
  if (window.confirm(`Bannir « ${props.creature.name} » du bestiaire ?`)) {
    bestiary.remove(props.creature.id)
  }
}
</script>

<template>
  <article
    class="paper odd:-rotate-1 even:rotate-1 border-[6px] border-double border-encre p-4 text-encre shadow-[8px_8px_0_0_rgba(0,0,0,0.6)] transition hover:-translate-y-1 hover:rotate-0"
  >
    <header class="flex items-start justify-between gap-2">
      <div>
        <p class="font-display text-sm tracking-widest text-encre/60">N° {{ number }}</p>
        <h3 class="font-display text-3xl leading-none text-sang">{{ creature.name }}</h3>
      </div>
      <span
        class="rotate-6 border-2 border-sang px-2 py-0.5 font-display text-base uppercase tracking-widest text-sang"
      >
        {{ creature.type }}
      </span>
    </header>

    <!-- La légende est facultative : on n'affiche le bloc que si elle existe -->
    <p v-if="creature.legend" class="my-3 border-y border-encre/30 py-2 text-base italic">
      « {{ creature.legend }} »
    </p>

    <dl class="my-3 grid grid-cols-3 gap-2 text-center">
      <div class="border-2 border-encre p-1">
        <dt class="font-display text-sm tracking-widest">♥ PV</dt>
        <dd class="font-display text-3xl leading-none">{{ creature.hp }}</dd>
      </div>
      <div class="border-2 border-encre p-1">
        <dt class="font-display text-sm tracking-widest">♠ Attaque</dt>
        <dd class="font-display text-3xl leading-none">{{ creature.attack }}</dd>
      </div>
      <div class="border-2 border-encre p-1">
        <dt class="font-display text-sm tracking-widest">♦ Défense</dt>
        <dd class="font-display text-3xl leading-none">{{ creature.defense }}</dd>
      </div>
    </dl>

    <div class="mt-4 flex gap-2">
      <!-- L'apparence du bouton reflète l'état « favori » de la créature -->
      <button
        v-if="creature.isFavorite"
        type="button"
        class="flex-1 border-2 border-sang bg-sang px-2 py-2 font-display text-lg tracking-widest text-papier"
        @click="bestiary.toggleFavorite(creature.id)"
      >
        ♥ En favori
      </button>
      <button
        v-else
        type="button"
        class="flex-1 border-2 border-sang px-2 py-2 font-display text-lg tracking-widest text-sang hover:bg-sang hover:text-papier"
        @click="bestiary.toggleFavorite(creature.id)"
      >
        ♡ Ajouter aux favoris
      </button>

      <button
        type="button"
        :aria-label="`Bannir ${creature.name}`"
        class="border-2 border-encre/50 px-2 py-2 font-display text-lg tracking-widest text-encre/60 hover:border-sang hover:text-sang"
        @click="confirmRemove"
      >
        ✕ Bannir
      </button>
    </div>
  </article>
</template>
