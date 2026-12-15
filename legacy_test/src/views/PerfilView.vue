<template>
  <!-- Página Perfil: título, estados dos ODS, cartas, legados e preferências -->
  <section>
    <h1>{{ legacy.nome }}</h1>
    <p class="titulo">{{ legacy.tituloAtual }}</p>
    <p>
      <span class="etiqueta etiqueta-ip">{{ legacy.saldoIP }} IP</span>
      <span class="etiqueta">A brilhar: {{ legacy.odsABrilhar }} de {{ maxBrilhar }}</span>
      <span class="etiqueta">{{ legacy.atividadesConcluidas.length }} atividades concluídas</span>
    </p>

    <!-- Estados dos 17 ODS -->
    <h2>Os teus ODS</h2>
    <div class="grelha">
      <RouterLink v-for="ods in catalogo.ods" :key="ods.id" :to="{ name: 'perfilOds', params: { id: ods.id } }" class="ods">
        <OdsIcone :odsId="ods.id" :estado="legacy.estadoODS[ods.id]" :tamanho="72" />
        <span>{{ nomesEstados[legacy.estadoODS[ods.id]] }}</span>
      </RouterLink>
    </div>

    <template v-if="legacy.pedidosAjuda.length > 0">
      <h2>Pedem a tua ajuda</h2>
      <PedidoAjuda v-for="pedido in legacy.pedidosAjuda" :key="pedido.odsId" :pedido="pedido" />
    </template>

    <!-- Cartas do "eu de 2030" -->
    <h2>Cartas do "eu de 2030"</h2>
    <ul>
      <li v-for="carta in cartas" :key="carta.id">
        <RouterLink :to="{ name: 'carta', params: { id: carta.id } }">{{ carta.titulo }}</RouterLink>
        <span v-if="!carta.lida" class="etiqueta etiqueta-ip">Nova</span>
      </li>
    </ul>

    <!-- Legados das temporadas -->
    <template v-if="legacy.legados.length > 0">
      <h2>Legados</h2>
      <ul>
        <li v-for="temporada in legacy.legados" :key="temporada.ano">
          {{ temporada.ano }}: {{ temporada.legado === null ? 'por revelar' : temporada.legado }}
        </li>
      </ul>
    </template>

    <!-- Preferências do onboarding -->
    <h2>As tuas preferências</h2>
    <p class="secundario-texto">
      Tempo: {{ legacy.tempoDisponivel === '' ? 'não indicado' : nomesTempo[legacy.tempoDisponivel] }}<br />
      Áreas: {{ textoAreas }}<br />
      Tipo de atividades: {{ textoPreferencias }}<br />
      Atividades marcadas como "Não é para mim": {{ legacy.naoEParaMim.length }}<br />
      No Legacy desde {{ formatarData(legacy.inicioHistorico) }}
    </p>

    <button class="secundario" @click="recomecar">Recomeçar do zero</button>

    <!-- Aparência: modo claro, escuro ou automático -->
    <h2>Aparência</h2>
    <EscolhaTema />

    <!-- Conta da sessão -->
    <h2>A tua conta</h2>
    <p v-if="conta !== null" class="secundario-texto">Email: {{ conta.email }}</p>
    <button class="secundario" @click="sair">Terminar sessão</button>

    <!-- Painel lateral do ODS escolhido (rota filha /perfil/ods/:id) -->
    <RouterView />
  </section>
</template>

<script>
import EscolhaTema from '../components/EscolhaTema.vue'
import OdsIcone from '../components/OdsIcone.vue'
import PedidoAjuda from '../components/PedidoAjuda.vue'
import { useCatalogoStore } from '../stores/catalogo'
import { useLegacyStore } from '../stores/legacy'
import { MAX_BRILHAR } from '../utils/regras'
import { formatarData } from '../utils/datas'
import { obterContaSessao, terminarSessao } from '../services/contas'
import { NOMES_PILARES, NOMES_ESTADOS_ODS, NOMES_TEMPO, NOMES_PREFERENCIAS } from '../utils/textos'

export default {
  components: { EscolhaTema, OdsIcone, PedidoAjuda },
  data() {
    return {
      catalogo: useCatalogoStore(),
      legacy: useLegacyStore(),
      maxBrilhar: MAX_BRILHAR,
      nomesEstados: NOMES_ESTADOS_ODS,
      nomesTempo: NOMES_TEMPO,
      conta: obterContaSessao(), // o perfil só abre com a sessão iniciada
    }
  },
  computed: {
    // As mais recentes primeiro
    cartas() {
      return this.legacy.cartasRecebidas.slice().reverse()
    },
    // Textos das preferências do onboarding
    textoAreas() {
      if (this.legacy.areasInteresse.length === 0) return 'todas'
      return this.legacy.areasInteresse.map((area) => NOMES_PILARES[area]).join(', ')
    },
    textoPreferencias() {
      if (this.legacy.preferencias.length === 0) return 'sem preferências'
      return this.legacy.preferencias.map((preferencia) => NOMES_PREFERENCIAS[preferencia]).join(', ')
    },
  },
  methods: {
    formatarData(data) {
      return formatarData(data)
    },
    // Termina a sessão e volta à página Entrar
    sair() {
      terminarSessao()
      this.$router.push({ name: 'entrar' })
    },
    // Apaga o jogo desta conta e volta ao onboarding
    recomecar() {
      if (confirm('Queres mesmo apagar o teu jogo e recomeçar?')) {
        this.legacy.recomecar()
        this.$router.push({ name: 'onboarding' })
      }
    },
  },
}
</script>

<style scoped>
.titulo {
  font-family: 'Fraunces', Georgia, serif;
  font-size: 1.2rem;
  color: var(--marca-texto);
  margin-top: -8px;
}

.grelha {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(90px, 1fr));
  gap: 12px;
}

.ods {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  font-size: 0.8rem;
  color: var(--texto);
  text-decoration: none;
}
</style>
