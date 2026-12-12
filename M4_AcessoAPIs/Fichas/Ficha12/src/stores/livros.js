import { defineStore } from 'pinia'
import * as api from '@/api/api.js'

const API_BASE_URL = 'http://localhost:3000'

export const useLivrosStore = defineStore('livros', {
  state: () => ({
    livros: [],
  }),
  actions: {
    async listarLivros() {
      try {
        this.livros = await api.get(API_BASE_URL, 'livros')
      } catch (error) {
        console.error('Erro na store ao listar livros:', error)
        throw error
      }
    },
    async adicionarLivro(titulo, autor) {
      try {
        // O id é atribuído pela API
        await api.post(API_BASE_URL, 'livros', { titulo, autor })
        await this.listarLivros()
      } catch (error) {
        console.error('Erro na store ao adicionar livro:', error)
        throw error
      }
    },
    async editarLivro(id, dados) {
      try {
        // PATCH altera apenas os campos enviados
        await api.patch(API_BASE_URL, `livros/${id}`, dados)
        await this.listarLivros()
      } catch (error) {
        console.error('Erro na store ao editar livro:', error)
        throw error
      }
    },
    async substituirLivro(id, livro) {
      try {
        // PUT substitui o registo completo
        await api.put(API_BASE_URL, `livros/${id}`, livro)
        await this.listarLivros()
      } catch (error) {
        console.error('Erro na store ao substituir livro:', error)
        throw error
      }
    },
    async eliminarLivro(id) {
      try {
        await api.del(API_BASE_URL, `livros/${id}`)
        await this.listarLivros()
      } catch (error) {
        console.error('Erro na store ao eliminar livro:', error)
        throw error
      }
    },
  },
})
