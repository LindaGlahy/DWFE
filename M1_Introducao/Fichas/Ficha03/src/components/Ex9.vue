<template>
  <button v-on:click.once="mensagem">Clicar uma vez</button>

  <h3>.stop</h3>
  <div class="exterior" v-on:click="mensagemExterior">
    Elemento exterior
    <button v-on:click.stop="mensagem">Botão interior (.stop)</button>
  </div>

  <!-- Desafio -->
  <h3>.self</h3>
  <div class="exterior" v-on:click.self="mensagemExterior">
    Clique aqui (fora do botão)
    <button v-on:click="mensagem">Botão interior</button>
  </div>

  <h3>.capture</h3>
  <div class="exterior" v-on:click.capture="mensagemExterior">
    Elemento exterior
    <button v-on:click="mensagem">Botão interior</button>
  </div>
</template>

<script>
export default {
  methods: {
    mensagem() {
      console.log('Clique no botão!')
    },
    mensagemExterior() {
      console.log('Clique no elemento exterior!')
    },
  },
}

/*
  .once    -> o evento só é tratado no primeiro clique; os seguintes são ignorados.
  .stop    -> chama event.stopPropagation(): o clique no botão não chega ao elemento exterior.
  .self    -> o handler só é executado se o clique for no próprio elemento, e não num filho.
              Clicar no botão não dispara o handler do exterior; clicar na área à volta sim.
  .capture -> o handler do exterior é executado na fase de captura, ou seja, ANTES do handler
              do botão (a ordem na consola fica: exterior, depois botão).
*/
</script>

<style>
.exterior {
  border: 1px solid #999;
  padding: 16px;
  margin-bottom: 8px;
}
</style>
