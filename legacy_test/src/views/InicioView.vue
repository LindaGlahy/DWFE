<template>
  <!-- Página Início: sugestão do dia, pedidos de ajuda, eventos próximos e mapa -->
  <section>
    <h1>Olá, {{ legacy.nome }}</h1>
    <p class="secundario-texto">{{ legacy.tituloAtual }}</p>

    <!-- Carta por ler -->
    <RouterLink v-if="ultimaCartaPorLer" class="cartao aviso-carta" :to="{ name: 'carta', params: { id: ultimaCartaPorLer.id } }">
      ✉️ Tens uma carta do teu "eu de 2030" por abrir: <strong>{{ ultimaCartaPorLer.titulo }}</strong>
    </RouterLink>

    <!-- ST03: sugestão do dia -->
    <h2>Sugestão do dia</h2>
    <p v-if="sugestao === null" class="secundario-texto">Não há sugestões que caibam nas tuas preferências. Experimenta o catálogo.</p>
    <CartaoAtividade v-else :atividade="sugestao">
      <button v-if="!legacy.estaNaLista(sugestao.id)" @click="guardarSugestao">Guardar na lista</button>
      <span v-else class="etiqueta">Na tua lista ✓</span>
      <button class="secundario" :disabled="!legacy.podeGastar('troca')" @click="trocar">Trocar (3 IP)</button>
      <button class="secundario" @click="naoEParaMim">Não é para mim</button>
    </CartaoAtividade>
    <p class="secundario-texto">Trocas hoje: {{ legacy.usosHoje.trocas }} de {{ limites.trocas }}</p>

    <!-- ST04: ODS que pedem ajuda -->
    <template v-if="legacy.pedidosAjuda.length > 0">
      <h2>Pedem a tua ajuda</h2>
      <PedidoAjuda v-for="pedido in legacy.pedidosAjuda" :key="pedido.odsId" :pedido="pedido" />
    </template>

    <!-- ST09: eventos próximos -->
    <h2>Eventos próximos</h2>
    <p v-if="eventos.length === 0" class="secundario-texto">Não há eventos marcados nas tuas áreas.</p>
    <!-- Cada evento abre a sua página, com o mapa do local -->
    <RouterLink v-for="evento in eventos" :key="evento.id" :to="{ name: 'evento', params: { id: evento.id } }" class="cartao evento">
      <OdsIcone :odsId="evento.odsId" :tamanho="48" />
      <div>
        <h3>{{ evento.titulo }}</h3>
        <p class="secundario-texto">{{ formatarData(evento.data) }} · {{ evento.local }} · {{ evento.organizador }}</p>
        <span class="etiqueta etiqueta-ip">+{{ evento.ip }} IP</span>
        <span v-if="legacy.eventosFeitos.includes(evento.id)" class="etiqueta">Presença registada ✓</span>
      </div>
      <span class="ver">Ver →</span>
    </RouterLink>

    <!-- Mapa com os eventos próximos: clicar num pin abre o evento -->
    <MapaEventos v-if="eventos.length > 0" :eventos="eventos" @escolher="abrirEvento" />
  </section>
</template>

<script>
import CartaoAtividade from '../components/CartaoAtividade.vue'
import PedidoAjuda from '../components/PedidoAjuda.vue'
import OdsIcone from '../components/OdsIcone.vue'
import MapaEventos from '../components/MapaEventos.vue'
import { useCatalogoStore } from '../stores/catalogo'
import { useLegacyStore } from '../stores/legacy'
import { LIMITES, pilarDoODS } from '../utils/regras'
import { useNotificacoesStore } from '../stores/notificacoes'
import { formatarData } from '../utils/datas'

export default {
  components: { CartaoAtividade, PedidoAjuda, OdsIcone, MapaEventos },
  data() {
    return {
      catalogo: useCatalogoStore(),
      legacy: useLegacyStore(),
      notificacoes: useNotificacoesStore(),
      limites: LIMITES,
    }
  },
  computed: {
    // Atividade sugerida hoje
    sugestao() {
      if (this.legacy.sugestaoDiaria === null) return null
      return this.catalogo.procurarAtividade(this.legacy.sugestaoDiaria)
    },
    // Última carta ainda por abrir
    ultimaCartaPorLer() {
      const porLer = this.legacy.cartasRecebidas.filter((carta) => !carta.lida)
      if (porLer.length === 0) return null
      return porLer[porLer.length - 1]
    },
    // Eventos a partir de hoje, nas áreas de interesse (ou todos, se não houver áreas)
    eventos() {
      return this.catalogo.eventos.filter((evento) => {
        if (evento.data < this.legacy.hoje) return false
        if (this.legacy.areasInteresse.length === 0) return true
        return this.legacy.areasInteresse.includes(pilarDoODS(evento.odsId))
      })
    },
  },
  methods: {
    formatarData(data) {
      return formatarData(data)
    },
    // Ações da sugestão do dia
    guardarSugestao() {
      this.legacy.aceitarSugestao()
      this.notificacoes.sucesso('Guardada na tua lista de atividades.')
    },
    trocar() {
      try {
        this.legacy.trocarSugestao()
        this.notificacoes.sucesso('Nova sugestão! Gastaste 3 IP.')
      } catch (erro) {
        this.notificacoes.erro(erro.message)
      }
    },
    // Clicar num pin do mapa abre o evento
    abrirEvento(id) {
      this.$router.push({ name: 'evento', params: { id: id } })
    },
    naoEParaMim() {
      this.legacy.marcarNaoEParaMim(this.sugestao.id)
      this.notificacoes.sucesso('Não voltamos a sugerir essa atividade. Aqui tens outra.')
    },
  },
}
</script>

<style scoped>
.aviso-carta {
  display: block;
  background: var(--ip-subtil);
  color: var(--texto);
  text-decoration: none;
}

.evento {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--texto);
  text-decoration: none;
}

.evento:hover {
  border-color: var(--marca);
}

.evento h3 {
  margin: 0;
}

.ver {
  margin-left: auto;
  color: var(--marca-texto);
  font-weight: 600;
}
</style>
