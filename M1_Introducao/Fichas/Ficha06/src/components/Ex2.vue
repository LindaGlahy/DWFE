<template>
  <!-- Props estáticas -->
  <CartaoProduto nome="Caderno" preco="4.562" />
  <!-- Props dinâmicas -->
  <CartaoProduto :nome="produto.nome" :preco="produto.preco" />

  <p>
    <label for="nome-mochila">Nome: </label>
    <input id="nome-mochila" type="text" v-model="produto.nome" />
    <button @click="aumentarPreco">Aumentar preço</button>
  </p>
</template>

<script>
import CartaoProduto from './CartaoProduto.vue'

export default {
  components: { CartaoProduto },
  data() {
    return {
      produto: { nome: 'Mochila', preco: 25 },
    }
  },
  methods: {
    aumentarPreco() {
      this.produto.preco += 5
    },
  },
}
</script>
