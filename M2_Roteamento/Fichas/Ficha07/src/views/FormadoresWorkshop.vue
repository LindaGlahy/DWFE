<template>
  <h2>Formadores</h2>
  <ul>
    <li v-for="formador in formadores" :key="formador">{{ formador }}</li>
  </ul>
</template>

<script>
export default {
  data() {
    return {
      listaFormadores: {
        1: ['Ana Costa', 'Rui Martins'],
        2: ['Marta Lopes', 'João Pereira'],
      },
    }
  },
  computed: {
    formadores() {
      return this.listaFormadores[this.$route.params.id] || []
    },
  },
}
</script>
