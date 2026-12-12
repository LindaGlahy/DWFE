import { defineStore } from 'pinia'
import { useUsersStore } from './users'

export const useGamesStore = defineStore('games', {
  state: () => ({
    jogos: [],
    // Marcações: { idUtilizador, idJogo, estado: 'jogado' | 'a jogar' }
    marcacoes: [],
    inicializado: false,
  }),
  getters: {
    // Getter que devolve uma função, para poder receber o id como argumento
    procurarJogo: (state) => (id) => state.jogos.find((jogo) => jogo.id === Number(id)),

    generos: (state) => {
      const lista = []
      for (const jogo of state.jogos) {
        if (!lista.includes(jogo.genero)) lista.push(jogo.genero)
      }
      return lista
    },

    // Composição de stores: a conta atual vem da store users
    marcacoesUtilizador(state) {
      const users = useUsersStore()
      if (!users.utilizadorAtual) return []
      return state.marcacoes.filter((m) => m.idUtilizador === users.utilizadorAtual.id)
    },
    jogosJogados(state) {
      const ids = this.marcacoesUtilizador.filter((m) => m.estado === 'jogado').map((m) => m.idJogo)
      return state.jogos.filter((jogo) => ids.includes(jogo.id))
    },
    jogosAJogar(state) {
      const ids = this.marcacoesUtilizador.filter((m) => m.estado === 'a jogar').map((m) => m.idJogo)
      return state.jogos.filter((jogo) => ids.includes(jogo.id))
    },
    // Usa o getter jogosJogados
    numeroJogados() {
      return this.jogosJogados.length
    },
    estadoJogo() {
      return (idJogo) => {
        const marcacao = this.marcacoesUtilizador.find((m) => m.idJogo === idJogo)
        return marcacao ? marcacao.estado : null
      }
    },
  },
  actions: {
    async carregarJogos() {
      // Só carrega se os dados ainda não tiverem sido inicializados
      if (this.inicializado) return

      const resposta = await fetch('/games.json')
      if (!resposta.ok) {
        throw new Error('Não foi possível carregar os jogos.')
      }
      this.jogos = await resposta.json()
      // O indicador só é atualizado depois de o carregamento ter sucesso
      this.inicializado = true
    },

    marcarJogo(idJogo, estado) {
      const users = useUsersStore()
      if (!users.autenticado) {
        throw new Error('É necessário iniciar sessão.')
      }
      const marcacao = this.marcacoes.find(
        (m) => m.idUtilizador === users.utilizadorAtual.id && m.idJogo === idJogo,
      )
      // Um jogo só pode ter um estado por conta: se já existir, atualiza
      if (marcacao) {
        marcacao.estado = estado
      } else {
        this.marcacoes.push({ idUtilizador: users.utilizadorAtual.id, idJogo, estado })
      }
    },

    retirarMarcacao(idJogo) {
      const users = useUsersStore()
      if (!users.autenticado) return
      this.marcacoes = this.marcacoes.filter(
        (m) => !(m.idUtilizador === users.utilizadorAtual.id && m.idJogo === idJogo),
      )
    },

    adicionarJogo(jogo) {
      const users = useUsersStore()
      if (!users.eAdmin) {
        throw new Error('Operação reservada ao administrador.')
      }
      jogo.id = Date.now()
      this.jogos.push(jogo)
    },

    removerJogo(id) {
      const users = useUsersStore()
      if (!users.eAdmin) {
        throw new Error('Operação reservada ao administrador.')
      }
      this.jogos = this.jogos.filter((jogo) => jogo.id !== id)
      // Remove também as marcações associadas ao jogo
      this.marcacoes = this.marcacoes.filter((m) => m.idJogo !== id)
    },
  },
  persist: {
    storage: localStorage,
    pick: ['jogos', 'marcacoes', 'inicializado'],
  },
})
