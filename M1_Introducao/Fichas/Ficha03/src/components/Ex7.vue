<template>
  <p>Contador: {{ contador }}</p>
  <button v-on:click="incrementar">+</button>
  <button v-on:click="decrementar">-</button>
  <!-- Desafio -->
  <button v-on:click="reset">Reset</button>
</template>

<script>
export default {
  data() {
    return {
      contador: 0,
    }
  },
  methods: {
    incrementar() {
      this.contador++
    },
    decrementar() {
      this.contador--
    },
    reset() {
      this.contador = 0
    },
  },
}
</script>
