<template>
  <div class="cartao-produto">
    <strong>{{ nome }}</strong>
    <p>{{ Number(preco).toFixed(2).replace('.', ',') }} €</p>
  </div>
</template>

<script>
export default {
  // O filho apenas lê e apresenta as props
  props: ['nome', 'preco'],
}
</script>

<style>
.cartao-produto {
  display: inline-block;
  border: 1px solid #ccc;
  padding: 8px 16px;
  margin: 0 8px 8px 0;
}
</style>
