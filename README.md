# Le Bestiaire du Lac Noir

Application Vue 3 réalisée pour l'évaluation de l'UE « Framework côté client » (EAFC Charlemagne).
On y consulte les créatures du bestiaire, on choisit ses favoris et on en invoque de nouvelles.

- **Application en ligne** : https://bestiaire-lac-noir.netlify.app/
- **Dépôt** : https://github.com/milesdhulster-design/bestiaire-lac-noir

## Fonctionnalités

- **Bestiaire** (`/#/`) : cartes des créatures (nom, type, légende, PV, attaque, défense), avec ajout/retrait des favoris et bannissement.
- **Résumé des favoris** : liste des favoris, nombre, PV totaux, attaque totale et attaque moyenne.
- **Invocation** (`/#/invoquer`) : formulaire validé qui ajoute une créature puis ramène au bestiaire.
- **Mémoire durable** : l'état survit au rechargement de la page.

## Technologies

| Outil | Rôle |
| --- | --- |
| Vue 3 (Composition API, `<script setup>`) | Composants monofichiers |
| Vite | Serveur de développement et compilation de production (fichiers minifiés, vues découpées en fichiers séparés) |
| Vue Router (mode hash) | Deux routes, vues chargées à la demande |
| Pinia | Store partagé entre les écrans |
| Tailwind CSS v4 | Mise en forme (seules les classes utilisées sont conservées en production) |
| ESLint + Prettier | Qualité et formatage du code |
| Netlify | Mise en ligne automatique à chaque envoi sur `main` |

## Lancer le projet

Prérequis : Node.js 22.18+ ou 24.12+.

```sh
npm install      # installe les dépendances
npm run dev      # serveur de développement (http://localhost:5173)
npm run build    # compilation de production dans dist/
npm run lint     # vérifie le code
npm run format   # formate le code avec Prettier
```

## Organisation du code

```
src/
├── main.js                  # crée l'application, installe Pinia et le routeur au démarrage
├── App.vue                  # en-tête, zone de la vue (RouterView), pied de page
├── router/index.js          # routes en mode hash, vues importées à la demande
├── stores/bestiary.js       # état, valeurs calculées, actions, sauvegarde
├── views/
│   ├── BestiaryView.vue     # écran 1 : mise en page de la liste et du résumé
│   └── InvocationView.vue   # écran 2 : titre et formulaire
└── components/
    ├── AppHeader.vue        # navigation entre les écrans
    ├── CreaturesList.vue    # parcourt les créatures et les confie aux cartes
    ├── CreatureCard.vue     # affiche une créature, gestes favori et bannir
    ├── FavoritesAside.vue   # résumé des favoris et totaux
    └── InvocationForm.vue   # saisie, validation, ajout au store
```

## Choix techniques

- **Le store comme seule source de vérité.** Les composants lisent et modifient les données via le store Pinia. Une seule donnée descend en prop : la créature, de la liste vers sa carte. Aucun événement ne remonte vers un parent.
- **« Est favori » est porté par chaque créature** (`isFavorite`). Bannir une créature la retire donc automatiquement des favoris, sans synchronisation à maintenir.
- **Les totaux sont des valeurs calculées** (`computed`) dans le store, jamais stockées : ils restent toujours justes. L'attaque moyenne vaut 0 sans favori, ce qui évite le `NaN`.
- **Identifiants uniques** : un compteur `nextId` qui ne fait qu'augmenter, même après un bannissement. Un identifiant n'est donc jamais réutilisé.
- **Mode hash du routeur** : le serveur ne reçoit jamais la partie après le `#`. Recharger la page sur `/#/invoquer` fonctionne sur un hébergement statique.
- **Chargement à la demande des vues** : chaque vue est un fichier séparé, téléchargé à la première visite de sa route. Pinia est installé au démarrage, car la mémoire est partagée par toutes les vues.
- **Persistance faite à la main** dans `localStorage` (clé `bestiaire-v1`), avec un `watch` profond sur `creatures` et `nextId`. Une sauvegarde absente, illisible ou d'une forme inattendue est ignorée : l'application repart des créatures de départ. Le numéro de version de la clé permet d'abandonner proprement les données d'une ancienne version.
