<template>
  <h3>Produtos</h3>
  <ul>
    <li v-for="produto in produtos" :key="produto.name">
      {{ produto.name }} — {{ produto.price.toFixed(2) }} €
      <button @click="store.addItem(produto.name, produto.price)">Adicionar</button>
    </li>
  </ul>

  <h3>Carrinho</h3>
  <p v-if="store.cartItems.length === 0">O carrinho está vazio.</p>
  <ul>
    <li v-for="item in store.cartItems" :key="item.id">
      {{ item.name }} — {{ item.price.toFixed(2) }} €
      <button @click="store.removeItem(item.id)">Remover</button>
    </li>
  </ul>
  <p><strong>Total: {{ store.total.toFixed(2) }} €</strong></p>
</template>

<script>
import { useShoppingCartStore } from '@/stores/shoppingCart'

export default {
  data() {
    return {
      store: useShoppingCartStore(),
      produtos: [
        { name: 'Teclado', price: 35 },
        { name: 'Rato', price: 20 },
        { name: 'Monitor', price: 180 },
      ],
    }
  },
}
</script>
