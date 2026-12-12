<template>
  <header>
    <nav>
      <RouterLink to="/">Início</RouterLink>
      <template v-if="utilizador">
        <RouterLink to="/series">Catálogo</RouterLink>
        <RouterLink v-if="utilizador.perfil === 'admin'" to="/admin/series">Administração</RouterLink>
        <span class="utilizador">{{ utilizador.nome }} ({{ utilizador.perfil }})</span>
        <button @click="sair">Sair</button>
      </template>
      <template v-else>
        <RouterLink to="/login">Login</RouterLink>
        <RouterLink to="/register">Registo</RouterLink>
      </template>
    </nav>
  </header>

  <main>
    <RouterView />
  </main>
</template>

<script>
import { RouterLink, RouterView } from 'vue-router'
import { obterUtilizadorSessao, terminarSessao } from './services/storage.js'

export default {
  components: { RouterLink, RouterView },
  data() {
    return {
      utilizador: null,
    }
  },
  created() {
    // Restaura (e valida) a sessão ao iniciar a aplicação, também após recarregar
    this.atualizarSessao()
  },
  watch: {
    // Login e logout terminam sempre numa navegação: o menu atualiza-se sem recarregar
    $route() {
      this.atualizarSessao()
    },
  },
  methods: {
    atualizarSessao() {
      this.utilizador = obterUtilizadorSessao()
    },
    sair() {
      terminarSessao()
      this.utilizador = null
      this.$router.push({ name: 'login' })
    },
  },
}
</script>

<style>
body {
  font-family: sans-serif;
  margin: 0 20px;
}
nav {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 0;
  border-bottom: 1px solid #ccc;
  margin-bottom: 16px;
}
nav a.router-link-exact-active {
  font-weight: bold;
}
.utilizador {
  margin-left: auto;
}
.erro {
  color: #c0392b;
  font-size: 0.9em;
}
.sucesso {
  color: #27ae60;
}
</style>
