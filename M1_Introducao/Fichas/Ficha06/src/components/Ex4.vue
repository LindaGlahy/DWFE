<template>
  <AjustadorQuantidade :quantidade="quantidade" @alterar-quantidade="alterarQuantidade" />
  <p>Preço unitário: {{ formatar(precoUnitario) }} €</p>
  <p>Total: {{ formatar(total) }} €</p>
</template>

<script>
import AjustadorQuantidade from './AjustadorQuantidade.vue'

/*
  Percurso dos dados:
  - Pai -> filho: a quantidade é guardada no pai e enviada ao filho pela prop quantidade.
  - Filho -> pai: o filho não altera a prop; emite o evento alterar-quantidade com +1 ou -1
    e é o pai que atualiza o seu estado. A nova quantidade volta a descer pela prop.
*/
export default {
  components: { AjustadorQuantidade },
  data() {
    return {
      quantidade: 1,
      precoUnitario: 12.5,
    }
  },
  computed: {
    total() {
      return this.quantidade * this.precoUnitario
    },
  },
  methods: {
    alterarQuantidade(alteracao) {
      this.quantidade = this.quantidade + alteracao
      // A regra do mínimo é aplicada no pai
      if (this.quantidade < 1) {
        this.quantidade = 1
      }
    },
    formatar(valor) {
      return valor.toFixed(2).replace('.', ',')
    },
  },
}
</script>
