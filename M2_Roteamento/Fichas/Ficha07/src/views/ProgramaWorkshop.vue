<template>
  <h2>Programa</h2>
  <ul>
    <li v-for="topico in topicos" :key="topico">{{ topico }}</li>
  </ul>
</template>

<script>
export default {
  data() {
    return {
      programas: {
        1: ['Instalação e estrutura do projeto', 'Sintaxe template', 'Componentes'],
        2: ['Configuração do router', 'Rotas dinâmicas e aninhadas', 'Guardas de navegação'],
      },
    }
  },
  computed: {
    topicos() {
      return this.programas[this.$route.params.id] || []
    },
  },
}
</script>
