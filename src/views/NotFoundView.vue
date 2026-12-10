<template>
  <!-- Page fixe affichée pour une adresse inconnue : elle ne parle pas au store -->
  <section
    class="paper mx-auto max-w-xl border-[6px] border-double border-encre p-8 text-center text-encre shadow-[8px_8px_0_0_rgba(0,0,0,0.6)]"
  >
    <p class="font-display text-sm tracking-[0.4em] text-encre/60">ERREUR 404</p>
    <h1 class="mt-2 font-title text-5xl text-sang">Bobine introuvable</h1>
    <p class="my-6 text-lg italic">
      « Cette salle est vide. Même les créatures n'osent pas s'y aventurer. »
    </p>
    <RouterLink
      :to="{ name: 'bestiary' }"
      class="inline-block border-2 border-sang bg-sang px-5 py-2 font-display text-2xl tracking-widest text-papier hover:brightness-110"
    >
      ← Retour au bestiaire
    </RouterLink>
  </section>
</template>
