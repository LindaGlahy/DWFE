<template>
  <div class="cartao cartao-atividade">
    <div class="topo">
      <OdsIcone :odsId="atividade.odsId" :tamanho="48" />
      <div>
        <h3 @click="aberto = !aberto">{{ atividade.titulo }}</h3>
        <span class="etiqueta">ODS {{ atividade.odsId }}</span>
        <span class="etiqueta">{{ atividade.minutos }} min</span>
        <span v-if="atividade.casa" class="etiqueta">Em casa</span>
        <span v-if="!atividade.custo" class="etiqueta">Sem custos</span>
      </div>
    </div>
    <!-- A descrição só aparece quando se abre o card -->
    <p v-if="aberto" class="secundario-texto">{{ atividade.descricao }}</p>
    <button v-else class="ver-mais" @click="aberto = true">Ver descrição</button>
    <!-- Botões enviados pela página que usa o cartão -->
    <div class="botoes">
      <slot></slot>
    </div>
  </div>
</template>

<script>
// Cartão de uma atividade do catálogo (os botões vêm pelo slot)
import OdsIcone from './OdsIcone.vue'

export default {
  components: { OdsIcone },
  props: {
    atividade: { type: Object, required: true },
  },
  data() {
    return {
      // A descrição começa escondida
      aberto: false,
    }
  },
}
</script>

<style scoped>
.topo {
  display: flex;
  gap: 12px;
  align-items: flex-start;
}

h3 {
  margin: 0 0 6px;
  font-size: 1.1rem;
  cursor: pointer;
}

.ver-mais {
  background: none;
  color: var(--marca-texto);
  padding: 4px 0;
  font-weight: normal;
  text-decoration: underline;
}

.ver-mais:hover {
  background: none;
}
</style>
