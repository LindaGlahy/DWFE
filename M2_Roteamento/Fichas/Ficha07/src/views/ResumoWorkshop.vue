<template>
  <h2>Resumo</h2>
  <p>{{ descricao }}</p>
</template>

<script>
export default {
  data() {
    return {
      descricoes: {
        1: 'Primeiros passos com Vue.js: interpolação, diretivas, eventos e componentes.',
        2: 'Criação de aplicações SPA com várias páginas utilizando o Vue Router.',
      },
    }
  },
  computed: {
    descricao() {
      return this.descricoes[this.$route.params.id]
    },
  },
}
</script>
