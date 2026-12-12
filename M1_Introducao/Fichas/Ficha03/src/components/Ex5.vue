<template>
  <img
    v-bind:src="imagem"
    v-bind:width="tamanho"
    v-bind:title="titulo"
    v-bind:class="{ ativo: ativo }"
  />
</template>

<script>
export default {
  data() {
    return {
      ativo: true,
      tamanho: '200px',
      titulo: 'Imagem do Vue.js',
      imagem: 'https://vuejs.org/images/logo.png',
    }
  },
}
</script>

<style>
.ativo {
  border: 4px solid #42b883;
  border-radius: 8px;
  padding: 8px;
}
</style>
