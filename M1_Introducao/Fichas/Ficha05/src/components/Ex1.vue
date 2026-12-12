<template>
  <p>Contador: {{ contador }}</p>

  <!-- 1. Expressão inline -->
  <button v-on:click="contador++">Aumentar</button>
  <!-- 2. Abreviatura @click associada a um método -->
  <button @click="diminuir">Diminuir</button>
  <!-- 3. Método para repor -->
  <button @click="repor">Repor</button>
  <!-- 4. O mesmo método com parâmetro -->
  <button @click="alterar(5)">+5</button>
  <button @click="alterar(-5)">−5</button>
</template>

<script>
export default {
  data() {
    return {
      contador: 0,
    }
  },
  methods: {
    diminuir() {
      this.alterar(-1)
    },
    repor() {
      this.contador = 0
    },
    alterar(valor) {
      // 5. O contador nunca fica negativo
      this.contador = Math.max(0, this.contador + valor)
    },
  },
}
</script>
