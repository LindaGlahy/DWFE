<template>
  <p>{{ mensagem }}</p>
  <p v-html="mensagem"></p>
</template>

<script>
export default {
  data() {
    return {
      mensagem: '<strong>Bem-vindo ao Vue.js!</strong>',
    }
  },
}

/*
  a) {{ mensagem }} interpreta o valor como texto simples: as tags aparecem escritas na página.
     v-html="mensagem" insere o valor como HTML real dentro do elemento.
  b) Só com v-html as tags HTML são interpretadas pelo navegador (o texto aparece a negrito).
  c) Porque o conteúdo é inserido como HTML sem qualquer filtro. Se vier de um utilizador,
     pode conter código malicioso (por exemplo <script> ou <img onerror="...">), o que abre
     a porta a ataques XSS. Só se deve usar v-html com conteúdo de confiança.
*/
</script>
