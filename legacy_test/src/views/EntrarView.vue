<template>
  <!-- Página Entrar: email e palavra-passe -->
  <section class="cartao entrada">
    <h1>Olá de novo</h1>
    <p class="secundario-texto">Entra para continuares o teu caminho pelos 17 ODS.</p>

    <!-- Formulário de entrada -->
    <form novalidate @submit.prevent="entrar">
      <label for="entrar-email">Email</label>
      <input id="entrar-email" v-model.trim="email" type="email" autocomplete="email" required placeholder="nome@exemplo.pt" />

      <label for="entrar-palavra-passe">Palavra-passe</label>
      <input id="entrar-palavra-passe" v-model="palavraPasse" type="password" autocomplete="current-password" required />

      <p v-if="erro !== ''" class="erro" role="alert">{{ erro }}</p>
      <button type="submit">Entrar</button>
    </form>

    <p class="secundario-texto">
      Ainda não tens conta? <RouterLink :to="{ name: 'criarConta' }">Criar conta</RouterLink>
    </p>
  </section>
</template>

<script>
import { procurarConta, iniciarSessao } from '../services/contas'

export default {
  data() {
    return {
      email: '',
      palavraPasse: '',
      erro: '',
    }
  },
  methods: {
    // Procura a conta e inicia a sessão
    entrar() {
      this.erro = ''
      if (this.email === '' || this.palavraPasse === '') {
        this.erro = 'Escreve o teu email e a palavra-passe.'
        return
      }
      const conta = procurarConta(this.email.toLowerCase(), this.palavraPasse)
      if (!conta) {
        this.erro = 'O email ou a palavra-passe não estão certos.'
        return
      }
      iniciarSessao(conta.id)
      this.$router.push({ name: 'inicio' })
    },
  },
}
</script>
