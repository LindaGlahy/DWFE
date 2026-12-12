<template>
  <p v-if="autenticado">Bem-vindo à área reservada!</p>
  <p v-else>Por favor, faça login.</p>

  <!-- Desafio extra -->
  <p v-if="admin">Utilizador administrador</p>
  <p v-else>Utilizador normal</p>
</template>

<script>
export default {
  data() {
    return {
      autenticado: false,
      admin: false,
    }
  },
}
</script>
