<template>
  <!-- Página de um evento: informações, mapa, inscrição e presença -->
  <section v-if="evento">
    <RouterLink :to="{ name: 'eventos' }">← Eventos</RouterLink>

    <div class="cabecalho">
      <OdsIcone :odsId="evento.odsId" :tamanho="72" />
      <div>
        <h1>{{ evento.titulo }}</h1>
        <span class="etiqueta">ODS {{ ods.id }} · {{ ods.nome }}</span>
        <span class="etiqueta etiqueta-ip">+{{ evento.ip }} IP</span>
      </div>
    </div>

    <div class="cartao">
      <p><strong>Quando:</strong> {{ formatarData(evento.data) }}, às {{ evento.hora }}</p>
      <p><strong>Onde:</strong> {{ evento.local }}, {{ evento.morada }}</p>
      <p><strong>Quem organiza:</strong> {{ evento.organizador }}</p>
      <p>{{ evento.descricao }}</p>
      <p v-if="evento.data < legacy.hoje" class="secundario-texto">Este evento já aconteceu.</p>
      <div class="botoes">
        <button v-if="!inscrito" @click="inscrever">Inscrever-me</button>
        <template v-else>
          <span class="etiqueta">Estás inscrito ✓</span>
          <button v-if="!legacy.eventosFeitos.includes(evento.id)" class="secundario" @click="cancelar">Cancelar inscrição</button>
        </template>
      </div>
    </div>

    <!-- Mapa com o local do evento -->
    <h2>Local</h2>
    <MapaEventos :eventos="[evento]" />
    <a :href="linkMapa" target="_blank">Abrir no OpenStreetMap</a>

    <!-- Presença confirmada com o código do organizador (escrito à mão no protótipo) -->
    <h2>Presença</h2>
    <p v-if="legacy.eventosFeitos.includes(evento.id)" class="etiqueta">Presença registada ✓</p>
    <form v-else class="cartao" @submit.prevent="registarPresenca">
      <label for="codigo">No evento, pede o código ao organizador:</label>
      <br />
      <input id="codigo" v-model="codigo" type="text" placeholder="Código do evento" />
      <button type="submit">Registar presença</button>
    </form>
  </section>
  <p v-else>Este evento não existe.</p>
</template>

<script>
import OdsIcone from '../components/OdsIcone.vue'
import MapaEventos from '../components/MapaEventos.vue'
import { useCatalogoStore } from '../stores/catalogo'
import { useLegacyStore } from '../stores/legacy'
import { useNotificacoesStore } from '../stores/notificacoes'
import { formatarData } from '../utils/datas'

export default {
  components: { OdsIcone, MapaEventos },
  data() {
    return {
      catalogo: useCatalogoStore(),
      legacy: useLegacyStore(),
      notificacoes: useNotificacoesStore(),
      codigo: '',
    }
  },
  computed: {
    // Evento escolhido no endereço (/eventos/:id)
    evento() {
      return this.catalogo.eventos.find((evento) => evento.id === Number(this.$route.params.id))
    },
    ods() {
      return this.catalogo.procurarODS(this.evento.odsId)
    },
    // Já estou inscrito neste evento?
    inscrito() {
      return this.legacy.eventosInscritos.includes(this.evento.id)
    },
    // Link para ver o local no site do OpenStreetMap
    linkMapa() {
      return 'https://www.openstreetmap.org/?mlat=' + this.evento.lat + '&mlon=' + this.evento.lng + '#map=17/' + this.evento.lat + '/' + this.evento.lng
    },
  },
  methods: {
    formatarData(data) {
      return formatarData(data)
    },
    // Inscrever e cancelar a inscrição
    inscrever() {
      this.legacy.inscreverEvento(this.evento.id)
      this.notificacoes.sucesso('Inscreveste-te em "' + this.evento.titulo + '". Vais encontrá-lo em Eventos.')
    },
    cancelar() {
      this.legacy.cancelarInscricao(this.evento.id)
      this.notificacoes.sucesso('Inscrição cancelada.')
    },
    // O código tem de ser o deste evento
    registarPresenca() {
      if (this.codigo.trim().toUpperCase() !== this.evento.codigo) {
        this.notificacoes.erro('Este código não é deste evento. Confirma com o organizador.')
        return
      }
      try {
        this.legacy.participarEvento(this.codigo)
        this.legacy.inscreverEvento(this.evento.id)
        this.notificacoes.sucesso('Presença registada! O ODS ' + this.evento.odsId + ' acendeu e ganhaste ' + this.evento.ip + ' IP.')
        this.codigo = ''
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
  margin: 16px 0;
}

.cabecalho h1 {
  margin: 0 0 8px;
}

.cartao p {
  margin: 6px 0;
}

form input {
  margin: 8px 8px 0 0;
}
</style>
