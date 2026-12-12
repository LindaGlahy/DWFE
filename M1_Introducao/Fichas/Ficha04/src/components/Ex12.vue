<template>
  <p class="estrelas">
    <span v-for="n in avaliacao" :key="'cheia' + n">★</span>
    <!-- Extra: estrelas vazias até 5 -->
    <span v-for="n in 5 - avaliacao" :key="'vazia' + n">☆</span>
  </p>
</template>

<script>
export default {
  data() {
    return {
      avaliacao: 4, // valor entre 1 e 5
    }
  },
}
</script>

<style>
.estrelas {
  font-size: 24px;
  color: goldenrod;
}
</style>
