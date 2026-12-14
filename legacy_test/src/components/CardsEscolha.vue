<template>
  <div v-if="legacy.cardsEscolha !== null" class="fundo-modal">
    <div class="modal">
      <h2>E agora?</h2>
      <p class="secundario-texto">Escolhe a próxima atividade para a tua lista.</p>
      <div class="cards">
        <CartaoAtividade :atividade="catalogo.procurarAtividade(legacy.cardsEscolha.continuar)">
          <button @click="escolher('continuar')">Guardar na lista</button>
        </CartaoAtividade>
        <CartaoAtividade :atividade="catalogo.procurarAtividade(legacy.cardsEscolha.explorar)">
          <button @click="escolher('explorar')">Guardar na lista</button>
        </CartaoAtividade>
      </div>
    </div>
  </div>
</template>

<script>
// Dois cards (ST02): aparecem depois de cada atividade concluída, sem rótulos
import CartaoAtividade from './CartaoAtividade.vue'
import { useCatalogoStore } from '../stores/catalogo'
import { useLegacyStore } from '../stores/legacy'
import { useNotificacoesStore } from '../stores/notificacoes'

export default {
  components: { CartaoAtividade },
  data() {
    return {
      catalogo: useCatalogoStore(),
      legacy: useLegacyStore(),
      notificacoes: useNotificacoesStore(),
    }
  },
  methods: {
    // Guarda a escolha ('continuar' ou 'explorar')
    escolher(tipo) {
      const atividade = this.catalogo.procurarAtividade(this.legacy.cardsEscolha[tipo])
      this.legacy.escolherCard(tipo)
      this.notificacoes.sucesso('"' + atividade.titulo + '" entrou na tua lista (ODS ' + atividade.odsId + ').')
    },
  },
}
</script>

<style scoped>
.cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

@media (max-width: 560px) {
  .cards {
    grid-template-columns: 1fr;
  }
}
</style>
