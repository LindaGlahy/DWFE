import { defineStore } from 'pinia'

export const useTodoStore = defineStore('todo', {
  state: () => ({
    todos: [
      { id: 1, text: 'Estudar Pinia', completed: false },
      { id: 2, text: 'Fazer a ficha 09', completed: true },
    ],
    nextId: 3,
  }),
  getters: {
    concluidas: (state) => state.todos.filter((todo) => todo.completed),
    pendentes: (state) => state.todos.filter((todo) => !todo.completed),
    // Usa o primeiro getter (acesso a outros getters através de this)
    numeroConcluidas() {
      return this.concluidas.length
    },
    total: (state) => state.todos.length,
  },
  actions: {
    adicionarTarefa(text) {
      this.todos.push({ id: this.nextId++, text, completed: false })
    },
    removerTarefa(id) {
      this.todos = this.todos.filter((todo) => todo.id !== id)
    },
    alternarTarefa(id) {
      const todo = this.todos.find((todo) => todo.id === id)
      if (todo) {
        todo.completed = !todo.completed
      }
    },
  },
})
