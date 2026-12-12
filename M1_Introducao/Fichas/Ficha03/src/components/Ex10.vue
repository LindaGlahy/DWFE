<template>
  <img :src="imagem" :alt="descricao" :title="titulo" width="150" />
</template>

<script>
export default {
  data() {
    return {
      imagem: 'https://picsum.photos/150',
      descricao: 'Imagem aleatória',
      titulo: 'Exemplo de shorthand',
    }
  },
}

/*
  Questão: a sintaxe abreviada (:) torna o template mais curto e legível, evitando repetir
  v-bind em todos os atributos, sem alterar o comportamento.
*/
</script>
