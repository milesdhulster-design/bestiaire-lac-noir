<template>
  <div>
    <div class="mb-8 flex items-end justify-between">
      <h1 class="poster-title font-title text-4xl text-ocre">Bestiaire</h1>
      <p class="font-display text-xl tracking-widest text-algue">6 créatures à l'affiche</p>
    </div>

    <div class="grid gap-8 sm:grid-cols-2">
      <!-- Carte 1 -->
      <article
        class="paper -rotate-1 border-[6px] border-double border-encre p-4 text-encre shadow-[8px_8px_0_0_rgba(0,0,0,0.6)] transition hover:-translate-y-1 hover:rotate-0"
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
      <!-- Carte 2 -->
      <article
        class="paper rotate-1 border-[6px] border-double border-encre p-4 text-encre shadow-[8px_8px_0_0_rgba(0,0,0,0.6)] transition hover:-translate-y-1 hover:rotate-0"
      >
        <header class="flex items-start justify-between gap-2">
          <div>
            <p class="font-display text-sm tracking-widest text-encre/60">N° 02</p>
            <h3 class="font-display text-3xl leading-none text-sang">Le Veilleur du phare</h3>
          </div>
          <span
            class="rotate-6 border-2 border-sang px-2 py-0.5 font-display text-base uppercase tracking-widest text-sang"
            >Spectre</span
          >
        </header>
        <p class="my-3 border-y border-encre/30 py-2 text-base italic">
          « Son faisceau balaie le lac. Il cherche quelqu'un. »
        </p>
        <dl class="grid grid-cols-3 gap-2 text-center">
          <div class="border-2 border-encre p-1">
            <dt class="font-display text-sm tracking-widest">♥ PV</dt>
            <dd class="font-display text-3xl leading-none">55</dd>
          </div>
          <div class="border-2 border-encre p-1">
            <dt class="font-display text-sm tracking-widest">♠ Attaque</dt>
            <dd class="font-display text-3xl leading-none">18</dd>
          </div>
          <div class="border-2 border-encre p-1">
            <dt class="font-display text-sm tracking-widest">♦ Défense</dt>
            <dd class="font-display text-3xl leading-none">4</dd>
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
            aria-label="Bannir Le Veilleur du phare"
            class="border-2 border-encre/50 px-2 py-2 font-display text-lg tracking-widest text-encre/60 hover:border-sang hover:text-sang"
          >
            ✕ Bannir
          </button>
        </div>
      </article>
      <!-- Carte 3 -->
      <article
        class="paper -rotate-1 border-[6px] border-double border-encre p-4 text-encre shadow-[8px_8px_0_0_rgba(0,0,0,0.6)] transition hover:-translate-y-1 hover:rotate-0"
      >
        <header class="flex items-start justify-between gap-2">
          <div>
            <p class="font-display text-sm tracking-widest text-encre/60">N° 03</p>
            <h3 class="font-display text-3xl leading-none text-sang">L'Écailleux du lac noir</h3>
          </div>
          <span
            class="rotate-6 border-2 border-sang px-2 py-0.5 font-display text-base uppercase tracking-widest text-sang"
            >Lac</span
          >
        </header>
        <p class="my-3 border-y border-encre/30 py-2 text-base italic">
          « Venue des profondeurs, elle n'a jamais pardonné aux baigneurs. »
        </p>
        <dl class="grid grid-cols-3 gap-2 text-center">
          <div class="border-2 border-encre p-1">
            <dt class="font-display text-sm tracking-widest">♥ PV</dt>
            <dd class="font-display text-3xl leading-none">80</dd>
          </div>
          <div class="border-2 border-encre p-1">
            <dt class="font-display text-sm tracking-widest">♠ Attaque</dt>
            <dd class="font-display text-3xl leading-none">25</dd>
          </div>
          <div class="border-2 border-encre p-1">
            <dt class="font-display text-sm tracking-widest">♦ Défense</dt>
            <dd class="font-display text-3xl leading-none">15</dd>
          </div>
        </dl>
        <div class="mt-4 flex gap-2">
          <button
            type="button"
            class="flex-1 border-2 border-sang px-2 py-2 font-display text-lg tracking-widest text-sang hover:bg-sang hover:text-papier"
          >
            ♡ Ajouter aux favoris
          </button>
          <button
            type="button"
            aria-label="Bannir L'Écailleux du lac noir"
            class="border-2 border-encre/50 px-2 py-2 font-display text-lg tracking-widest text-encre/60 hover:border-sang hover:text-sang"
          >
            ✕ Bannir
          </button>
        </div>
      </article>
      <!-- Carte 4 -->
      <article
        class="paper rotate-1 border-[6px] border-double border-encre p-4 text-encre shadow-[8px_8px_0_0_rgba(0,0,0,0.6)] transition hover:-translate-y-1 hover:rotate-0"
      >
        <header class="flex items-start justify-between gap-2">
          <div>
            <p class="font-display text-sm tracking-widest text-encre/60">N° 04</p>
            <h3 class="font-display text-3xl leading-none text-sang">La Momie du grenier</h3>
          </div>
          <span
            class="rotate-6 border-2 border-sang px-2 py-0.5 font-display text-base uppercase tracking-widest text-sang"
            >Spectre</span
          >
        </header>
        <p class="my-3 border-y border-encre/30 py-2 text-base italic">
          « Enroulée de bandelettes, elle attend dans la poussière. »
        </p>
        <dl class="grid grid-cols-3 gap-2 text-center">
          <div class="border-2 border-encre p-1">
            <dt class="font-display text-sm tracking-widest">♥ PV</dt>
            <dd class="font-display text-3xl leading-none">35</dd>
          </div>
          <div class="border-2 border-encre p-1">
            <dt class="font-display text-sm tracking-widest">♠ Attaque</dt>
            <dd class="font-display text-3xl leading-none">15</dd>
          </div>
          <div class="border-2 border-encre p-1">
            <dt class="font-display text-sm tracking-widest">♦ Défense</dt>
            <dd class="font-display text-3xl leading-none">20</dd>
          </div>
        </dl>
        <div class="mt-4 flex gap-2">
          <button
            type="button"
            class="flex-1 border-2 border-sang px-2 py-2 font-display text-lg tracking-widest text-sang hover:bg-sang hover:text-papier"
          >
            ♡ Ajouter aux favoris
          </button>
          <button
            type="button"
            aria-label="Bannir La Momie du grenier"
            class="border-2 border-encre/50 px-2 py-2 font-display text-lg tracking-widest text-encre/60 hover:border-sang hover:text-sang"
          >
            ✕ Bannir
          </button>
        </div>
      </article>
      <!-- Carte 5 -->
      <article
        class="paper -rotate-1 border-[6px] border-double border-encre p-4 text-encre shadow-[8px_8px_0_0_rgba(0,0,0,0.6)] transition hover:-translate-y-1 hover:rotate-0"
      >
        <header class="flex items-start justify-between gap-2">
          <div>
            <p class="font-display text-sm tracking-widest text-encre/60">N° 05</p>
            <h3 class="font-display text-3xl leading-none text-sang">
              Le Loup-garou du brouillard
            </h3>
          </div>
          <span
            class="rotate-6 border-2 border-sang px-2 py-0.5 font-display text-base uppercase tracking-widest text-sang"
            >Bête</span
          >
        </header>
        <p class="my-3 border-y border-encre/30 py-2 text-base italic">
          « On l'entend hurler quand la brume monte du marais. »
        </p>
        <dl class="grid grid-cols-3 gap-2 text-center">
          <div class="border-2 border-encre p-1">
            <dt class="font-display text-sm tracking-widest">♥ PV</dt>
            <dd class="font-display text-3xl leading-none">120</dd>
          </div>
          <div class="border-2 border-encre p-1">
            <dt class="font-display text-sm tracking-widest">♠ Attaque</dt>
            <dd class="font-display text-3xl leading-none">22</dd>
          </div>
          <div class="border-2 border-encre p-1">
            <dt class="font-display text-sm tracking-widest">♦ Défense</dt>
            <dd class="font-display text-3xl leading-none">18</dd>
          </div>
        </dl>
        <div class="mt-4 flex gap-2">
          <button
            type="button"
            class="flex-1 border-2 border-sang px-2 py-2 font-display text-lg tracking-widest text-sang hover:bg-sang hover:text-papier"
          >
            ♡ Ajouter aux favoris
          </button>
          <button
            type="button"
            aria-label="Bannir Le Loup-garou du brouillard"
            class="border-2 border-encre/50 px-2 py-2 font-display text-lg tracking-widest text-encre/60 hover:border-sang hover:text-sang"
          >
            ✕ Bannir
          </button>
        </div>
      </article>
      <!-- Carte 6 -->
      <article
        class="paper rotate-1 border-[6px] border-double border-encre p-4 text-encre shadow-[8px_8px_0_0_rgba(0,0,0,0.6)] transition hover:-translate-y-1 hover:rotate-0"
      >
        <header class="flex items-start justify-between gap-2">
          <div>
            <p class="font-display text-sm tracking-widest text-encre/60">N° 06</p>
            <h3 class="font-display text-3xl leading-none text-sang">Le Savant maudit</h3>
          </div>
          <span
            class="rotate-6 border-2 border-sang px-2 py-0.5 font-display text-base uppercase tracking-widest text-sang"
            >Savant</span
          >
        </header>
        <p class="my-3 border-y border-encre/30 py-2 text-base italic">
          « Il voulait réveiller les morts. Il a réveillé pire. »
        </p>
        <dl class="grid grid-cols-3 gap-2 text-center">
          <div class="border-2 border-encre p-1">
            <dt class="font-display text-sm tracking-widest">♥ PV</dt>
            <dd class="font-display text-3xl leading-none">70</dd>
          </div>
          <div class="border-2 border-encre p-1">
            <dt class="font-display text-sm tracking-widest">♠ Attaque</dt>
            <dd class="font-display text-3xl leading-none">30</dd>
          </div>
          <div class="border-2 border-encre p-1">
            <dt class="font-display text-sm tracking-widest">♦ Défense</dt>
            <dd class="font-display text-3xl leading-none">10</dd>
          </div>
        </dl>
        <div class="mt-4 flex gap-2">
          <button
            type="button"
            class="flex-1 border-2 border-sang px-2 py-2 font-display text-lg tracking-widest text-sang hover:bg-sang hover:text-papier"
          >
            ♡ Ajouter aux favoris
          </button>
          <button
            type="button"
            aria-label="Bannir Le Savant maudit"
            class="border-2 border-encre/50 px-2 py-2 font-display text-lg tracking-widest text-encre/60 hover:border-sang hover:text-sang"
          >
            ✕ Bannir
          </button>
        </div>
      </article>
    </div>
  </div>
</template>
