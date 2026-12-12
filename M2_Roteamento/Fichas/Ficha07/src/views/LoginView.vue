<template>
  <h1>Login</h1>
  <button @click="entrar">Entrar</button>
</template>

<script>
export default {
  methods: {
    entrar() {
      sessionStorage.setItem('autenticado', 'true')
      this.$router.push({ name: 'inscricao' })
    },
  },
}
</script>
