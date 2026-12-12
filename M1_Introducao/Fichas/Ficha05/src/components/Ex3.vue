<template>
  <!-- Versão 1: .stop no botão -->
  <h3>Versão com .stop</h3>
  <div class="area" @click="cliquesArea++">
    Área exterior
    <button @click.stop="cliquesBotao++">Executar ação</button>
  </div>
  <p>Cliques na área: {{ cliquesArea }} | Cliques no botão: {{ cliquesBotao }}</p>

  <!-- Versão 2: .self na área e sem .stop no botão -->
  <h3>Versão com .self</h3>
  <div class="area" @click.self="cliquesArea2++">
    Área exterior
    <button @click="cliquesBotao2++">Executar ação</button>
  </div>
  <p>Cliques na área: {{ cliquesArea2 }} | Cliques no botão: {{ cliquesBotao2 }}</p>

  <!-- 4. .once -->
  <button @click.once="ativarOferta">Ativar oferta</button>
  <p v-if="ativacoes > 0">Oferta ativada (ativações: {{ ativacoes }})</p>

  <!-- 5. .prevent -->
  <p><a href="https://vuejs.org/" @click.prevent="navegacao = 'Navegação impedida'">Vue.js</a></p>
  <p>{{ navegacao }}</p>
</template>

<script>
export default {
  data() {
    return {
      cliquesArea: 0,
      cliquesBotao: 0,
      cliquesArea2: 0,
      cliquesBotao2: 0,
      ativacoes: 0,
      navegacao: '',
    }
  },
  methods: {
    ativarOferta() {
      this.ativacoes++
    },
  },
}

/*
  1. Sem modificadores, clicar no botão incrementa os DOIS contadores: o evento click
     propaga-se (bubbling) do botão para a área exterior.
  2. Com .stop no botão, a propagação é interrompida (stopPropagation) e só o contador do
     botão é incrementado.
  3. Diferença entre .stop e .self:
     - .stop é colocado no filho e impede que o evento chegue a qualquer elemento acima.
     - .self é colocado no pai e faz com que o handler só corra quando o clique acontece no
       próprio elemento (event.target === elemento). O evento continua a propagar-se, mas o
       pai ignora os cliques que vêm dos filhos.
     Em ambos os casos clicar no botão não altera o contador da área.
*/
</script>

<style>
.area {
  border: 1px solid #999;
  padding: 20px;
  margin-bottom: 4px;
  background: #f4f4f4;
}
</style>
