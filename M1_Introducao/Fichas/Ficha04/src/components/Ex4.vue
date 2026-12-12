<template>
  <p v-show="disponivel">Produto disponível para compra</p>

  <!-- Extra -->
  <button @click="disponivel = !disponivel">Alterar disponibilidade</button>
</template>

<script>
export default {
  data() {
    return {
      disponivel: true,
    }
  },
}
</script>
