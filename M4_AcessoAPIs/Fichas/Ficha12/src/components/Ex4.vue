<template>
  <form @submit.prevent="adicionar">
    <input type="text" v-model.trim="titulo" placeholder="Título" />
    <input type="text" v-model.trim="autor" placeholder="Autor" />
    <button v-if="idEmEdicao === null" type="submit">Adicionar</button>
    <template v-else>
      <button type="button" @click="guardar">Guardar</button>
      <button type="button" @click="cancelar">Cancelar</button>
    </template>
  </form>
  <p v-if="erro" class="erro">{{ erro }}</p>

  <p v-if="store.livros.length === 0">Não existem livros.</p>
  <ul>
    <li v-for="livro in store.livros" :key="livro.id">
      <strong>{{ livro.titulo }}</strong> — {{ livro.autor }}
      <button @click="editar(livro)">Editar</button>
      <button @click="eliminar(livro.id)">Eliminar</button>
    </li>
  </ul>
</template>

<script>
import { useLivrosStore } from '@/stores/livros'

export default {
  data() {
    return {
      store: useLivrosStore(),
      // Campos do formulário no data do componente
      titulo: '',
      autor: '',
      idEmEdicao: null,
      erro: '',
    }
  },
  async created() {
    try {
      await this.store.listarLivros()
    } catch (error) {
      this.erro = 'Não foi possível obter os livros. Confirme que o JSON Server está a correr (npm run api).'
    }
  },
  methods: {
    validar() {
      if (this.titulo === '' || this.autor === '') {
        this.erro = 'Preencha o título e o autor.'
        return false
      }
      return true
    },
    limpar() {
      this.titulo = ''
      this.autor = ''
      this.idEmEdicao = null
    },
    async adicionar() {
      if (!this.validar()) return
      try {
        this.erro = ''
        await this.store.adicionarLivro(this.titulo, this.autor)
        this.limpar()
      } catch (error) {
        this.erro = error.message
      }
    },
    editar(livro) {
      this.idEmEdicao = livro.id
      this.titulo = livro.titulo
      this.autor = livro.autor
    },
    async guardar() {
      if (!this.validar()) return
      try {
        this.erro = ''
        await this.store.editarLivro(this.idEmEdicao, { titulo: this.titulo, autor: this.autor })
        this.limpar()
      } catch (error) {
        this.erro = error.message
      }
    },
    cancelar() {
      this.limpar()
      this.erro = ''
    },
    async eliminar(id) {
      try {
        this.erro = ''
        await this.store.eliminarLivro(id)
        if (this.idEmEdicao === id) this.limpar()
      } catch (error) {
        this.erro = error.message
      }
    },
  },
}
</script>
