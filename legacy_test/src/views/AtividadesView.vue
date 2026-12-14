<template>
  <!-- Página Atividades: lista por fazer e atividades concluídas -->
  <section>
    <h1>Atividades</h1>
    <div class="botoes">
      <RouterLink class="botao" :to="{ name: 'sorteio' }">Sortear atividade (3 IP)</RouterLink>
      <RouterLink class="botao secundario" :to="{ name: 'catalogo' }">Nova tarefa (5 IP)</RouterLink>
    </div>

    <!-- Atividades por fazer -->
    <h2>Por fazer ({{ legacy.atividadesPorFazer.length }})</h2>
    <p v-if="legacy.atividadesPorFazer.length === 0" class="secundario-texto">
      A tua lista está vazia. Guarda a sugestão do dia ou experimenta um sorteio.
    </p>
    <div v-for="item in legacy.atividadesPorFazer" :key="item.id" class="cartao item">
      <OdsIcone :odsId="item.odsId" :tamanho="40" />
      <div class="texto">
        <strong>{{ item.titulo }}</strong>
        <br />
        <span class="etiqueta">{{ minutos(item) }} min</span>
        <span class="etiqueta">{{ nomesOrigem[item.origem] }}</span>
      </div>
      <div class="botoes">
        <RouterLink class="botao" :to="{ name: 'registar', params: { id: item.id } }">Registar ação</RouterLink>
        <button class="secundario" @click="remover(item)">Remover</button>
      </div>
    </div>

    <!-- Atividades concluídas, com o estado da prova -->
    <h2>Concluídas ({{ legacy.atividadesConcluidas.length }})</h2>
    <div v-for="item in concluidasRecentes" :key="item.id" class="cartao item">
      <OdsIcone :odsId="item.odsId" :tamanho="40" />
      <div class="texto">
        <strong>{{ item.titulo }}</strong>
        <span v-if="estadoProva(item) === 'validada'" class="etiqueta validada" title="Validada pela comunidade">✔ Validada</span>
        <br />
        <span class="secundario-texto">{{ formatarData(item.dataConclusao) }} · {{ descricaoProva(item) }}</span>
      </div>
    </div>
  </section>
</template>

<script>
import OdsIcone from '../components/OdsIcone.vue'
import { useCatalogoStore } from '../stores/catalogo'
import { useLegacyStore } from '../stores/legacy'
import { useNotificacoesStore } from '../stores/notificacoes'
import { formatarData } from '../utils/datas'
import { NOMES_ORIGEM, NOMES_VISIBILIDADE, NOMES_ESTADOS_PROVA } from '../utils/textos'

export default {
  components: { OdsIcone },
  data() {
    return {
      catalogo: useCatalogoStore(),
      legacy: useLegacyStore(),
      notificacoes: useNotificacoesStore(),
      nomesOrigem: NOMES_ORIGEM,
    }
  },
  computed: {
    // As mais recentes primeiro
    concluidasRecentes() {
      return this.legacy.atividadesConcluidas.slice().reverse()
    },
  },
  methods: {
    formatarData(data) {
      return formatarData(data)
    },
    // Tira a atividade da lista
    remover(item) {
      this.legacy.removerAtividade(item.id)
      this.notificacoes.sucesso('"' + item.titulo + '" saiu da tua lista.')
    },
    // Duração da atividade (vem do catálogo)
    minutos(item) {
      const atividade = this.catalogo.procurarAtividade(item.atividadeId)
      if (!atividade) return '?'
      return atividade.minutos
    },
    // Prova registada para esta atividade
    procurarProva(item) {
      return this.legacy.provas.find((prova) => prova.itemId === item.id)
    },
    estadoProva(item) {
      const prova = this.procurarProva(item)
      if (!prova) return ''
      return prova.estado
    },
    // Texto com a visibilidade, os IP e o estado da prova
    descricaoProva(item) {
      if (item.origem === 'evento') return 'Evento (código do organizador)'
      const prova = this.procurarProva(item)
      if (!prova) return ''
      let texto = NOMES_VISIBILIDADE[prova.visibilidade] + ' · ' + prova.ip + ' IP'
      if (prova.fotografia !== '') texto = texto + ' · com fotografia'
      return texto + ' · ' + NOMES_ESTADOS_PROVA[prova.estado]
    },
  },
}
</script>

<style scoped>
.item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.texto {
  flex: 1;
}

.item .botoes {
  margin-top: 0;
}

.validada {
  margin-left: 6px;
  background: var(--marca-subtil);
  color: var(--marca-hover);
}
</style>
