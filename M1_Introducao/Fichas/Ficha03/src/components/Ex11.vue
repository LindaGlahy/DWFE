<template>
  <p>Contador: {{ contador }}</p>
  <button @click="incrementar">+</button>
  <button @click="decrementar">-</button>

  <!-- Desafio -->
  <form @submit.prevent="enviar">
    <input type="text" />
    <button type="submit">Enviar</button>
  </form>
  <button @click.once="mensagem">Clicar uma vez</button>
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
    enviar() {
      console.log('Formulário enviado!')
    },
    mensagem() {
      console.log('Clicou uma vez!')
    },
  },
}
</script>
