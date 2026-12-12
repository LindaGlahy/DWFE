<template>
  <h1>Login</h1>
  <form @submit.prevent="entrar">
    <p>
      <label for="utilizador">Utilizador</label><br />
      <input id="utilizador" type="text" v-model.trim="utilizador" />
    </p>
    <p>
      <label for="password">Palavra-passe</label><br />
      <input id="password" type="password" v-model="password" />
    </p>
    <p v-if="erro" class="erro">{{ erro }}</p>
    <button type="submit">Entrar</button>
  </form>
</template>

<script>
import { useUsersStore } from '@/stores/users'

export default {
  data() {
    return {
      users: useUsersStore(),
      // Campos do formulário no data local do componente
      utilizador: '',
      password: '',
      erro: '',
    }
  },
  methods: {
    entrar() {
      if (this.users.login(this.utilizador, this.password)) {
        this.$router.push({ name: 'catalogo' })
      } else {
        this.erro = 'Credenciais inválidas.'
      }
    },
  },
}
</script>
