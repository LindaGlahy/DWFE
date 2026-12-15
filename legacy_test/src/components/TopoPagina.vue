<template>
  <header class="topo">
    <span class="etiqueta etiqueta-ip saldo">{{ legacy.saldoIP }} IP</span>
    <!-- ⚠ Só na conta de teste: o dia em que o jogo está (o tempo pode ter sido avançado) -->
    <span v-if="legacy.tempoSimulado" class="etiqueta">Conta de teste · Hoje: {{ formatarData(legacy.hoje) }}</span>
  </header>
</template>

<script>
// Topo da página: saldo de IP e, na conta de teste, a data do jogo
import { useLegacyStore } from '../stores/legacy'
import { formatarData } from '../utils/datas'

export default {
  data() {
    return {
      legacy: useLegacyStore(),
    }
  },
  methods: {
    // '2027-01-14' -> '14/01/2027'
    formatarData(data) {
      return formatarData(data)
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
