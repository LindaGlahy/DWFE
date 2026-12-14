<template>
  <div class="cartao pedido">
    <OdsIcone :odsId="pedido.odsId" estado="a_esmorecer" :tamanho="48" />
    <div>
      <p class="voz">«{{ ods.pedido }}»</p>
      <p class="secundario-texto">ODS {{ ods.id }}, {{ ods.nome }}, sugere: {{ atividade.titulo }} ({{ atividade.minutos }} min)</p>
      <div class="botoes">
        <button @click="aceitar">Aceitar</button>
        <button class="secundario" @click="ignorar">Ignorar</button>
      </div>
    </div>
  </div>
</template>

<script>
// Pedido de ajuda (ST04): um ODS a esmorecer pede ajuda, na sua própria voz
import OdsIcone from './OdsIcone.vue'
import { useCatalogoStore } from '../stores/catalogo'
import { useLegacyStore } from '../stores/legacy'
import { useNotificacoesStore } from '../stores/notificacoes'

export default {
  components: { OdsIcone },
  props: {
    pedido: { type: Object, required: true },
  },
  data() {
    return {
      catalogo: useCatalogoStore(),
      legacy: useLegacyStore(),
      notificacoes: useNotificacoesStore(),
    }
  },
  computed: {
    // ODS que pede ajuda e atividade que sugere
    ods() {
      return this.catalogo.procurarODS(this.pedido.odsId)
    },
    atividade() {
      return this.catalogo.procurarAtividade(this.pedido.atividadeId)
    },
  },
  methods: {
    // Aceitar: a atividade entra na lista
    aceitar() {
      this.notificacoes.sucesso('"' + this.atividade.titulo + '" entrou na tua lista. O ODS ' + this.ods.id + ' agradece.')
      this.legacy.aceitarPedido(this.pedido.odsId)
    },
    // Ignorar: o pedido desaparece
    ignorar() {
      this.notificacoes.sucesso('Pedido ignorado. Podes voltar a este ODS quando quiseres.')
      this.legacy.ignorarPedido(this.pedido.odsId)
    },
  },
}
</script>

<style scoped>
.pedido {
  display: flex;
  gap: 12px;
}

.voz {
  margin: 0;
  font-style: italic;
}
</style>
