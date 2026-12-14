<template>
  <p v-if="erro" class="erro">{{ erro }}</p>
  <p v-else-if="!catalogo.carregado" class="a-carregar">A carregar...</p>
  <template v-else>
    <BarraLateral v-if="legacy.onboardingFeito" />
    <div :class="{ conteudo: legacy.onboardingFeito }">
      <SimuladorData v-if="legacy.onboardingFeito" />
      <main>
        <RouterView />
      </main>
    </div>
    <BotaoAcoes v-if="legacy.onboardingFeito" />
    <CardsEscolha />
    <AvisoStorylet />
  </template>
  <NotificacoesToast />
</template>

<script>
import SimuladorData from './components/SimuladorData.vue'
import BarraLateral from './components/BarraLateral.vue'
import BotaoAcoes from './components/BotaoAcoes.vue'
import CardsEscolha from './components/CardsEscolha.vue'
import AvisoStorylet from './components/AvisoStorylet.vue'
import NotificacoesToast from './components/NotificacoesToast.vue'
import { useCatalogoStore } from './stores/catalogo'
import { useLegacyStore } from './stores/legacy'

export default {
  components: { SimuladorData, BarraLateral, BotaoAcoes, CardsEscolha, AvisoStorylet, NotificacoesToast },
  data() {
    return {
      catalogo: useCatalogoStore(),
      legacy: useLegacyStore(),
      erro: '',
    }
  },
  async created() {
    try {
      await this.catalogo.carregar()
      // Ao abrir a aplicação: acerta a data e recalcula os estados dos ODS
      this.legacy.abrirApp()
    } catch (erro) {
      this.erro = erro.message
    }
  },
}
</script>

<style scoped>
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
