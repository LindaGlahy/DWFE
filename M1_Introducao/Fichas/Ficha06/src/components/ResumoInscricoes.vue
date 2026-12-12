<template>
  <p>Inscrições: {{ inscricoes.length }}</p>
  <p v-if="inscricoes.length === 0">Ainda não existem inscrições.</p>
  <ul v-else>
    <li v-for="inscricao in inscricoes" :key="inscricao.id">
      {{ inscricao.titulo }}
      <button @click="$emit('cancelar', inscricao.id)">Cancelar</button>
    </li>
  </ul>
</template>

<script>
export default {
  props: {
    inscricoes: {
      type: Array,
      required: true,
    },
  },
  emits: ['cancelar'],
}
</script>
