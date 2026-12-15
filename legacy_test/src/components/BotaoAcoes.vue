<template>
  <div class="acoes">
    <!-- Menu com as ações rápidas (e o botão da conta de teste) -->
    <div v-if="menuAberto" class="menu">
      <RouterLink class="botao" :to="{ name: 'atividades' }" @click="menuAberto = false">Registar ação</RouterLink>
      <RouterLink class="botao" :to="{ name: 'sorteio' }" @click="menuAberto = false">Sortear atividade ({{ custos.sorteio }} IP)</RouterLink>
      <RouterLink class="botao" :to="{ name: 'eventos' }" @click="menuAberto = false">Código de evento</RouterLink>
      <!-- Só para a conta de teste: avança o tempo para se verem os prazos e as cartas -->
      <button v-if="legacy.tempoSimulado" class="teste" @click="avancarTempo">Avançar {{ diasAvanco }} dias</button>
    </div>
    <button
      class="mais"
      :class="{ aberto: menuAberto }"
      :aria-label="menuAberto ? 'Fechar ações rápidas' : 'Abrir ações rápidas'"
      @click="menuAberto = !menuAberto"
    >
      <img :src="base + 'icons/plus.svg'" alt="" />
    </button>
  </div>
</template>

<script>
// Botão +: ações rápidas, sempre no canto inferior direito
import { CUSTOS } from '../utils/regras'
import { DIAS_AVANCO_TESTE } from '../services/contas'
import { useLegacyStore } from '../stores/legacy'
import { useNotificacoesStore } from '../stores/notificacoes'
import { formatarData } from '../utils/datas'

export default {
  data() {
    return {
      // O menu começa fechado
      menuAberto: false,
      base: import.meta.env.BASE_URL,
      custos: CUSTOS,
      diasAvanco: DIAS_AVANCO_TESTE,
      legacy: useLegacyStore(),
      notificacoes: useNotificacoesStore(),
    }
  },
  methods: {
    // ⚠ Especial: avança a data do jogo (só a conta de teste vê este botão)
    avancarTempo() {
      this.menuAberto = false
      try {
        this.legacy.avancarTempoTeste(this.diasAvanco)
        this.notificacoes.sucesso('Avançaste ' + this.diasAvanco + ' dias. Hoje é ' + formatarData(this.legacy.hoje) + '.')
      } catch (erro) {
        this.notificacoes.erro(erro.message)
      }
    },
  },
}
</script>

<style scoped>
.acoes {
  position: fixed;
  right: 24px;
  bottom: 24px;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 12px;
  z-index: 15;
}

.menu {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
}

.menu .botao,
.menu .teste {
  box-shadow: 0 4px 12px rgba(15, 24, 43, 0.2);
}

/* Botão da conta de teste: outra cor, para não se confundir com as ações do jogo */
.menu .teste {
  background: var(--ip);
  color: var(--escuro);
}

/* O fundo fica amarelo nos dois temas; ao passar o rato, o texto fica sublinhado */
.menu .teste:hover {
  background: var(--ip);
  text-decoration: underline;
}

.mais {
  width: 60px;
  height: 60px;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(15, 24, 43, 0.3);
}

.mais img {
  width: 28px;
  height: 28px;
  transition: transform 0.2s;
}

/* Com o menu aberto, o + roda e fica um × */
.mais.aberto img {
  transform: rotate(45deg);
}
</style>
