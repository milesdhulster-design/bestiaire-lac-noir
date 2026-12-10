import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

// Types autorisés : utilisés par le formulaire et par le filtre
export const CREATURE_TYPES = ['Lac', 'Marais', 'Spectre', 'Bête', 'Savant']

// Tris proposés dans la barre d'outils : un libellé et une fonction de comparaison
// (null = ordre d'arrivée dans le bestiaire, sans tri).
export const SORT_OPTIONS = {
  default: { label: "Ordre d'arrivée", compare: null },
  attack: { label: 'Attaque ↓', compare: (a, b) => b.attack - a.attack },
  hp: { label: 'PV ↓', compare: (a, b) => b.hp - a.hp },
  defense: { label: 'Défense ↓', compare: (a, b) => b.defense - a.defense },
  name: { label: 'Nom A → Z', compare: (a, b) => a.name.localeCompare(b.name, 'fr') },
}

// Les six créatures du README, état de départ du bestiaire.
// Aucune n'est en favori au premier lancement.
const INITIAL_CREATURES = [
  {
    id: 1,
    name: 'La Chose des roseaux',
    type: 'Marais',
    hp: 40,
    attack: 12,
    defense: 6,
    legend: "Ça bruisse dans les roseaux. Et ce n'est pas le vent.",
    isFavorite: false,
  },
  {
    id: 2,
    name: 'Le Veilleur du phare',
    type: 'Spectre',
    hp: 55,
    attack: 18,
    defense: 4,
    legend: 'Son faisceau balaie le lac. Il cherche quelqu’un.',
    isFavorite: false,
  },
  {
    id: 3,
    name: "L'Écailleux du lac noir",
    type: 'Lac',
    hp: 80,
    attack: 25,
    defense: 15,
    legend: "Venue des profondeurs, elle n'a jamais pardonné aux baigneurs.",
    isFavorite: false,
  },
  {
    id: 4,
    name: 'La Momie du grenier',
    type: 'Spectre',
    hp: 35,
    attack: 15,
    defense: 20,
    legend: 'Enroulée de bandelettes, elle attend dans la poussière.',
    isFavorite: false,
  },
  {
    id: 5,
    name: 'Le Loup-garou du brouillard',
    type: 'Bête',
    hp: 120,
    attack: 22,
    defense: 18,
    legend: "On l'entend hurler quand la brume monte du marais.",
    isFavorite: false,
  },
  {
    id: 6,
    name: 'Le Savant maudit',
    type: 'Savant',
    hp: 70,
    attack: 30,
    defense: 10,
    legend: 'Il voulait réveiller les morts. Il a réveillé pire.',
    isFavorite: false,
  },
]

// Clé de sauvegarde dans le navigateur. Le « v1 » est une version :
// si la forme des données change un jour, on passe à « v2 » et les anciennes
// données (clé « v1 ») sont simplement ignorées.
const STORAGE_KEY = 'bestiaire-v1'

// Relit la sauvegarde. Renvoie null si elle est absente, illisible ou
// d'une forme inattendue : le store repart alors des valeurs de départ.
function loadSaved() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (Array.isArray(saved?.creatures) && Number.isInteger(saved?.nextId)) {
      return saved
    }
  } catch {
    // JSON invalide : on ignore la sauvegarde
  }
  return null
}

// Store « setup » : ref = state, computed = getters, fonctions = actions
// (même syntaxe que la Composition API dans les composants).
export const useBestiaryStore = defineStore('bestiary', () => {
  // ---- State ----
  // Au démarrage : on reprend la sauvegarde si elle est valide,
  // sinon on part d'une copie des six créatures de départ.
  const saved = loadSaved()
  const creatures = ref(saved ? saved.creatures : structuredClone(INITIAL_CREATURES))

  // Prochain identifiant libre : ne fait qu'augmenter, même après un bannissement,
  // donc un identifiant n'est jamais réutilisé.
  const nextId = ref(saved ? saved.nextId : INITIAL_CREATURES.length + 1)

  // Sauvegarde automatique à chaque changement. « deep » : on réagit aussi
  // quand une propriété d'une créature change (ex. isFavorite).
  watch(
    [creatures, nextId],
    () => {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ creatures: creatures.value, nextId: nextId.value }),
      )
    },
    { deep: true },
  )

  // Filtre et tri choisis dans la barre d'outils ('all' = tous les types).
  // Préférences d'affichage : volontairement non sauvegardées.
  const typeFilter = ref('all')
  const sortBy = ref('default')

  // ---- Getters (valeurs déduites, jamais stockées) ----
  // Créatures à afficher dans la liste : d'abord filtrées, puis triées
  const visibleCreatures = computed(() => {
    const filtered =
      typeFilter.value === 'all'
        ? creatures.value
        : creatures.value.filter((creature) => creature.type === typeFilter.value)

    const compare = SORT_OPTIONS[sortBy.value]?.compare
    // [...filtered] : sort() modifie le tableau sur place, on trie donc une copie
    // pour ne jamais changer l'ordre réel du bestiaire dans le state.
    return compare ? [...filtered].sort(compare) : filtered
  })

  const favorites = computed(() => creatures.value.filter((creature) => creature.isFavorite))

  const favoritesCount = computed(() => favorites.value.length)

  const totalHp = computed(() => favorites.value.reduce((sum, creature) => sum + creature.hp, 0))

  const totalAttack = computed(() =>
    favorites.value.reduce((sum, creature) => sum + creature.attack, 0),
  )

  // 0 quand il n'y a aucun favori : évite la division par zéro (NaN)
  const averageAttack = computed(() =>
    favoritesCount.value ? totalAttack.value / favoritesCount.value : 0,
  )

  // ---- Actions ----
  const findById = (id) => creatures.value.find((creature) => creature.id === id)

  // Ajoute ou retire une créature des favoris
  function toggleFavorite(id) {
    const creature = findById(id)
    if (creature) creature.isFavorite = !creature.isFavorite
  }

  // Bannit une créature : elle quitte le bestiaire, et donc aussi les favoris
  // puisque l'information « favori » est portée par la créature elle-même.
  function remove(id) {
    creatures.value = creatures.value.filter((creature) => creature.id !== id)
  }

  // Invoque une nouvelle créature (données déjà validées par le formulaire)
  function add(creature) {
    creatures.value.push({ ...creature, id: nextId.value, isFavorite: false })
    nextId.value++
  }

  return {
    creatures,
    nextId,
    typeFilter,
    sortBy,
    visibleCreatures,
    favorites,
    favoritesCount,
    totalHp,
    totalAttack,
    averageAttack,
    toggleFavorite,
    remove,
    add,
  }
})
