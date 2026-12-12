<template>
  <p>
    <label for="descricao">Descrição</label><br />
    <input id="descricao" type="text" v-model.trim="descricao" />
    <span> |{{ descricao }}|</span>
  </p>
  <p>
    <label for="quantidade">Quantidade</label><br />
    <input id="quantidade" type="number" v-model.number="quantidade" />
  </p>
  <p>
    <label for="preco">Preço unitário</label><br />
    <input id="preco" type="number" step="0.01" v-model.number="precoUnitario" />
  </p>
  <p v-if="valoresValidos">Total: {{ total.toFixed(2).replace('.', ',') }} €</p>
  <p v-else>Valores inválidos</p>

  <p>
    <label for="observacoes">Observações</label><br />
    <textarea id="observacoes" v-model.lazy="observacoes"></textarea>
  </p>
  <p>Observações guardadas: {{ observacoes }}</p>
</template>

<script>
export default {
  data() {
    return {
      descricao: '',
      quantidade: 1,
      precoUnitario: 10,
      observacoes: '',
    }
  },
  computed: {
    valoresValidos() {
      // Um campo vazio fica com o valor '' (string), por isso não passa nestas validações
      const quantidadeValida = Number.isInteger(this.quantidade) && this.quantidade > 0
      const precoValido = typeof this.precoUnitario === 'number' && this.precoUnitario >= 0
      return quantidadeValida && precoValido
    },
    total() {
      return this.quantidade * this.precoUnitario
    },
  },
}

/*
  Diferença entre v-model e v-model.lazy:
  - v-model sincroniza o valor a cada evento input, ou seja, a cada tecla escrita.
  - v-model.lazy só sincroniza no evento change, isto é, quando o campo perde o foco
    depois de ter sido alterado. Durante a escrita, "Observações guardadas" não muda.
*/
</script>
