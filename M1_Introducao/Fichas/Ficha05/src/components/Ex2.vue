<template>
  <button @click="selecionar('Vue', $event)">Vue</button>
  <button @click="selecionar('JavaScript', $event)">JavaScript</button>
  <button @click="selecionar('CSS', $event)">CSS</button>

  <p>Tecnologia: {{ tecnologia }}</p>
  <p>Tipo de evento: {{ tipoEvento }}</p>
  <p>Texto do botão: {{ textoBotao }}</p>
  <p>Total de cliques: {{ totalCliques }}</p>
</template>

<script>
export default {
  data() {
    return {
      tecnologia: '',
      tipoEvento: '',
      textoBotao: '',
      totalCliques: 0,
    }
  },
  methods: {
    selecionar(nome, event) {
      this.tecnologia = nome
      this.tipoEvento = event.type
      this.textoBotao = event.currentTarget.textContent
      this.totalCliques++
    },
  },
}
</script>
