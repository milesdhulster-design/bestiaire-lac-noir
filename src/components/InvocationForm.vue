<script setup>
import { reactive } from 'vue'
import { CREATURE_TYPES } from '@/stores/bestiary'

// Saisie locale : rien n'entre dans la mémoire commune
// tant que le formulaire n'est pas valide.
const form = reactive({
  name: '',
  type: CREATURE_TYPES[0],
  hp: null,
  attack: null,
  defense: null,
  legend: '',
})

function submit() {
  // Branché aux commits suivants (validation, puis ajout au store)
}
</script>

<template>
  <!-- .prevent : empêche l'envoi classique (qui rechargerait la page) -->
  <form
    class="paper relative space-y-6 border-[6px] border-double border-encre p-7 text-encre shadow-[8px_8px_0_0_rgba(0,0,0,0.6)]"
    @submit.prevent="submit"
  >
    <span
      class="absolute -top-5 right-4 rotate-6 border-4 border-sang bg-papier px-3 py-1 font-display text-xl tracking-widest text-sang"
    >
      DOSSIER CONFIDENTIEL
    </span>

    <div>
      <label for="name" class="block font-display text-xl tracking-widest">Nom</label>
      <input
        id="name"
        v-model.trim="form.name"
        type="text"
        placeholder="Ex. : L'Ombre du ponton"
        class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 placeholder:text-encre/40 focus:border-sang focus:outline-none"
      />
    </div>

    <div>
      <label for="type" class="block font-display text-xl tracking-widest">Type</label>
      <select
        id="type"
        v-model="form.type"
        class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
      >
        <option v-for="type in CREATURE_TYPES" :key="type">{{ type }}</option>
      </select>
    </div>

    <div class="grid grid-cols-3 gap-4">
      <div>
        <label for="hp" class="block font-display text-xl tracking-widest">♥ PV</label>
        <input
          id="hp"
          v-model.number="form.hp"
          type="number"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        />
      </div>
      <div>
        <label for="attack" class="block font-display text-xl tracking-widest">♠ Attaque</label>
        <input
          id="attack"
          v-model.number="form.attack"
          type="number"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        />
      </div>
      <div>
        <label for="defense" class="block font-display text-xl tracking-widest">♦ Défense</label>
        <input
          id="defense"
          v-model.number="form.defense"
          type="number"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        />
      </div>
    </div>

    <div>
      <label for="legend" class="block font-display text-xl tracking-widest">
        Légende (facultatif)
      </label>
      <textarea
        id="legend"
        v-model.trim="form.legend"
        rows="3"
        placeholder="Une phrase qui fait frissonner…"
        class="w-full border-2 border-encre/40 bg-transparent px-2 py-2 placeholder:text-encre/40 focus:border-sang focus:outline-none"
      ></textarea>
    </div>

    <div class="flex flex-wrap items-center gap-5">
      <button
        type="submit"
        class="border-2 border-sang bg-sang px-5 py-2 font-display text-2xl tracking-widest text-papier hover:brightness-110"
      >
        ☠ Invoquer
      </button>
      <RouterLink :to="{ name: 'bestiary' }" class="text-encre/70 hover:text-sang">
        ← Retour au bestiaire
      </RouterLink>
    </div>
  </form>
</template>
