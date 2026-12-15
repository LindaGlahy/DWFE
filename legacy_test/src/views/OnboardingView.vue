<template>
  <!-- Página Onboarding: 5 passos antes de começar -->
  <section class="onboarding">
    <p class="secundario-texto">Passo {{ passo }} de 5</p>

    <!-- Passo 1: nome e modo de cores (o claro até a pessoa escolher) -->
    <div v-if="passo === 1">
      <h1>Bem-vindo ao Legacy</h1>
      <p>Transforma os 17 Objetivos de Desenvolvimento Sustentável em ações do teu dia a dia. O que fizeres hoje decide o mundo que o teu "eu de 2030" te vai descrever.</p>
      <label for="nome">Como te chamas?</label>
      <br />
      <input id="nome" ref="campoNome" v-model.trim="nome" type="text" placeholder="O teu nome" @keyup.enter="seguinte" />
      <EscolhaTema class="tema" />
    </div>

    <!-- Passo 2: tempo disponível -->
    <div v-if="passo === 2">
      <h1>Quanto tempo tens por semana?</h1>
      <p class="secundario-texto">Opcional. Serve só para ajustar as sugestões.</p>
      <label class="opcao"><input v-model="tempo" type="radio" value="ate1h" /> Até 1 hora</label>
      <label class="opcao"><input v-model="tempo" type="radio" value="1a3h" /> De 1 a 3 horas</label>
      <label class="opcao"><input v-model="tempo" type="radio" value="mais3h" /> Mais de 3 horas</label>
      <label class="opcao"><input v-model="tempo" type="radio" value="" /> Prefiro não responder</label>
    </div>

    <!-- Passo 3: áreas de interesse (os cinco pilares da Agenda 2030) -->
    <div v-if="passo === 3">
      <h1>O que te interessa mais?</h1>
      <p class="secundario-texto">Opcional. Podes escolher várias áreas.</p>
      <label v-for="(nomePilar, pilar) in nomesPilares" :key="pilar" class="opcao pilar">
        <input v-model="areas" type="checkbox" :value="pilar" />
        <strong>{{ nomePilar }}</strong>
        <span class="icones">
          <OdsIcone v-for="odsId in pilares[pilar]" :key="odsId" :odsId="odsId" :tamanho="28" />
        </span>
      </label>
    </div>

    <!-- Passo 4: preferências -->
    <div v-if="passo === 4">
      <h1>Que tipo de atividades preferes?</h1>
      <p class="secundario-texto">Opcional. Não precisas de explicar porquê.</p>
      <label v-for="(texto, chave) in nomesPreferencias" :key="chave" class="opcao">
        <input v-model="preferencias" type="checkbox" :value="chave" /> {{ texto }}
      </label>
    </div>

    <!-- Passo 5: atividades iniciais -->
    <div v-if="passo === 5">
      <h1>Escolhe {{ iniciais }} atividades para começar</h1>
      <p v-if="sugestoesCompletadas" class="secundario-texto">Com as tuas respostas há poucas atividades, por isso juntámos outras para poderes escolher.</p>
      <p class="secundario-texto">Escolhidas: {{ escolhidas.length }} de {{ iniciais }}</p>
      <label v-for="atividade in sugestoes" :key="atividade.id" class="opcao atividade">
        <input
          v-model="escolhidas"
          type="checkbox"
          :value="atividade.id"
          :disabled="escolhidas.length >= iniciais && !escolhidas.includes(atividade.id)"
        />
        <OdsIcone :odsId="atividade.odsId" :tamanho="32" />
        <span>{{ atividade.titulo }} <span class="secundario-texto">({{ atividade.minutos }} min)</span></span>
      </label>
    </div>


    <div class="botoes">
      <button v-if="passo > 1" class="secundario" @click="passo--">Voltar</button>
      <button v-if="passo < 5" @click="seguinte">Seguinte</button>
      <button v-else :disabled="escolhidas.length !== iniciais" @click="terminar">Começar o meu legado</button>
    </div>
  </section>
</template>

<script>
import EscolhaTema from '../components/EscolhaTema.vue'
import OdsIcone from '../components/OdsIcone.vue'
import { useCatalogoStore } from '../stores/catalogo'
import { useLegacyStore } from '../stores/legacy'
import { PILARES, ATIVIDADES_INICIAIS, pilarDoODS } from '../utils/regras'
import { useNotificacoesStore } from '../stores/notificacoes'
import { NOMES_PILARES, NOMES_PREFERENCIAS } from '../utils/textos'

export default {
  components: { EscolhaTema, OdsIcone },
  data() {
    return {
      catalogo: useCatalogoStore(),
      legacy: useLegacyStore(),
      notificacoes: useNotificacoesStore(),
      passo: 1,
      nome: '',
      tempo: '',
      areas: [],
      preferencias: [],
      escolhidas: [],
      pilares: PILARES,
      nomesPilares: NOMES_PILARES,
      nomesPreferencias: NOMES_PREFERENCIAS,
      iniciais: ATIVIDADES_INICIAIS,
    }
  },
  computed: {
    // Atividades das áreas escolhidas que cabem no tempo e nas preferências (completadas pela store se forem poucas)
    sugestoes() {
      return this.legacy.sugestoesIniciais(this.areas)
    },
    // Há sugestões fora das áreas ou das preferências? (para explicar porquê)
    sugestoesCompletadas() {
      return this.sugestoes.some((atividade) => {
        if (!this.legacy.eElegivel(atividade)) return true
        return this.areas.length > 0 && !this.areas.includes(pilarDoODS(atividade.odsId))
      })
    },
  },
  watch: {
    // O tempo e as preferências ficam logo na store para filtrar as sugestões
    tempo(valor) {
      this.legacy.definirTempoDisponivel(valor)
    },
    preferencias(valor) {
      this.legacy.definirPreferencias(valor)
    },
  },
  // O cursor começa no campo do nome
  mounted() {
    // As respostas começam vazias, também na store (que pode ter respostas antigas guardadas)
    this.legacy.definirTempoDisponivel(this.tempo)
    this.legacy.definirPreferencias(this.preferencias)
    this.$refs.campoNome.focus()
  },
  methods: {
    // Passa ao passo seguinte (o nome é obrigatório)
    seguinte() {
      if (this.passo === 1 && this.nome === '') {
        this.notificacoes.erro('Escreve o teu nome para continuar.')
        return
      }
      this.passo++
      if (this.passo === 5) {
        this.escolhidas = []
      }
    },
    // Guarda as respostas e vai para o Início
    terminar() {
      this.legacy.concluirOnboarding({
        nome: this.nome,
        tempo: this.tempo,
        areas: this.areas,
        preferencias: this.preferencias,
        atividades: this.escolhidas,
      })
      this.$router.push({ name: 'inicio' })
    },
  },
}
</script>

<style scoped>
.onboarding {
  max-width: 520px;
  margin: 24px auto;
}

.pilar,
.atividade {
  display: flex;
  align-items: center;
  gap: 8px;
}

.tema {
  margin-top: 16px;
}

.icones {
  display: flex;
  gap: 4px;
  margin-left: auto;
}
</style>
