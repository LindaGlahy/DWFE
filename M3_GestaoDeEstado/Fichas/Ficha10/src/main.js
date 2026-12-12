import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import App from './App.vue'
import router from './router'

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

/*
  Observação do estado durante os testes (removido no final; a persistência é feita pelo plugin):

  import { watch } from 'vue'

  watch(
    pinia.state,
    (state) => {
      console.log('Estado alterado:', JSON.parse(JSON.stringify(state)))
    },
    { deep: true },
  )
*/

const app = createApp(App)

// O Pinia é registado antes do router, porque as guardas de navegação usam a store users
app.use(pinia)
app.use(router)

app.mount('#app')
