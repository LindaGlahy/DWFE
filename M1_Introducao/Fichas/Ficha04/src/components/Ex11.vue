<template>
  <p v-for="n in 10" :key="n">{{ numero }} × {{ n }} = {{ numero * n }}</p>
</template>

<script>
export default {
  data() {
    return {
      numero: 7,
    }
  },
}
</script>
