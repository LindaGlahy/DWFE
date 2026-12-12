<template>
  <h1>Inscrição</h1>
  <p>
    <label for="nome-inscricao">Nome: </label>
    <input id="nome-inscricao" type="text" v-model="nome" @input="alterado = true" />
    <button @click="guardar">Guardar</button>
  </p>
  <p v-if="guardado">Inscrição guardada.</p>
  <button @click="sair">Sair</button>
</template>

<script>
export default {
  data() {
    return {
      nome: '',
      alterado: false,
      guardado: false,
    }
  },
  methods: {
    guardar() {
      this.alterado = false
      this.guardado = true
    },
    sair() {
      sessionStorage.removeItem('autenticado')
      this.$router.push({ name: 'inicio' })
    },
  },
  beforeRouteLeave() {
    if (this.alterado) {
      const sair = window.confirm('Existem alterações por guardar. Pretende mesmo sair?')
      if (!sair) {
        return false
      }
    }
  },
}
</script>
