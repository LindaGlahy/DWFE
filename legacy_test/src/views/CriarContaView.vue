<template>
  <!-- Página Criar conta: email e palavra-passe, com as regras da palavra-passe -->
  <section class="cartao entrada">
    <h1>Cria a tua conta</h1>
    <p class="secundario-texto">Precisamos de um email e de uma palavra-passe.</p>
    <p class="secundario-texto">Isto é um protótipo: não uses uma palavra-passe verdadeira.</p>

    <!-- Formulário da conta nova -->
    <form novalidate @submit.prevent="criar">
      <label for="conta-email">Email</label>
      <input id="conta-email" v-model.trim="email" type="email" autocomplete="email" required placeholder="nome@exemplo.pt" />

      <label for="conta-palavra-passe">Palavra-passe</label>
      <input
        id="conta-palavra-passe"
        v-model="palavraPasse"
        type="password"
        autocomplete="new-password"
        required
        aria-describedby="regras-palavra-passe"
      />

      <!-- Regras da palavra-passe: cada uma fica marcada quando é cumprida -->
      <ul id="regras-palavra-passe" class="regras">
        <li v-for="regra in regras" :key="regra.texto" :class="{ cumprida: regra.cumprida }">
          {{ regra.cumprida ? '✓' : '○' }} {{ regra.texto }}
        </li>
      </ul>

      <p v-if="erro !== ''" class="erro" role="alert">{{ erro }}</p>
      <button type="submit">Criar conta</button>
    </form>

    <p class="secundario-texto">
      Já tens conta? <RouterLink :to="{ name: 'entrar' }">Entrar</RouterLink>
    </p>
  </section>
</template>

<script>
import { criarConta, iniciarSessao, palavraPasseValida, regrasPalavraPasse } from '../services/contas'

export default {
  data() {
    return {
      email: '',
      palavraPasse: '',
      erro: '',
    }
  },
  computed: {
    // As regras mudam enquanto se escreve a palavra-passe
    regras() {
      return regrasPalavraPasse(this.palavraPasse)
    },
  },
  methods: {
    // Valida o email e a palavra-passe, cria a conta e inicia a sessão
    criar() {
      this.erro = ''
      const email = this.email.toLowerCase()
      if (!email.includes('@') || !email.includes('.')) {
        this.erro = 'Escreve um email válido, por exemplo nome@exemplo.pt.'
        return
      }
      if (!palavraPasseValida(this.palavraPasse)) {
        this.erro = 'A palavra-passe ainda não cumpre todas as regras.'
        return
      }
      try {
        const conta = criarConta(email, this.palavraPasse)
        iniciarSessao(conta.id)
        this.$router.push({ name: 'inicio' })
      } catch (erro) {
        this.erro = erro.message
      }
    },
  },
}
</script>

<style scoped>
.regras {
  list-style: none;
  padding: 0;
  margin: 0;
  color: var(--texto-secundario);
  font-size: 0.9rem;
}

.regras .cumprida {
  color: var(--marca-texto);
}
</style>
