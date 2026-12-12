<template>
  <h3>{{ store.count }}</h3>
  <button @click="store.decrement">-</button>
  <button @click="store.increment">+</button>
</template>

<script>
import { useCounterStore } from '@/stores/counter'

export default {
  data() {
    return {
      store: useCounterStore(),
    }
  },
}
</script>
