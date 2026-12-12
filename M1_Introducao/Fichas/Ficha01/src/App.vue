<template>
  <h2>Exercício I</h2>
  <Ex1 />

  <h2>Exercício II</h2>
  <Ex2 />

  <h2>Exercício III</h2>
  <Ex3 />

  <h2>Exercício IV</h2>
  <Ex4 />
</template>

<script>
import Ex1 from './components/Ex1.vue'
import Ex2 from './components/Ex2.vue'
import Ex3 from './components/Ex3.vue'
import Ex4 from './components/Ex4.vue'

export default {
  components: { Ex1, Ex2, Ex3, Ex4 },
}
</script>
