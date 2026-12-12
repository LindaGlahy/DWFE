<template>
  <p v-if="workshops.length === 0">Sem workshops disponíveis</p>
  <ul v-else>
    <li v-for="workshop in workshops" :key="workshop.id">
      {{ workshop.titulo }} — {{ workshop.preco }} €
      <button @click="$emit('alternar-favorito', workshop.id)">
        {{ favoritos.includes(workshop.id) ? 'Retirar favorito' : 'Favorito' }}
      </button>
      <button @click="$emit('remover-workshop', workshop.id)">Remover</button>
    </li>
  </ul>
</template>

<script>
export default {
  props: {
    workshops: {
      type: Array,
      required: true,
    },
    favoritos: {
      type: Array,
      default: () => [],
    },
  },
  emits: ['alternar-favorito', 'remover-workshop'],
}
</script>
