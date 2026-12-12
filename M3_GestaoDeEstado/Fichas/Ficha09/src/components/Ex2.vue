<template>
  <form @submit.prevent="adicionar">
    <input type="text" v-model.trim="novaTarefa" placeholder="Nova tarefa" />
    <button type="submit">Adicionar</button>
  </form>

  <p>
    Total: {{ store.total }} | Concluídas: {{ store.numeroConcluidas }} | Pendentes:
    {{ store.pendentes.length }}
  </p>

  <ul>
    <li v-for="todo in store.todos" :key="todo.id">
      <span :class="{ concluida: todo.completed }">{{ todo.text }}</span>
      <button @click="store.alternarTarefa(todo.id)">
        {{ todo.completed ? 'Marcar como pendente' : 'Marcar como concluída' }}
      </button>
      <button @click="store.removerTarefa(todo.id)">Remover</button>
    </li>
  </ul>
</template>

<script>
import { useTodoStore } from '@/stores/todo'

export default {
  data() {
    return {
      store: useTodoStore(),
      novaTarefa: '',
    }
  },
  methods: {
    adicionar() {
      if (this.novaTarefa !== '') {
        this.store.adicionarTarefa(this.novaTarefa)
        this.novaTarefa = ''
      }
    },
  },
}
</script>

<style>
.concluida {
  text-decoration: line-through;
  color: gray;
}
</style>
