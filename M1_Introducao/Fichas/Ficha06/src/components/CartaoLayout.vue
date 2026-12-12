<template>
  <div class="cartao-layout">
    <header>
      <slot name="cabecalho">Sem título</slot>
    </header>
    <main>
      <slot>Sem conteúdo</slot>
    </main>
    <footer>
      <slot name="rodape">Sem ações</slot>
    </footer>
  </div>
</template>

<style>
.cartao-layout {
  border: 1px solid #ccc;
  border-radius: 6px;
  max-width: 400px;
  margin-bottom: 10px;
}
.cartao-layout header {
  font-weight: bold;
  padding: 8px;
  border-bottom: 1px solid #ccc;
}
.cartao-layout main {
  padding: 8px;
}
.cartao-layout footer {
  padding: 8px;
  border-top: 1px solid #ccc;
  background: #f6f6f6;
}
</style>
