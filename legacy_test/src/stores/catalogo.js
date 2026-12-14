import { defineStore } from 'pinia'

// Dados fixos da aplicação, lidos dos ficheiros JSON da pasta public/data
export const useCatalogoStore = defineStore('catalogo', {
  state: () => ({
    ods: [],
    atividades: [],
    eventos: [],
    provasComunidade: [],
    carregado: false,
  }),
  getters: {
    procurarODS: (state) => (id) => state.ods.find((ods) => ods.id === Number(id)),
    procurarAtividade: (state) => (id) => state.atividades.find((atividade) => atividade.id === Number(id)),
    atividadesDoODS: (state) => (odsId) => state.atividades.filter((atividade) => atividade.odsId === Number(odsId)),
  },
  actions: {
    async lerFicheiro(nome) {
      const resposta = await fetch(import.meta.env.BASE_URL + 'data/' + nome)
      if (!resposta.ok) {
        throw new Error('Não foi possível carregar ' + nome)
      }
      return await resposta.json()
    },

    async carregar() {
      // Só carrega uma vez
      if (this.carregado) return

      this.ods = await this.lerFicheiro('ods.json')
      this.atividades = await this.lerFicheiro('atividades.json')
      this.eventos = await this.lerFicheiro('eventos.json')
      this.provasComunidade = await this.lerFicheiro('provas.json')
      this.carregado = true
    },
  },
})
