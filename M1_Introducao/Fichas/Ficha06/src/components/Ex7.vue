<template>
  <CartaoLayout>
    <template #cabecalho>Introdução ao Vue</template>
    <template #default>
      Workshop para dar os primeiros passos com Vue.js: interpolação, diretivas e componentes.
    </template>
    <template #rodape>
      <button @click="mensagem = 'Workshop selecionado: Introdução ao Vue'">Selecionar</button>
    </template>
  </CartaoLayout>
  <p>{{ mensagem }}</p>

  <!-- Só o slot normal: os slots com nome mostram o conteúdo por omissão -->
  <CartaoLayout>
    <p>Workshop sem título nem ações definidas.</p>
  </CartaoLayout>
</template>

<script>
import CartaoLayout from './CartaoLayout.vue'

export default {
  components: { CartaoLayout },
  data() {
    return {
      mensagem: '',
    }
  },
}
</script>
