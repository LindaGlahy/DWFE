<template>
  <!-- Página Atividades: lista por fazer e atividades concluídas -->
  <section>
    <h1>Atividades</h1>
    <div class="botoes">
      <RouterLink class="botao" :to="{ name: 'sorteio' }">Sortear atividade ({{ custos.sorteio }} IP)</RouterLink>
      <RouterLink class="botao secundario" :to="{ name: 'catalogo' }">Nova tarefa ({{ custos.tarefa }} IP)</RouterLink>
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

    <!-- Atividades concluídas nos últimos dias, com o estado da prova -->
    <h2>Concluídas nos últimos {{ diasVisiveis }} dias ({{ concluidasRecentes.length }})</h2>
    <p class="secundario-texto aviso-historico">
      <span class="sinal" aria-hidden="true">!</span>
      As atividades concluídas ficam aqui durante {{ diasVisiveis }} dias.
      Depois disso continuam guardadas e contam no total do teu perfil.
    </p>
    <!-- Sem concluídas nos últimos dias -->
    <p v-if="concluidasRecentes.length === 0" class="secundario-texto">
      Não concluíste nenhuma atividade nos últimos {{ diasVisiveis }} dias.
    </p>
    <!-- Lista das concluídas -->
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
import { diasEntre, formatarData } from '../utils/datas'
import { CUSTOS, DIAS_CONCLUIDAS_VISIVEIS } from '../utils/regras'
import { NOMES_ORIGEM, NOMES_VISIBILIDADE, NOMES_ESTADOS_PROVA } from '../utils/textos'

export default {
  components: { OdsIcone },
  data() {
    return {
      catalogo: useCatalogoStore(),
      legacy: useLegacyStore(),
      notificacoes: useNotificacoesStore(),
      nomesOrigem: NOMES_ORIGEM,
      custos: CUSTOS,
      diasVisiveis: DIAS_CONCLUIDAS_VISIVEIS,
    }
  },
  computed: {
    // Só as concluídas nos últimos dias, as mais recentes primeiro (as outras continuam guardadas na store)
    concluidasRecentes() {
      const recentes = this.legacy.atividadesConcluidas.filter(
        (item) => diasEntre(item.dataConclusao, this.legacy.hoje) < this.diasVisiveis,
      )
      return recentes.reverse()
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
/* Aviso de que o histórico de concluídas só mostra os últimos dias */
.aviso-historico {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.aviso-historico .sinal {
  flex-shrink: 0;
  width: 1.5em;
  height: 1.5em;
  border-radius: 50%;
  background: var(--ip-subtil);
  color: var(--texto);
  font-weight: 700;
  text-align: center;
  line-height: 1.5em;
}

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
