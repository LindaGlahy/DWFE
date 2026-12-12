<template>
  <p v-if="carregando">A carregar...</p>
  <div v-else-if="jogo" class="detalhe">
    <img :src="jogo.capa" :alt="jogo.nome" />
    <div>
      <h1>{{ jogo.nome }}</h1>
      <p><strong>Género:</strong> {{ jogo.genero }}</p>
      <p><strong>Ano:</strong> {{ jogo.ano }}</p>
      <p>{{ jogo.sinopse }}</p>

      <p>
        Estado:
        <span class="estado">{{ games.estadoJogo(jogo.id) || 'sem marcação' }}</span>
      </p>
      <button @click="marcar('jogado')">Marcar como jogado</button>
      <button @click="marcar('a jogar')">Marcar como a jogar</button>
      <button @click="games.retirarMarcacao(jogo.id)">Retirar marcação</button>
      <p v-if="erro" class="erro">{{ erro }}</p>

      <p><RouterLink to="/games">Voltar ao catálogo</RouterLink></p>
    </div>
  </div>
  <div v-else>
    <h1>Jogo não encontrado</h1>
    <RouterLink to="/games">Voltar ao catálogo</RouterLink>
  </div>
</template>

<script>
import { useGamesStore } from '@/stores/games'

export default {
  data() {
    return {
      games: useGamesStore(),
      carregando: true,
      erro: '',
    }
  },
  async created() {
    try {
      await this.games.carregarJogos()
    } catch (error) {
      this.erro = error.message
    } finally {
      this.carregando = false
    }
  },
  computed: {
    jogo() {
      return this.games.procurarJogo(this.$route.params.id)
    },
  },
  methods: {
    marcar(estado) {
      try {
        this.erro = ''
        this.games.marcarJogo(this.jogo.id, estado)
      } catch (error) {
        this.erro = error.message
      }
    },
  },
}
</script>

<style>
.detalhe {
  display: flex;
  gap: 24px;
}
.detalhe img {
  width: 240px;
  border-radius: 8px;
  align-self: start;
}
</style>
