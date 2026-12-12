<template>
  <h1>Catálogo de jogos</h1>

  <p v-if="carregando">A carregar jogos...</p>
  <p v-else-if="erro" class="erro">{{ erro }}</p>
  <template v-else>
    <p>Jogados: {{ games.numeroJogados }} | A jogar: {{ games.jogosAJogar.length }}</p>

    <div class="controlos">
      <input type="text" v-model="pesquisa" placeholder="Pesquisar pelo nome" />
      <select v-model="genero">
        <option value="">Todos os géneros</option>
        <option v-for="g in games.generos" :key="g" :value="g">{{ g }}</option>
      </select>
      <select v-model="estado">
        <option value="todos">Todos</option>
        <option value="jogados">Jogados</option>
        <option value="a jogar">A jogar</option>
      </select>
      <select v-model="ordenacao">
        <option value="nome-az">Nome (A-Z)</option>
        <option value="nome-za">Nome (Z-A)</option>
        <option value="ano-asc">Ano (crescente)</option>
        <option value="ano-desc">Ano (decrescente)</option>
      </select>
      <button @click="repor">Repor</button>
    </div>

    <p>{{ jogosFiltrados.length }} resultado(s)</p>
    <p v-if="jogosFiltrados.length === 0">Não há jogos para apresentar.</p>

    <div class="grelha">
      <div v-for="jogo in jogosFiltrados" :key="jogo.id" class="cartao">
        <RouterLink :to="{ name: 'jogo', params: { id: jogo.id } }">
          <img :src="jogo.capa" :alt="jogo.nome" />
        </RouterLink>
        <h3>{{ jogo.nome }}</h3>
        <span v-if="games.estadoJogo(jogo.id)" class="estado">{{ games.estadoJogo(jogo.id) }}</span>
      </div>
    </div>
  </template>
</template>

<script>
import { useGamesStore } from '@/stores/games'

export default {
  data() {
    return {
      games: useGamesStore(),
      carregando: true,
      erro: '',
      // Pesquisa, filtros e ordenação no estado local da vista
      pesquisa: '',
      genero: '',
      estado: 'todos',
      ordenacao: 'nome-az',
    }
  },
  async created() {
    try {
      await this.games.carregarJogos()
    } catch (error) {
      this.erro = error.message
    }
    this.carregando = false
  },
  computed: {
    jogosFiltrados() {
      // Trabalha sobre uma cópia, para não alterar o catálogo original
      let lista = this.games.jogos.slice()

      const texto = this.pesquisa.trim().toLowerCase()
      lista = lista.filter((jogo) => jogo.nome.toLowerCase().includes(texto))

      if (this.genero !== '') {
        lista = lista.filter((jogo) => jogo.genero === this.genero)
      }

      if (this.estado === 'jogados') {
        lista = lista.filter((jogo) => this.games.jogosJogados.includes(jogo))
      } else if (this.estado === 'a jogar') {
        lista = lista.filter((jogo) => this.games.jogosAJogar.includes(jogo))
      }

      if (this.ordenacao === 'nome-az') {
        lista.sort((a, b) => a.nome.localeCompare(b.nome, 'pt'))
      } else if (this.ordenacao === 'nome-za') {
        lista.sort((a, b) => b.nome.localeCompare(a.nome, 'pt'))
      } else if (this.ordenacao === 'ano-asc') {
        lista.sort((a, b) => a.ano - b.ano)
      } else {
        lista.sort((a, b) => b.ano - a.ano)
      }
      return lista
    },
  },
  methods: {
    repor() {
      this.pesquisa = ''
      this.genero = ''
      this.estado = 'todos'
      this.ordenacao = 'nome-az'
    },
  },
}
</script>

<style>
.controlos {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.grelha {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
.cartao {
  width: 180px;
}
.cartao img {
  width: 100%;
  height: 240px;
  object-fit: cover;
  border-radius: 6px;
}
.cartao h3 {
  font-size: 1em;
  margin: 6px 0;
}
</style>
