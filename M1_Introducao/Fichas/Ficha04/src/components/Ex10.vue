<template>
  <!-- v-for com range: n vai de 1 a 10, por isso 11 - n vai de 10 a 1 -->
  <p v-for="n in 10" :key="n">{{ 11 - n }}</p>
</template>
