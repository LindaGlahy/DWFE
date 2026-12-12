<template>
  <h1>Pesquisa</h1>
  <p v-if="$route.params.termo">Termo: {{ $route.params.termo }}</p>
  <p v-else>Sem termo de pesquisa</p>
</template>
