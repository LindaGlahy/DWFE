<template>
  <h1>Registo</h1>
  <form novalidate @submit.prevent="registar">
    <p>
      <label for="reg-nome">Nome</label><br />
      <input id="reg-nome" type="text" v-model="nome" />
      <span v-if="erros.nome" class="erro"> {{ erros.nome }}</span>
    </p>
    <p>
      <label for="reg-email">Email</label><br />
      <input id="reg-email" type="email" v-model="email" />
      <span v-if="erros.email" class="erro"> {{ erros.email }}</span>
    </p>
    <p>
      <label for="reg-password">Palavra-passe</label><br />
      <input id="reg-password" type="password" v-model="password" />
      <span v-if="erros.password" class="erro"> {{ erros.password }}</span>
    </p>
    <p>
      <label for="reg-confirmacao">Confirmação da palavra-passe</label><br />
      <input id="reg-confirmacao" type="password" v-model="confirmacao" />
      <span v-if="erros.confirmacao" class="erro"> {{ erros.confirmacao }}</span>
    </p>
    <button type="submit">Registar</button>
  </form>
</template>

<script>
import { obterUtilizadores, guardarUtilizadores } from '../services/storage.js'

export default {
  data() {
    return {
      nome: '',
      email: '',
      password: '',
      confirmacao: '',
      erros: {},
    }
  },
  methods: {
    registar() {
      const email = this.email.trim().toLowerCase()
      const utilizadores = obterUtilizadores()
      let valido = true
      this.erros = {}

      if (this.nome.trim() === '') {
        this.erros.nome = 'O nome é obrigatório.'
        valido = false
      }

      if (email === '') {
        this.erros.email = 'O email é obrigatório.'
        valido = false
      } else if (!email.includes('@') || !email.includes('.')) {
        this.erros.email = 'O email não tem um formato válido.'
        valido = false
      } else if (utilizadores.find((u) => u.email === email)) {
        this.erros.email = 'Já existe uma conta com este email.'
        valido = false
      }

      if (this.password.length < 6) {
        this.erros.password = 'A palavra-passe deve ter pelo menos 6 caracteres.'
        valido = false
      }

      if (this.confirmacao !== this.password) {
        this.erros.confirmacao = 'As palavras-passe não coincidem.'
        valido = false
      }

      if (!valido) {
        return
      }

      // O perfil é sempre user: o formulário não permite escolher admin
      utilizadores.push({
        id: Date.now(),
        nome: this.nome.trim(),
        email: email,
        password: this.password,
        perfil: 'user',
      })
      guardarUtilizadores(utilizadores)
      this.$router.push({ name: 'login' })
    },
  },
}
</script>
