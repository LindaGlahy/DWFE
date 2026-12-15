<template>
  <header class="topo">
    <span class="etiqueta etiqueta-ip saldo">{{ legacy.saldoIP }} IP</span>
    <!-- Conta da sessão e saída -->
    <span class="secundario-texto">{{ email }}</span>
    <button class="secundario" @click="sair">Terminar sessão</button>
  </header>
</template>

<script>
// Topo da página: saldo de IP, conta da sessão e botão para terminar a sessão
import { useLegacyStore } from '../stores/legacy'
import { terminarSessao } from '../services/contas'

export default {
  props: {
    email: { type: String, required: true },
  },
  data() {
    return {
      legacy: useLegacyStore(),
    }
  },
  methods: {
    // Termina a sessão e volta à página Entrar
    sair() {
      terminarSessao()
      this.$router.push({ name: 'entrar' })
    },
  },
}
</script>

<style scoped>
.topo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  max-width: 900px;
  margin: 0 auto;
  padding: 12px 16px;
}

.saldo {
  margin-right: auto;
  font-size: 1rem;
}
</style>
