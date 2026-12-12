<template>
  <CaixaSecao>
    <template #cabecalho><h3>Catálogo de workshops</h3></template>
    <WorkshopCard
      v-for="workshop in workshops"
      :key="workshop.id"
      :workshop="workshop"
      :inscrito="estaInscrito(workshop.id)"
      @inscrever="inscrever"
    />
  </CaixaSecao>

  <CaixaSecao>
    <template #cabecalho><h3>As minhas inscrições</h3></template>
    <ResumoInscricoes :inscricoes="inscricoes" @cancelar="cancelar" />
    <template #rodape>
      <button @click="limparInscricoes">Limpar inscrições</button>
    </template>
  </CaixaSecao>
</template>

<script>
import WorkshopCard from './WorkshopCard.vue'
import ResumoInscricoes from './ResumoInscricoes.vue'
import CaixaSecao from './CaixaSecao.vue'

export default {
  components: { WorkshopCard, ResumoInscricoes, CaixaSecao },
  data() {
    return {
      workshops: [
        { id: 1, titulo: 'Introdução ao Vue', preco: 25 },
        { id: 2, titulo: 'Eventos e formulários', preco: 30 },
        { id: 3, titulo: 'Interfaces com Vue', preco: 40 },
      ],
      inscricoes: [],
    }
  },
  methods: {
    estaInscrito(id) {
      return this.inscricoes.some((inscricao) => inscricao.id === id)
    },
    inscrever(id) {
      const workshop = this.workshops.find((w) => w.id === id)
      if (workshop && !this.estaInscrito(id)) {
        this.inscricoes.push({ id: workshop.id, titulo: workshop.titulo })
      }
    },
    cancelar(id) {
      this.inscricoes = this.inscricoes.filter((inscricao) => inscricao.id !== id)
    },
    limparInscricoes() {
      this.inscricoes = []
    },
  },
}
</script>
