<template>
  <ul>
    <li v-for="produto in produtos" :key="produto.nome">
      {{ produto.nome }} — {{ produto.preco }} €
      <!-- Extra: duas casas decimais -->
      ({{ produto.preco.toFixed(2) }} €)
    </li>
  </ul>
</template>

<script>
export default {
  data() {
    return {
      produtos: [
        { nome: 'Teclado', preco: 35 },
        { nome: 'Rato', preco: 20 },
        { nome: 'Monitor', preco: 180 },
        { nome: 'Webcam', preco: 55 },
      ],
    }
  },
}
</script>
