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

function controlosIniciais() {
  return {
    pesquisa: '',
    genero: '',
    estado: 'todos',
    ordenacao: 'nome-az',
  }
}

export default {
  data() {
    return {
      games: useGamesStore(),
      carregando: true,
      erro: '',
      // Pesquisa, filtros e ordenação no estado local da vista
      ...controlosIniciais(),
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
    jogosFiltrados() {
      const texto = this.pesquisa.trim().toLowerCase()
      let lista = this.games.jogos.filter(
        (jogo) =>
          jogo.nome.toLowerCase().includes(texto) &&
          (this.genero === '' || jogo.genero === this.genero),
      )

      if (this.estado === 'jogados') {
        lista = lista.filter((jogo) => this.games.jogosJogados.includes(jogo))
      } else if (this.estado === 'a jogar') {
        lista = lista.filter((jogo) => this.games.jogosAJogar.includes(jogo))
      }

      // Ordena uma cópia para não alterar o catálogo original
      return [...lista].sort((a, b) => {
        switch (this.ordenacao) {
          case 'nome-za':
            return b.nome.localeCompare(a.nome, 'pt')
          case 'ano-asc':
            return a.ano - b.ano
          case 'ano-desc':
            return b.ano - a.ano
          default:
            return a.nome.localeCompare(b.nome, 'pt')
        }
      })
    },
  },
  methods: {
    repor() {
      Object.assign(this, controlosIniciais())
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
