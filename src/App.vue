<template>
  <!-- En-tête commun à tous les écrans -->
  <header class="border-b-4 border-double border-papier/50 bg-abysse/70">
    <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5">
      <div>
        <span class="block font-display text-sm tracking-[0.4em] text-algue">
          UNE SÉANCE DE MINUIT
        </span>
        <span class="poster-title block font-title text-4xl text-ocre sm:text-5xl">
          Le Bestiaire du Lac Noir
        </span>
      </div>
    </div>
  </header>

  <!-- Zone où le routeur affiche la vue correspondant à l'adresse -->
  <main class="mx-auto max-w-6xl px-4 py-10">
    <RouterView />
  </main>

  <!-- Pied de page commun -->
  <footer class="mt-20 border-t-4 border-double border-papier/50 bg-abysse/70 py-8 text-center">
    <p class="font-title text-3xl text-ocre">— Fin ? —</p>
    <p class="mt-2 font-display text-lg tracking-widest text-papier/60">
      EAFC Charlemagne · Défi Framework côté client
    </p>
  </footer>
</template>
