<template>
  <article
    class="paper odd:-rotate-1 even:rotate-1 border-[6px] border-double border-encre p-4 text-encre shadow-[8px_8px_0_0_rgba(0,0,0,0.6)] transition hover:-translate-y-1 hover:rotate-0"
  >
    <header class="flex items-start justify-between gap-2">
      <div>
        <p class="font-display text-sm tracking-widest text-encre/60">N° 01</p>
        <h3 class="font-display text-3xl leading-none text-sang">La Chose des roseaux</h3>
      </div>
      <span
        class="rotate-6 border-2 border-sang px-2 py-0.5 font-display text-base uppercase tracking-widest text-sang"
        >Marais</span
      >
    </header>
    <p class="my-3 border-y border-encre/30 py-2 text-base italic">
      « Ça bruisse dans les roseaux. Et ce n'est pas le vent. »
    </p>
    <dl class="grid grid-cols-3 gap-2 text-center">
      <div class="border-2 border-encre p-1">
        <dt class="font-display text-sm tracking-widest">♥ PV</dt>
        <dd class="font-display text-3xl leading-none">40</dd>
      </div>
      <div class="border-2 border-encre p-1">
        <dt class="font-display text-sm tracking-widest">♠ Attaque</dt>
        <dd class="font-display text-3xl leading-none">12</dd>
      </div>
      <div class="border-2 border-encre p-1">
        <dt class="font-display text-sm tracking-widest">♦ Défense</dt>
        <dd class="font-display text-3xl leading-none">6</dd>
      </div>
    </dl>
    <div class="mt-4 flex gap-2">
      <button
        type="button"
        class="flex-1 border-2 border-sang bg-sang px-2 py-2 font-display text-lg tracking-widest text-papier"
      >
        ♥ En favori
      </button>
      <button
        type="button"
        aria-label="Bannir La Chose des roseaux"
        class="border-2 border-encre/50 px-2 py-2 font-display text-lg tracking-widest text-encre/60 hover:border-sang hover:text-sang"
      >
        ✕ Bannir
      </button>
    </div>
  </article>
</template>
