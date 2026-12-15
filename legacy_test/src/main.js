// Ponto de entrada: cria a app Vue com o Pinia (e a persistência) e o router

import './assets/main.css'

import { createApp, watch } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import App from './App.vue'
import router from './router'
import { guardarJogo, prepararContas } from './services/contas'

// Cria a conta de teste, se ainda não existir
prepararContas()

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

// Cada conta tem o seu jogo: sempre que o jogo muda, guarda uma cópia na chave da conta
// (watch sobre pinia.state com deep, como na Ficha 10; o jogo ativo continua guardado pelo plugin)
watch(
  pinia.state,
  (estado) => {
    if (estado.legacy) guardarJogo(estado.legacy)
  },
  { deep: true },
)

const app = createApp(App)

// O Pinia é registado antes do router, porque a guarda de navegação usa a store
app.use(pinia)
app.use(router)

app.mount('#app')
