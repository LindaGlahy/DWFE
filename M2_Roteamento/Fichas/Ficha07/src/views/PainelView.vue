<template>
  <h1>Painel</h1>
  <p>Número de workshops: {{ workshops.length }}</p>
</template>

<script>
import { workshops } from '../data/workshops.js'

export default {
  data() {
    return {
      workshops,
    }
  },
}
</script>
