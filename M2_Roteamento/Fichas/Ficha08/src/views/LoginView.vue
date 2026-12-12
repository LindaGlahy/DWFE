<template>
  <h1>Login</h1>
  <form novalidate @submit.prevent="entrar">
    <p>
      <label for="login-email">Email</label><br />
      <input id="login-email" type="email" v-model="email" />
    </p>
    <p>
      <label for="login-password">Palavra-passe</label><br />
      <input id="login-password" type="password" v-model="password" />
    </p>
    <p v-if="erro" class="erro">{{ erro }}</p>
    <button type="submit">Entrar</button>
  </form>
</template>

<script>
import { obterUtilizadores, iniciarSessao } from '../services/storage.js'

export default {
  data() {
    return {
      email: '',
      password: '',
      erro: '',
    }
  },
  methods: {
    entrar() {
      const emailNormalizado = this.email.trim().toLowerCase()
      const conta = obterUtilizadores().find(
        (u) => u.email === emailNormalizado && u.password === this.password,
      )
      if (!conta) {
        this.erro = 'Email ou palavra-passe incorretos.'
        return
      }
      iniciarSessao(conta.id)
      this.$router.push({ name: 'series' })
    },
  },
}
</script>
