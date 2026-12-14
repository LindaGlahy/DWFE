<template>
  <!-- Página de um ODS: estado e todas as atividades dele -->
  <section v-if="ods">
    <RouterLink :to="{ name: 'perfil' }">← Perfil</RouterLink>
    <div class="cabecalho">
      <OdsIcone :odsId="ods.id" :estado="estado" :tamanho="120" />
      <div>
        <h1>ODS {{ ods.id }} · {{ ods.nome }}</h1>
        <p>Pilar: {{ nomesPilares[pilar] }}</p>
        <p><strong>{{ nomesEstados[estado] }}</strong></p>
        <p class="secundario-texto">
          {{ legacy.atividadesPorODS[ods.id] }} atividade(s) concluída(s)
          <span v-if="ultima">· última a {{ formatarData(ultima) }} (há {{ dias }} dias)</span>
        </p>
      </div>
    </div>

    <p v-if="estado === 'a_esmorecer'" class="cartao">«{{ ods.pedido }}» Uma atividade chega para voltar a brilhar.</p>
    <p v-if="estado === 'apagado'" class="cartao">Este objetivo apagou-se, mas pode voltar a acender com um anel dourado.</p>
    <p v-if="estado === 'reacendido'" class="cartao">Recuperaste este objetivo depois de se ter apagado.</p>

    <!-- Atividades do ODS (cada uma custa 5 IP) -->
    <h2>Atividades deste ODS</h2>
    <CartaoAtividade v-for="atividade in atividades" :key="atividade.id" :atividade="atividade">
      <span v-if="legacy.estaNaLista(atividade.id)" class="etiqueta">Na tua lista ✓</span>
      <button v-else :disabled="!legacy.podeGastar('tarefa')" @click="adicionar(atividade)">Adicionar (5 IP)</button>
    </CartaoAtividade>
  </section>
  <p v-else>Este ODS não existe.</p>
</template>

<script>
import OdsIcone from '../components/OdsIcone.vue'
import CartaoAtividade from '../components/CartaoAtividade.vue'
import { useCatalogoStore } from '../stores/catalogo'
import { useLegacyStore } from '../stores/legacy'
import { pilarDoODS } from '../utils/regras'
import { useNotificacoesStore } from '../stores/notificacoes'
import { formatarData, diasEntre } from '../utils/datas'
import { NOMES_PILARES, NOMES_ESTADOS_ODS } from '../utils/textos'

export default {
  components: { OdsIcone, CartaoAtividade },
  data() {
    return {
      catalogo: useCatalogoStore(),
      legacy: useLegacyStore(),
      notificacoes: useNotificacoesStore(),
      nomesPilares: NOMES_PILARES,
      nomesEstados: NOMES_ESTADOS_ODS,
    }
  },
  computed: {
    // ODS escolhido no endereço (/ods/:id)
    ods() {
      return this.catalogo.procurarODS(this.$route.params.id)
    },
    // Estado do ODS, pilar e última atividade
    estado() {
      return this.legacy.estadoODS[this.ods.id]
    },
    pilar() {
      return pilarDoODS(this.ods.id)
    },
    ultima() {
      return this.legacy.ultimaAtividadeODS[this.ods.id]
    },
    dias() {
      return diasEntre(this.ultima, this.legacy.hoje)
    },
    // Atividades deste ODS que não foram marcadas como "Não é para mim"
    atividades() {
      return this.catalogo.atividadesDoODS(this.ods.id).filter((atividade) => !this.legacy.naoEParaMim.includes(atividade.id))
    },
  },
  methods: {
    formatarData(data) {
      return formatarData(data)
    },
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
.cabecalho {
  display: flex;
  gap: 16px;
  align-items: center;
  flex-wrap: wrap;
  margin: 16px 0;
}

.cabecalho h1 {
  margin: 0 0 8px;
}

.cabecalho p {
  margin: 4px 0;
}
</style>
