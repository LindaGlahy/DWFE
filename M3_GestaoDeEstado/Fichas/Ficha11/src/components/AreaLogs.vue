<template>
  <section class="logs">
    <h2>Logs</h2>
    <p v-if="store.logs.length === 0">Sem registos.</p>
    <ul>
      <li v-for="log in store.logs" :key="log.id" :class="log.tipo">
        <span v-if="log.tipo === 'sucesso'">✅</span>
        <span v-else-if="log.tipo === 'aviso'">⚠️</span>
        <span v-else>❌</span>
        [{{ log.hora }}] {{ log.mensagem }}
      </li>
    </ul>
  </section>
</template>

<script>
import { useModelsStore } from '@/stores/models'

export default {
  data() {
    return {
      store: useModelsStore(),
    }
  },
}
</script>

<style>
.logs ul {
  list-style: none;
  padding: 0;
  max-height: 260px;
  overflow-y: auto;
}
.logs li {
  padding: 6px 10px;
  margin-bottom: 4px;
  border-radius: 4px;
}
.logs li.sucesso {
  background: #e8f8ef;
  color: #1e7e46;
}
.logs li.aviso {
  background: #fef5e6;
  color: #a86200;
}
.logs li.erro {
  background: #fdecea;
  color: #b03a2e;
}
</style>
