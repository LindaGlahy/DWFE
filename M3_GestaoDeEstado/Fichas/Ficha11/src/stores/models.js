import { defineStore } from 'pinia'

export const useModelsStore = defineStore('models', {
  state: () => ({
    modelos: [
      {
        id: 1,
        nome: 'Atlas',
        versao: '2.1',
        descricao: 'Modelo de linguagem para assistência geral.',
        tokens: 100,
        threshold: 20,
      },
      {
        id: 2,
        nome: 'Lumen Vision',
        versao: '1.4',
        descricao: 'Modelo de análise e descrição de imagens.',
        tokens: 60,
        threshold: 15,
      },
      {
        id: 3,
        nome: 'Orion Code',
        versao: '0.9',
        descricao: 'Modelo especializado em geração de código.',
        tokens: 30,
        threshold: 10,
      },
    ],
    // Logs: { id, tipo: 'sucesso' | 'aviso' | 'erro', mensagem, hora }
    logs: [],
    proximoId: 4,
    proximoLogId: 1,
  }),
  getters: {
    totalModelos: (state) => state.modelos.length,
    totalTokens: (state) => {
      let soma = 0
      for (const modelo of state.modelos) {
        soma = soma + modelo.tokens
      }
      return soma
    },
  },
  actions: {
    registarLog(tipo, mensagem) {
      this.logs.unshift({
        id: this.proximoLogId++,
        tipo,
        mensagem,
        hora: new Date().toLocaleTimeString('pt-PT'),
      })
    },

    validarModelo(dados) {
      if (!dados.nome || dados.nome.trim() === '') {
        throw new Error('O nome do modelo é obrigatório.')
      }
      if (!dados.versao || dados.versao.trim() === '') {
        throw new Error('A versão do modelo é obrigatória.')
      }
      if (dados.tokens === '' || dados.tokens % 1 !== 0 || dados.tokens < 0) {
        throw new Error('Os tokens devem ser um número inteiro não negativo.')
      }
      if (dados.threshold === '' || dados.threshold % 1 !== 0 || dados.threshold < 0) {
        throw new Error('O threshold deve ser um número inteiro não negativo.')
      }
    },

    obterModelo(id) {
      const modelo = this.modelos.find((m) => m.id === id)
      if (!modelo) {
        throw new Error(`O modelo com id ${id} não existe.`)
      }
      return modelo
    },

    // CRUD (manipula diretamente o array do state)
    adicionarModelo(dados) {
      this.validarModelo(dados)
      const modelo = {
        id: this.proximoId++,
        nome: dados.nome.trim(),
        versao: dados.versao.trim(),
        descricao: dados.descricao.trim(),
        tokens: dados.tokens,
        threshold: dados.threshold,
      }
      this.modelos.push(modelo)
      this.registarLog('sucesso', `Modelo "${modelo.nome}" criado.`)
    },

    editarModelo(id, dados) {
      const modelo = this.obterModelo(id)
      this.validarModelo(dados)
      modelo.nome = dados.nome.trim()
      modelo.versao = dados.versao.trim()
      modelo.descricao = dados.descricao.trim()
      modelo.tokens = dados.tokens
      modelo.threshold = dados.threshold
      this.registarLog('sucesso', `Modelo "${modelo.nome}" atualizado.`)
    },

    eliminarModelo(id) {
      const modelo = this.obterModelo(id)
      this.modelos = this.modelos.filter((m) => m.id !== id)
      this.registarLog('sucesso', `Modelo "${modelo.nome}" eliminado.`)
    },

    // Consome tokens de um modelo e devolve os tokens restantes
    consumirTokens(id, quantidade = 5) {
      const modelo = this.obterModelo(id)
      if (modelo.tokens === 0) {
        throw new Error(`O modelo "${modelo.nome}" não tem tokens disponíveis.`)
      }

      const anterior = modelo.tokens
      modelo.tokens = modelo.tokens - quantidade
      // Nunca fica negativo
      if (modelo.tokens < 0) {
        modelo.tokens = 0
      }

      // Os avisos só são emitidos no momento em que o limite é atingido (uma vez por ocorrência)
      if (anterior > modelo.threshold && modelo.tokens <= modelo.threshold && modelo.tokens > 0) {
        this.registarLog(
          'aviso',
          `O modelo "${modelo.nome}" atingiu o threshold (${modelo.tokens} tokens restantes).`,
        )
      }
      if (modelo.tokens === 0) {
        this.registarLog('erro', `O modelo "${modelo.nome}" esgotou os tokens.`)
      }
      return modelo.tokens
    },
  },
})
