import { defineStore } from 'pinia'

export const useUsersStore = defineStore('users', {
  state: () => ({
    // Contas definidas no código (autenticação simulada)
    contas: [
      { id: 1, utilizador: 'aluno', password: 'aluno123', nome: 'Aluno', perfil: 'user' },
      { id: 2, utilizador: 'admin', password: 'admin123', nome: 'Administrador', perfil: 'admin' },
    ],
    // Estado inicial: sessão terminada
    utilizadorAtual: null,
  }),
  getters: {
    autenticado: (state) => state.utilizadorAtual !== null,
    eAdmin: (state) => state.utilizadorAtual !== null && state.utilizadorAtual.perfil === 'admin',
  },
  actions: {
    login(utilizador, password) {
      const conta = this.contas.find(
        (c) => c.utilizador === utilizador && c.password === password,
      )
      if (!conta) {
        return false
      }
      // A palavra-passe não é guardada no utilizador autenticado
      this.utilizadorAtual = {
        id: conta.id,
        utilizador: conta.utilizador,
        nome: conta.nome,
        perfil: conta.perfil,
      }
      return true
    },
    logout() {
      // Repõe o estado inicial desta store (as marcações ficam na store games)
      this.$reset()
    },
  },
  persist: {
    storage: sessionStorage,
    pick: ['utilizadorAtual'],
  },
})
