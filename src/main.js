import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

const app = createApp(App)

// Pinia est installé au démarrage (et non dans une vue chargée à la demande)
// pour que tous les écrans partagent la même mémoire.
app.use(createPinia())
app.use(router)

app.mount('#app')
