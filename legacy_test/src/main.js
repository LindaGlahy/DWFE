// Ponto de entrada: cria a app Vue com o Pinia (e a persistência) e o router

import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import App from './App.vue'
import router from './router'
import { prepararContas } from './services/contas'

// Cria a conta de teste, se ainda não existir
prepararContas()

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

const app = createApp(App)

// O Pinia é registado antes do router, porque a guarda de navegação usa a store
app.use(pinia)
app.use(router)

app.mount('#app')
