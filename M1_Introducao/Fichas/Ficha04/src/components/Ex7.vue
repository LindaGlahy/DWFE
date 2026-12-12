<template>
  <ul>
    <li v-for="(temperatura, index) in temperaturas" :key="index">
      {{ dias[index] }}: {{ temperatura }} ºC
    </li>
  </ul>
</template>

<script>
export default {
  data() {
    return {
      dias: [
        'Segunda-feira',
        'Terça-feira',
        'Quarta-feira',
        'Quinta-feira',
        'Sexta-feira',
        'Sábado',
        'Domingo',
      ],
      temperaturas: [21, 23, 19, 18, 22, 25, 24],
    }
  },
}
</script>
