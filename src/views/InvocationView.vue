<template>
  <section class="mx-auto max-w-xl">
    <h1 class="poster-title mb-8 font-title text-4xl text-ocre">Invoquer une créature</h1>

    <form
      class="paper relative space-y-6 border-[6px] border-double border-encre p-7 text-encre shadow-[8px_8px_0_0_rgba(0,0,0,0.6)]"
    >
      <span
        class="absolute -top-5 right-4 rotate-6 border-4 border-sang bg-papier px-3 py-1 font-display text-xl tracking-widest text-sang"
        >DOSSIER CONFIDENTIEL</span
      >

      <div>
        <label for="nom" class="block font-display text-xl tracking-widest">Nom</label>
        <input
          id="nom"
          type="text"
          placeholder="Ex. : L'Ombre du ponton"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 placeholder:text-encre/40 focus:border-sang focus:outline-none"
        />
        <p class="mt-1 text-base text-sang">⚠ Le nom est obligatoire.</p>
      </div>

      <div>
        <label for="type" class="block font-display text-xl tracking-widest">Type</label>
        <select
          id="type"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        >
          <option>Lac</option>
          <option>Marais</option>
          <option>Spectre</option>
          <option>Bête</option>
          <option>Savant</option>
        </select>
      </div>

      <div class="grid grid-cols-3 gap-4">
        <div>
          <label for="pv" class="block font-display text-xl tracking-widest">♥ PV</label>
          <input
            id="pv"
            type="number"
            class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
          />
        </div>
        <div>
          <label for="atk" class="block font-display text-xl tracking-widest">♠ Attaque</label>
          <input
            id="atk"
            type="number"
            class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
          />
        </div>
        <div>
          <label for="def" class="block font-display text-xl tracking-widest">♦ Défense</label>
          <input
            id="def"
            type="number"
            class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label for="legende" class="block font-display text-xl tracking-widest"
          >Légende (facultatif)</label
        >
        <textarea
          id="legende"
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
  </section>
</template>
