<template>
  <form v-on:submit.prevent="enviar">
    <input type="text" />
    <button type="submit">Enviar</button>
  </form>
</template>

<script>
export default {
  methods: {
    enviar() {
      console.log('Formulário enviado!')
    },
  },
}

/*
  a) Sem .prevent, o navegador executa o comportamento por omissão do submit: a página é
     recarregada (o formulário é enviado) e a mensagem na consola desaparece logo.
  b) Com .prevent, a página já não é recarregada e a mensagem "Formulário enviado!"
     fica visível na consola.
  c) O modificador .prevent chama event.preventDefault() no evento, impedindo o
     comportamento por omissão do navegador.
*/
</script>
