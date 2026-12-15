<template>
  <!-- Página Eventos: código de presença, eventos inscritos e outros eventos -->
  <section>
    <h1>Eventos</h1>

    <!-- ST09: presença confirmada com o código do organizador (escrito à mão no protótipo) -->
    <form class="cartao" @submit.prevent="registarPresenca">
      <label for="codigo"><strong>Código de evento</strong></label>
      <p class="secundario-texto">No evento, pede o código ao organizador e escreve-o aqui.</p>
      <input id="codigo" ref="campoCodigo" v-model="codigo" type="text" placeholder="Ex.: MAR2026" />
      <button type="submit">Registar presença</button>
    </form>

    <!-- Eventos em que estou inscrito -->
    <h2>Os teus eventos</h2>
    <p v-if="inscritos.length === 0" class="secundario-texto">
      Ainda não te inscreveste em nenhum evento. Escolhe um dos eventos abaixo.
    </p>
    <RouterLink
      v-for="evento in inscritos"
      :key="evento.id"
      :to="{ name: 'evento', params: { id: evento.id } }"
      class="cartao evento"
    >
      <OdsIcone :odsId="evento.odsId" :tamanho="48" />
      <div>
        <h3>{{ evento.titulo }}</h3>
        <p class="secundario-texto">{{ formatarData(evento.data) }}, às {{ evento.hora }} · {{ evento.local }} · {{ evento.organizador }}</p>
        <span v-if="legacy.eventosFeitos.includes(evento.id)" class="etiqueta presenca">Presença registada ✓</span>
        <span v-else-if="evento.data < legacy.hoje" class="etiqueta">Já aconteceu</span>
        <span v-else class="etiqueta">Inscrito</span>
        <span class="etiqueta etiqueta-ip">+{{ evento.ip }} IP</span>
      </div>
      <span class="ver">Ver →</span>
    </RouterLink>

    <!-- Eventos em que ainda não estou inscrito -->
    <h2>Outros eventos</h2>
    <p v-if="outros.length === 0" class="secundario-texto">Não há outros eventos marcados.</p>
    <div v-for="evento in outros" :key="evento.id" class="cartao evento">
      <OdsIcone :odsId="evento.odsId" :tamanho="48" />
      <div>
        <h3>
          <RouterLink :to="{ name: 'evento', params: { id: evento.id } }">{{ evento.titulo }}</RouterLink>
        </h3>
        <p class="secundario-texto">{{ formatarData(evento.data) }}, às {{ evento.hora }} · {{ evento.local }} · {{ evento.organizador }}</p>
        <span class="etiqueta etiqueta-ip">+{{ evento.ip }} IP</span>
      </div>
      <button class="inscrever" @click="inscrever(evento)">Inscrever-me</button>
    </div>
  </section>
</template>

<script>
import OdsIcone from '../components/OdsIcone.vue'
import { useCatalogoStore } from '../stores/catalogo'
import { useLegacyStore } from '../stores/legacy'
import { useNotificacoesStore } from '../stores/notificacoes'
import { formatarData } from '../utils/datas'

export default {
  components: { OdsIcone },
  data() {
    return {
      catalogo: useCatalogoStore(),
      legacy: useLegacyStore(),
      notificacoes: useNotificacoesStore(),
      codigo: '',
    }
  },
  computed: {
    // Eventos em que estou inscrito
    inscritos() {
      return this.catalogo.eventos.filter((evento) => this.legacy.eventosInscritos.includes(evento.id))
    },
    // Eventos ainda por acontecer em que não estou inscrito
    outros() {
      return this.catalogo.eventos.filter(
        (evento) => !this.legacy.eventosInscritos.includes(evento.id) && evento.data >= this.legacy.hoje,
      )
    },
  },
  mounted() {
    this.$refs.campoCodigo.focus()
  },
  methods: {
    formatarData(data) {
      return formatarData(data)
    },
    // Inscrição num evento da lista
    inscrever(evento) {
      this.legacy.inscreverEvento(evento.id)
      this.notificacoes.sucesso('Inscreveste-te em "' + evento.titulo + '".')
    },
    // Regista a presença com o código escrito
    registarPresenca() {
      try {
        const evento = this.legacy.participarEvento(this.codigo)
        // Quem regista a presença fica também inscrito
        this.legacy.inscreverEvento(evento.id)
        this.notificacoes.sucesso('Presença registada em "' + evento.titulo + '". O ODS ' + evento.odsId + ' acendeu e ganhaste ' + evento.ip + ' IP.')
        this.codigo = ''
      } catch (erro) {
        this.notificacoes.erro(erro.message)
      }
    },
  },
}
</script>

<style scoped>
form input {
  margin: 0 8px 0 0;
}

form p {
  margin: 4px 0 8px;
}

.evento {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--texto);
  text-decoration: none;
}

a.evento:hover {
  border-color: var(--marca);
}

.evento h3 {
  margin: 0;
}

.ver,
.inscrever {
  margin-left: auto;
}

.ver {
  color: var(--marca-texto);
  font-weight: 600;
}

.presenca {
  background: var(--marca-subtil);
  color: var(--marca-hover);
}
</style>
