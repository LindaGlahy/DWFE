import { defineStore } from 'pinia'

// Avisos curtos que aparecem no canto superior direito e desaparecem sozinhos
export const useNotificacoesStore = defineStore('notificacoes', {
  state: () => ({
    lista: [], // { id, texto, tipo: 'sucesso' | 'erro' }
    proximoId: 1,
  }),
  actions: {
    mostrar(texto, tipo) {
      const id = this.proximoId
      this.proximoId++
      this.lista.push({ id: id, texto: texto, tipo: tipo })
      // Desaparece ao fim de 3 segundos
      setTimeout(() => {
        this.fechar(id)
      }, 3000)
    },
    sucesso(texto) {
      this.mostrar(texto, 'sucesso')
    },
    erro(texto) {
      this.mostrar(texto, 'erro')
    },
    fechar(id) {
      this.lista = this.lista.filter((notificacao) => notificacao.id !== id)
    },
  },
})
