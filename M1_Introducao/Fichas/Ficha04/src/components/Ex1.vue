<template>
  <p>Idade: {{ idade }}</p>
  <p v-if="idade < 13">Criança</p>
  <p v-else-if="idade <= 17">Adolescente</p>
  <p v-else>Adulto</p>
</template>

<script>
export default {
  data() {
    return {
      idade: 15,
    }
  },
}
</script>
