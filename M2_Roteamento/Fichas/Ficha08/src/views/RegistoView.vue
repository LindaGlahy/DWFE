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
import { obterUtilizadores, guardarUtilizadores, gerarId } from '../services/storage.js'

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
    validar(emailNormalizado, utilizadores) {
      const erros = {}
      if (this.nome.trim() === '') {
        erros.nome = 'O nome é obrigatório.'
      }
      if (emailNormalizado === '') {
        erros.email = 'O email é obrigatório.'
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailNormalizado)) {
        erros.email = 'O email não tem um formato válido.'
      } else if (utilizadores.some((u) => u.email === emailNormalizado)) {
        erros.email = 'Já existe uma conta com este email.'
      }
      if (this.password === '') {
        erros.password = 'A palavra-passe é obrigatória.'
      } else if (this.password.length < 6) {
        erros.password = 'A palavra-passe deve ter pelo menos 6 caracteres.'
      }
      if (this.confirmacao === '') {
        erros.confirmacao = 'A confirmação é obrigatória.'
      } else if (this.confirmacao !== this.password) {
        erros.confirmacao = 'As palavras-passe não coincidem.'
      }
      return erros
    },
    registar() {
      const emailNormalizado = this.email.trim().toLowerCase()
      const utilizadores = obterUtilizadores()

      this.erros = this.validar(emailNormalizado, utilizadores)
      if (Object.keys(this.erros).length > 0) {
        return
      }

      // O perfil é sempre user: o formulário não permite escolher admin
      utilizadores.push({
        id: gerarId(),
        nome: this.nome.trim(),
        email: emailNormalizado,
        password: this.password,
        perfil: 'user',
      })
      guardarUtilizadores(utilizadores)
      this.$router.push({ name: 'login' })
    },
  },
}
</script>
