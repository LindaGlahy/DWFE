<template>
  <div class="app" :class="classeTema">
    <!-- Erro ao carregar os dados -->
    <p v-if="erro" class="erro">{{ erro }}</p>
    <p v-else-if="!catalogo.carregado" class="a-carregar">A carregar...</p>
    <template v-else>
      <!-- Barra lateral, topo e página atual (a barra e o topo só aparecem com a sessão iniciada) -->
      <BarraLateral v-if="mostrarMenus" />
      <div :class="{ conteudo: mostrarMenus }">
        <TopoPagina v-if="mostrarMenus" />
        <main>
          <RouterView />
        </main>
      </div>
      <!-- Botão + e janelas por cima da página -->
      <BotaoAcoes v-if="mostrarMenus" />
      <CardsEscolha v-if="conta !== null" />
      <AvisoStorylet v-if="conta !== null" />
    </template>
    <NotificacoesToast />
  </div>
</template>

<script>
// App: barra lateral, conteúdo da página, botão + e janelas (cards, avisos e notificações).
// A classe do tema (tema-claro, tema-escuro ou tema-automatico) muda as cores de tudo o que está dentro.
// O tema é de cada conta (store legacy); sem sessão iniciada, as páginas ficam no claro.
import TopoPagina from './components/TopoPagina.vue'
import BarraLateral from './components/BarraLateral.vue'
import BotaoAcoes from './components/BotaoAcoes.vue'
import CardsEscolha from './components/CardsEscolha.vue'
import AvisoStorylet from './components/AvisoStorylet.vue'
import NotificacoesToast from './components/NotificacoesToast.vue'
import { useCatalogoStore } from './stores/catalogo'
import { useLegacyStore } from './stores/legacy'
import { obterContaSessao } from './services/contas'

export default {
  components: { TopoPagina, BarraLateral, BotaoAcoes, CardsEscolha, AvisoStorylet, NotificacoesToast },
  data() {
    return {
      catalogo: useCatalogoStore(),
      legacy: useLegacyStore(),
      erro: '',
      conta: obterContaSessao(), // conta da sessão (null se ninguém tiver entrado)
    }
  },
  computed: {
    // Classe do tema: o da conta, ou o claro antes de entrar
    classeTema() {
      if (this.conta === null) return 'tema-claro'
      return 'tema-' + this.legacy.tema
    },
    // A barra lateral, o topo e o botão + só aparecem com a sessão iniciada e o onboarding feito
    mostrarMenus() {
      return this.conta !== null && this.legacy.onboardingFeito
    },
  },
  watch: {
    // A sessão muda ao entrar e ao sair, e as duas acabam numa mudança de página
    $route() {
      const antes = this.conta
      this.conta = obterContaSessao()
      // Ao entrar, faz o mesmo que ao abrir a aplicação
      if (antes === null && this.conta !== null && this.catalogo.carregado) this.legacy.abrirApp()
    },
  },
  async created() {
    try {
      await this.catalogo.carregar()
      // Ao abrir a aplicação com a sessão iniciada: acerta a data e recalcula os estados dos ODS
      if (this.conta !== null) this.legacy.abrirApp()
    } catch (erro) {
      this.erro = erro.message
    }
  },
}
</script>

<style scoped>
/* Fundo e texto da app inteira (seguem o tema) */
.app {
  min-height: 100vh;
  background: var(--fundo);
  color: var(--texto);
}

/* Espaço para a barra lateral */
.conteudo {
  margin-left: 240px;
}

@media (max-width: 760px) {
  .conteudo {
    margin-left: 0;
  }
}

.a-carregar {
  text-align: center;
  margin-top: 40px;
}
</style>
