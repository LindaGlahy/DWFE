<template>
  <ul>
    <li v-for="(disciplina, index) in disciplinas" :key="disciplina">
      {{ index + 1 }} - {{ disciplina }}
    </li>
  </ul>
</template>

<script>
export default {
  data() {
    return {
      disciplinas: [
        'Desenvolvimento Web',
        'Bases de Dados',
        'Programação',
        'Engenharia de Software',
        'Gamificação',
      ],
    }
  },
}
</script>
