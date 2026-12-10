import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  // Mode « hash » (#/...) : le serveur ne reçoit jamais la partie après le #,
  // donc un rechargement fonctionne sur un hébergement statique comme Netlify.
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'bestiary',
      // Import dynamique = chargement paresseux : Vite crée un fichier séparé
      // pour cette vue, téléchargé seulement quand on visite la route.
      component: () => import('@/views/BestiaryView.vue'),
    },
    {
      path: '/invoquer',
      name: 'invocation',
      component: () => import('@/views/InvocationView.vue'),
    },
    {
      // Route « attrape-tout » : toute adresse qui ne correspond à aucune
      // route ci-dessus affiche la page introuvable (doit rester en dernier).
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
    },
  ],
})

export default router
