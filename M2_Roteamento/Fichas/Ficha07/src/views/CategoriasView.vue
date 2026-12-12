<template>
  <h1>Categorias</h1>
  <ul>
    <li v-for="segmento in $route.params.segmentos" :key="segmento">{{ segmento }}</li>
  </ul>
</template>
