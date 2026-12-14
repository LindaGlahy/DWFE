<template>
  <!-- Página para caminhos que não existem -->
  <section class="nao-encontrado">
    <h1>Página não encontrada</h1>
    <p>Este caminho não existe. Volta ao início para continuar o teu legado.</p>
    <RouterLink class="botao" to="/">Ir para o início</RouterLink>
  </section>
</template>

<style scoped>
.nao-encontrado {
  text-align: center;
  margin-top: 40px;
}
</style>
