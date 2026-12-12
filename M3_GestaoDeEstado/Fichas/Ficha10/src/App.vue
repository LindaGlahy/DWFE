<template>
  <header>
    <nav>
      <template v-if="users.autenticado">
        <RouterLink to="/games">Catálogo</RouterLink>
        <RouterLink v-if="users.eAdmin" to="/admin">Administração</RouterLink>
      </template>
      <div class="sessao">
        <template v-if="users.autenticado">
          <span>{{ users.utilizadorAtual.nome }}</span>
          <button @click="logout">Logout</button>
        </template>
        <RouterLink v-else to="/login">Login</RouterLink>
      </div>
    </nav>
  </header>

  <main>
    <RouterView />
  </main>
</template>

<script>
import { RouterLink, RouterView } from 'vue-router'
import { useUsersStore } from '@/stores/users'

export default {
  components: { RouterLink, RouterView },
  data() {
    return {
      users: useUsersStore(),
    }
  },
  methods: {
    logout() {
      this.users.logout()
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
.sessao {
  margin-left: auto;
  display: flex;
  gap: 10px;
  align-items: center;
}
.erro {
  color: #c0392b;
}
.sucesso {
  color: #27ae60;
}
.estado {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 10px;
  font-size: 0.85em;
  background: #eee;
}
</style>
