<template>
  <div class="acoes">
    <!-- Menu com as três ações -->
    <div v-if="menuAberto" class="menu">
      <RouterLink class="botao" :to="{ name: 'atividades' }" @click="menuAberto = false">Registar ação</RouterLink>
      <RouterLink class="botao" :to="{ name: 'sorteio' }" @click="menuAberto = false">Sortear atividade ({{ custos.sorteio }} IP)</RouterLink>
      <RouterLink class="botao" :to="{ name: 'eventos' }" @click="menuAberto = false">Código de evento</RouterLink>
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

export default {
  data() {
    return {
      // O menu começa fechado
      menuAberto: false,
      base: import.meta.env.BASE_URL,
      custos: CUSTOS,
    }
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

.menu .botao {
  box-shadow: 0 4px 12px rgba(15, 24, 43, 0.2);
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
