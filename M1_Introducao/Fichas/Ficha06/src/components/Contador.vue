<template>
  <div class="contador">
    <span>{{ valor }}</span>
    <button @click="aumentar">Aumentar</button>
    <button @click="repor">Repor</button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      valor: 0,
    }
  },
  methods: {
    aumentar() {
      this.valor++
    },
    repor() {
      this.valor = 0
    },
  },
}
</script>

<style>
.contador {
  margin-bottom: 6px;
}
.contador span {
  display: inline-block;
  min-width: 30px;
}
</style>
