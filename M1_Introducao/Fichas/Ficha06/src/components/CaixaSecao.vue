<template>
  <section class="caixa-secao">
    <header>
      <slot name="cabecalho"></slot>
    </header>
    <div class="caixa-corpo">
      <slot></slot>
    </div>
    <footer>
      <slot name="rodape"></slot>
    </footer>
  </section>
</template>

<style>
.caixa-secao {
  border: 1px solid #42b883;
  border-radius: 6px;
  margin-bottom: 12px;
}
.caixa-secao header {
  background: #42b883;
  color: white;
  padding: 6px 10px;
}
.caixa-corpo,
.caixa-secao footer {
  padding: 6px 10px;
}
</style>
