<template>
  <div class="cartao-produto">
    <strong>{{ nome }}</strong>
    <p>{{ preco }} {{ moeda }}</p>
  </div>
</template>

<script>
export default {
  props: {
    nome: {
      type: String,
      required: true,
    },
    preco: {
      type: Number,
      required: true,
      validator(valor) {
        return valor > 0
      },
    },
    moeda: {
      type: String,
      default: '€',
    },
  },
}
</script>
