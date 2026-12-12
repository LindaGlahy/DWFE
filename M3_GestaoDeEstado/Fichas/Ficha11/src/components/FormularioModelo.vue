<template>
  <form class="formulario" @submit.prevent="guardar">
    <h2>{{ modelo ? 'Editar modelo' : 'Novo modelo' }}</h2>
    <label>Nome <input type="text" v-model="nome" /></label>
    <label>Versão <input type="text" v-model="versao" /></label>
    <label>Descrição <input type="text" v-model="descricao" /></label>
    <label>Tokens <input type="number" v-model.number="tokens" /></label>
    <label>Threshold <input type="number" v-model.number="threshold" /></label>
    <div>
      <button type="submit">{{ modelo ? 'Guardar' : 'Adicionar' }}</button>
      <button v-if="modelo" type="button" @click="cancelar">Cancelar</button>
    </div>
  </form>
</template>

<script>
import { useModelsStore } from '@/stores/models'

export default {
  props: {
    // Modelo em edição (null quando se está a criar um novo)
    modelo: {
      type: Object,
      default: null,
    },
  },
  emits: ['terminar'],
  data() {
    return {
      store: useModelsStore(),
      nome: '',
      versao: '',
      descricao: '',
      tokens: '',
      threshold: '',
    }
  },
  watch: {
    modelo(novo) {
      if (novo) {
        this.nome = novo.nome
        this.versao = novo.versao
        this.descricao = novo.descricao
        this.tokens = novo.tokens
        this.threshold = novo.threshold
      } else {
        this.limpar()
      }
    },
  },
  methods: {
    guardar() {
      const dados = {
        nome: this.nome,
        versao: this.versao,
        descricao: this.descricao,
        tokens: this.tokens,
        threshold: this.threshold,
      }
      try {
        if (this.modelo) {
          this.store.editarModelo(this.modelo.id, dados)
        } else {
          this.store.adicionarModelo(dados)
        }
        this.limpar()
        this.$emit('terminar')
      } catch (error) {
        this.store.registarLog('erro', error.message)
      }
    },
    limpar() {
      this.nome = ''
      this.versao = ''
      this.descricao = ''
      this.tokens = ''
      this.threshold = ''
    },
    cancelar() {
      this.limpar()
      this.$emit('terminar')
    },
  },
}
</script>

<style>
.formulario {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: end;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
}
.formulario h2 {
  width: 100%;
  margin: 0;
  font-size: 1.1em;
}
.formulario label {
  display: flex;
  flex-direction: column;
  font-size: 0.9em;
}
</style>
