<template>
  <div class="notificacoes">
    <div
      v-for="notificacao in notificacoes.lista"
      :key="notificacao.id"
      :class="['notificacao', notificacao.tipo]"
      role="status"
      @click="notificacoes.fechar(notificacao.id)"
    >
      <span v-if="notificacao.tipo === 'erro'">⚠️</span>
      <span v-else>✓</span>
      {{ notificacao.texto }}
    </div>
  </div>
</template>

<script>
import { useNotificacoesStore } from '../stores/notificacoes'

export default {
  data() {
    return {
      notificacoes: useNotificacoesStore(),
    }
  },
}
</script>

<style scoped>
.notificacoes {
  position: fixed;
  top: 16px;
  right: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 340px;
  z-index: 30;
}

.notificacao {
  padding: 12px 16px;
  border-radius: var(--raio);
  box-shadow: 0 4px 12px rgba(15, 24, 43, 0.2);
  cursor: pointer;
  animation: entrar 0.3s ease-out;
}

.sucesso {
  background: var(--marca-subtil);
  color: var(--marca-hover);
  border-left: 4px solid var(--marca);
}

.erro {
  background: var(--erro-subtil);
  color: var(--erro);
  border-left: 4px solid var(--erro);
}

@keyframes entrar {
  from {
    opacity: 0;
    transform: translateX(40px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
</style>
