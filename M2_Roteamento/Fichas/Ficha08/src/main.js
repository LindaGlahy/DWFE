import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { inicializarDados } from './services/storage.js'

// Prepara os dados iniciais (séries e conta admin) apenas se ainda não existirem
inicializarDados()

const app = createApp(App)

app.use(router)

app.mount('#app')
