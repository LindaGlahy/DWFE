<template>
  <header class="topo">
    <span class="etiqueta etiqueta-ip saldo">{{ legacy.saldoIP }} IP</span>
    <!-- No protótipo, os prazos de 7, 14 e 30 dias e as cartas são vistos avançando a data -->
    <details class="simulador">
      <summary>Hoje: {{ formatarData(legacy.hoje) }}</summary>
      <p class="secundario-texto">Simular a passagem do tempo:</p>
      <div class="botoes">
        <button class="secundario" @click="avancar(1)">+1 dia</button>
        <button class="secundario" @click="avancar(7)">+7 dias</button>
        <button class="secundario" @click="avancar(30)">+30 dias</button>
        <button class="secundario" @click="irParaDia1">Dia 1 do mês seguinte</button>
        <button class="secundario" @click="irParaAnoNovo">1 de janeiro</button>
        <button class="secundario" @click="irPara('2030-12-31')">31/12/2030</button>
      </div>
    </details>
  </header>
</template>

<script>
// Topo da página: saldo de IP e simulador de data
import { useLegacyStore } from '../stores/legacy'
import { useNotificacoesStore } from '../stores/notificacoes'
import { formatarData } from '../utils/datas'

export default {
  data() {
    return {
      legacy: useLegacyStore(),
      notificacoes: useNotificacoesStore(),
    }
  },
  methods: {
    formatarData(data) {
      return formatarData(data)
    },
    // Avança alguns dias
    avancar(dias) {
      this.legacy.avancarDias(dias)
      this.notificacoes.sucesso('Hoje é ' + formatarData(this.legacy.hoje) + '.')
    },
    // Avança até uma data
    irPara(data) {
      this.legacy.irParaData(data)
      this.notificacoes.sucesso('Hoje é ' + formatarData(this.legacy.hoje) + '.')
    },
    // Avança até ao dia 1 do mês seguinte (dia das cartas)
    irParaDia1() {
      let ano = Number(this.legacy.hoje.slice(0, 4))
      let mes = Number(this.legacy.hoje.slice(5, 7)) + 1
      if (mes === 13) {
        mes = 1
        ano++
      }
      let textoMes = String(mes)
      if (mes < 10) textoMes = '0' + mes
      this.irPara(ano + '-' + textoMes + '-01')
    },
    // Avança até 1 de janeiro (carta de dezembro e legado)
    irParaAnoNovo() {
      const ano = Number(this.legacy.hoje.slice(0, 4)) + 1
      this.irPara(ano + '-01-01')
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

.simulador summary {
  cursor: pointer;
  font-size: 0.9rem;
}

.simulador[open] {
  width: 100%;
  background: var(--subtil);
  padding: 8px 12px;
  border-radius: var(--raio);
}
</style>
