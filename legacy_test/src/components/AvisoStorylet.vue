<template>
  <!-- Mostra um aviso de cada vez (depois de escolhido o card) -->
  <div v-if="legacy.avisos.length > 0 && legacy.cardsEscolha === null" class="fundo-modal">
    <div class="modal aviso">
      <h2>{{ legacy.avisos[0].titulo }}</h2>
      <p>{{ legacy.avisos[0].texto }}</p>
      <div class="botoes">
        <button @click="legacy.fecharAviso(legacy.avisos[0].id)">Fechar</button>
        <button v-if="legacy.avisos.length > 1" class="secundario" @click="legacy.fecharTodosAvisos()">
          Fechar todos ({{ legacy.avisos.length }})
        </button>
      </div>
    </div>
  </div>
</template>

<script>
// Avisos (storylets de narração): novo título, ODS apagado ou reacendido, limite de brilho, validações
import { useLegacyStore } from '../stores/legacy'

export default {
  data() {
    return {
      legacy: useLegacyStore(),
    }
  },
}
</script>

<style scoped>
.aviso {
  max-width: 420px;
  text-align: center;
}

.aviso .botoes {
  justify-content: center;
}
</style>
