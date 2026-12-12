<template>
  <!-- Cada instância tem o seu próprio data(), logo o seu próprio contador -->
  <Contador />
  <Contador />
  <Contador />
</template>

<script>
import Contador from './Contador.vue'

export default {
  components: { Contador },
}
</script>
