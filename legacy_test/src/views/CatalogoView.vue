<template>
  <!-- Página Nova tarefa: catálogo de atividades (cada tarefa custa 5 IP) -->
  <section>
    <h1>Nova tarefa</h1>
    <p class="secundario-texto">Escolhe uma atividade do catálogo. Cada tarefa custa 5 IP. Tens {{ legacy.saldoIP }} IP.</p>

    <!-- Filtros -->
    <label for="filtro">Filtrar por ODS: </label>
    <select id="filtro" v-model="filtroODS">
      <option value="">Todos</option>
      <option v-for="ods in catalogo.ods" :key="ods.id" :value="ods.id">{{ ods.id }}. {{ ods.nome }}</option>
    </select>
    <label class="so-elegiveis"><input v-model="soElegiveis" type="checkbox" /> Só as que cabem no meu tempo e preferências</label>


    <!-- Lista de atividades -->
    <CartaoAtividade v-for="atividade in atividades" :key="atividade.id" :atividade="atividade">
      <span v-if="legacy.estaNaLista(atividade.id)" class="etiqueta">Na tua lista ✓</span>
      <button v-else :disabled="!legacy.podeGastar('tarefa')" @click="adicionar(atividade)">Adicionar (5 IP)</button>
    </CartaoAtividade>
  </section>
</template>

<script>
import CartaoAtividade from '../components/CartaoAtividade.vue'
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
      filtroODS: '',
      soElegiveis: true,
    }
  },
  computed: {
    // Atividades do catálogo depois dos filtros
    atividades() {
      let lista = this.catalogo.atividades.filter((atividade) => !this.legacy.naoEParaMim.includes(atividade.id))
      if (this.soElegiveis) {
        lista = lista.filter((atividade) => this.legacy.eElegivel(atividade))
      }
      if (this.filtroODS !== '') {
        lista = lista.filter((atividade) => atividade.odsId === this.filtroODS)
      }
      return lista
    },
  },
  methods: {
    // Junta a atividade à lista e gasta 5 IP
    adicionar(atividade) {
      try {
        this.legacy.comprarTarefa(atividade.id)
        this.notificacoes.sucesso('"' + atividade.titulo + '" entrou na tua lista. Gastaste 5 IP.')
      } catch (erro) {
        this.notificacoes.erro(erro.message)
      }
    },
  },
}
</script>

<style scoped>
.so-elegiveis {
  display: block;
  margin: 8px 0 16px;
}
</style>
