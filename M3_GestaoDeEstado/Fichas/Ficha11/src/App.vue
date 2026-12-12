<template>
  <h1>Catálogo de modelos de IA</h1>
  <p>Modelos: {{ store.totalModelos }} | Tokens disponíveis: {{ store.totalTokens }}</p>

  <FormularioModelo :modelo="modeloEmEdicao" @terminar="idEmEdicao = null" />

  <h2>Catálogo</h2>
  <p v-if="store.modelos.length === 0">Não existem modelos.</p>
  <div class="grelha">
    <CartaoModelo
      v-for="modelo in store.modelos"
      :key="modelo.id"
      :modelo="modelo"
      @editar="idEmEdicao = $event"
    />
  </div>

  <AreaLogs />
</template>

<script>
import { useModelsStore } from '@/stores/models'
import FormularioModelo from './components/FormularioModelo.vue'
import CartaoModelo from './components/CartaoModelo.vue'
import AreaLogs from './components/AreaLogs.vue'

export default {
  components: { FormularioModelo, CartaoModelo, AreaLogs },
  data() {
    return {
      store: useModelsStore(),
      idEmEdicao: null,
    }
  },
  computed: {
    modeloEmEdicao() {
      return this.store.modelos.find((m) => m.id === this.idEmEdicao) || null
    },
  },
}
</script>

<style>
body {
  font-family: sans-serif;
  margin: 0 20px 20px;
}
.grelha {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}
</style>
