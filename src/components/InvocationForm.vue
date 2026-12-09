<script setup>
import { reactive, ref, computed } from 'vue'
import { CREATURE_TYPES } from '@/stores/bestiary'
import { useRouter } from 'vue-router'
import { useBestiaryStore } from '@/stores/bestiary'

// Saisie locale : rien n'entre dans la mémoire commune
// tant que le formulaire n'est pas valide.
const form = reactive({
  name: '',
  type: CREATURE_TYPES[0],
  hp: null,
  attack: null,
  defense: null,
  legend: '',
const bestiary = useBestiaryStore()
const router = useRouter()
})

// Passe à true au premier clic sur « Invoquer » : les erreurs s'affichent à partir de là
const submitted = ref(false)

// Vrai si la valeur est un nombre entier compris entre min et max
const isIntegerBetween = (value, min, max) =>
  Number.isInteger(value) && value >= min && value <= max

// Règles du README : chaque champ invalide reçoit un message d'erreur
const errors = computed(() => {
  const result = {}
  if (form.name.length < 2 || form.name.length > 30) {
    result.name = 'Le nom est obligatoire (2 à 30 caractères).'
  }
  if (!CREATURE_TYPES.includes(form.type)) {
    result.type = 'Choisis un type dans la liste.'
  }
  if (!isIntegerBetween(form.hp, 1, 200)) {
    result.hp = 'Un nombre entier entre 1 et 200.'
  }
  if (!isIntegerBetween(form.attack, 0, 50)) {
    result.attack = 'Un nombre entier entre 0 et 50.'
  }
  if (!isIntegerBetween(form.defense, 0, 50)) {
    result.defense = 'Un nombre entier entre 0 et 50.'
  }
  if (form.legend.length > 80) {
    result.legend = '80 caractères maximum.'
  }
  return result
})

const isValid = computed(() => Object.keys(errors.value).length === 0)

function submit() {
  submitted.value = true
  // Formulaire invalide : on s'arrête là, rien n'est créé
  if (!isValid.value) return

  // { ...form } : on envoie une copie, pas l'objet réactif du formulaire
  bestiary.add({ ...form })
  // Navigation programmatique : retour automatique à l'écran 1
  router.push({ name: 'bestiary' })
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
      <p v-if="submitted && errors.name" class="mt-1 text-base text-sang">⚠ {{ errors.name }}</p>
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
      <p v-if="submitted && errors.type" class="mt-1 text-base text-sang">⚠ {{ errors.type }}</p>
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
        <p v-if="submitted && errors.hp" class="mt-1 text-base text-sang">⚠ {{ errors.hp }}</p>
      </div>
      <div>
        <label for="attack" class="block font-display text-xl tracking-widest">♠ Attaque</label>
        <input
          id="attack"
          v-model.number="form.attack"
          type="number"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        />
        <p v-if="submitted && errors.attack" class="mt-1 text-base text-sang">
          ⚠ {{ errors.attack }}
        </p>
      </div>
      <div>
        <label for="defense" class="block font-display text-xl tracking-widest">♦ Défense</label>
        <input
          id="defense"
          v-model.number="form.defense"
          type="number"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        />
        <p v-if="submitted && errors.defense" class="mt-1 text-base text-sang">
          ⚠ {{ errors.defense }}
        </p>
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
      <p v-if="submitted && errors.legend" class="mt-1 text-base text-sang">
        ⚠ {{ errors.legend }}
      </p>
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
