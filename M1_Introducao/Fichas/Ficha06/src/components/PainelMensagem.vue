<template>
  <div class="painel">
    <h4>{{ titulo }}</h4>
    <div class="painel-conteudo">
      <slot>Sem conteúdo disponível</slot>
    </div>
  </div>
</template>

<script>
export default {
  props: ['titulo'],
}
</script>

<style>
.painel {
  border: 1px solid #42b883;
  border-radius: 6px;
  margin-bottom: 10px;
  max-width: 400px;
}
.painel h4 {
  margin: 0;
  padding: 6px 10px;
  background: #42b883;
  color: white;
}
.painel-conteudo {
  padding: 10px;
}
</style>
