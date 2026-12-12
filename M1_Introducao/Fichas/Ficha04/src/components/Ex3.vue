<template>
  <p v-if="autenticado">Bem-vindo à sua área pessoal!</p>
  <p v-else>Por favor, faça login para continuar.</p>

  <!-- Desafio -->
  <button @click="autenticado = !autenticado">
    {{ autenticado ? 'Logout' : 'Login' }}
  </button>
</template>

<script>
export default {
  data() {
    return {
      autenticado: false,
    }
  },
}
</script>
