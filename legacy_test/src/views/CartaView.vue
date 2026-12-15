<template>
  <!-- Página de uma carta do "eu de 2030" -->
  <section v-if="carta">
    <RouterLink :to="{ name: 'perfil' }">← Perfil</RouterLink>
    <article class="carta">
      <p class="secundario-texto">{{ formatarData(carta.data) }}</p>
      <h1>{{ carta.titulo }}</h1>
      <p v-if="carta.legado" class="legado">Legado: {{ carta.legado }}</p>

      <!-- Cada parágrafo aparece um pouco depois do anterior, para dar ritmo à leitura -->
      <p v-for="(paragrafo, indice) in carta.paragrafos" :key="indice" class="paragrafo" :style="{ animationDelay: indice * 0.4 + 's' }">
        {{ paragrafo }}
      </p>
    </article>

    <!-- Escolher a atividade proposta na carta conta como envolvimento -->
    <div v-if="atividadeProposta" class="cartao">
      <p>Atividade proposta: <strong>{{ atividadeProposta.titulo }}</strong> (ODS {{ atividadeProposta.odsId }})</p>
      <span v-if="carta.envolvimento || legacy.estaNaLista(atividadeProposta.id)" class="etiqueta">Na tua lista ✓</span>
      <button v-else @click="escolherPasso">Quero fazer isto</button>
    </div>
  </section>
  <p v-else>Esta carta não existe.</p>
</template>

<script>
import { useCatalogoStore } from '../stores/catalogo'
import { useLegacyStore } from '../stores/legacy'
import { useNotificacoesStore } from '../stores/notificacoes'
import { formatarData } from '../utils/datas'

export default {
  data() {
    return {
      catalogo: useCatalogoStore(),
      legacy: useLegacyStore(),
      notificacoes: useNotificacoesStore(),
    }
  },
  computed: {
    // Carta escolhida no endereço (/cartas/:id)
    carta() {
      return this.legacy.cartasRecebidas.find((carta) => carta.id === Number(this.$route.params.id))
    },
    // Atividade proposta no fim da carta
    atividadeProposta() {
      if (!this.carta || this.carta.passoAtividadeId === null) return null
      return this.catalogo.procurarAtividade(this.carta.passoAtividadeId)
    },
  },
  // Abrir a carta conta como leitura
  created() {
    if (this.carta) this.legacy.abrirCarta(this.carta.id)
  },
  methods: {
    formatarData(data) {
      return formatarData(data)
    },
    // Junta a atividade proposta à lista
    escolherPasso() {
      this.legacy.registarEnvolvimentoCarta(this.carta.id)
      this.notificacoes.sucesso('"' + this.atividadeProposta.titulo + '" entrou na tua lista.')
    },
  },
}
</script>

<style scoped>
.carta {
  background: var(--papel);
  border: 2px solid var(--dourado);
  border-radius: 16px;
  padding: 24px;
  margin: 16px 0;
  font-family: 'Fraunces', Georgia, serif;
}

.legado {
  display: inline-block;
  background: var(--ip);
  color: var(--escuro);
  padding: 4px 12px;
  border-radius: 999px;
  font-weight: 700;
  text-transform: capitalize;
}

.paragrafo {
  opacity: 0;
  animation: aparecer 0.6s ease-out forwards;
}

@keyframes aparecer {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
