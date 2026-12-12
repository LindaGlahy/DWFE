<template>
  <div v-if="workshop">
    <h1>{{ workshop.titulo }}</h1>
    <p>Vagas: {{ workshop.vagas }}</p>

    <nav class="sub-menu">
      <RouterLink :to="{ name: 'workshop-resumo', params: { id: workshop.id } }">Resumo</RouterLink>
      <RouterLink :to="{ name: 'workshop-programa', params: { id: workshop.id } }">Programa</RouterLink>
      <RouterLink :to="{ name: 'workshop-formadores', params: { id: workshop.id } }">
        Formadores
      </RouterLink>
    </nav>

    <!-- Segundo nível de RouterView: aqui aparecem as rotas filhas -->
    <RouterView />
  </div>
  <div v-else>
    <h1>Workshop não encontrado</h1>
    <RouterLink to="/workshops">Voltar ao catálogo</RouterLink>
  </div>

  <p>
    Outros workshops:
    <RouterLink to="/workshops/1">Workshop 1</RouterLink> |
    <RouterLink to="/workshops/2">Workshop 2</RouterLink>
  </p>
  <p>
    <button @click="voltar">Voltar</button>
    <button @click="substituirPorInicio">Substituir por início</button>
  </p>
</template>

<script>
import { workshops } from '../data/workshops.js'

/*
  Exercício 2: ao passar de /workshops/1 para /workshops/2 o Vue Router reutiliza a mesma
  instância de WorkshopView. Como o componente não é criado de novo, o mounted não volta a
  ser executado e não acompanha a mudança do parâmetro. A computed (que depende de
  $route.params.id) e o watch reagem sempre que o parâmetro muda.

  Exercício 4: os caminhos das rotas filhas não começam por / porque são relativos ao
  caminho do pai (/workshops/:id). Um caminho começado por / seria tratado como absoluto
  (a partir da raiz). O primeiro RouterView está em App.vue (mostra WorkshopView) e o
  segundo está dentro de WorkshopView (mostra Resumo, Programa ou Formadores).

  Exercício 5: push acrescenta uma nova entrada ao histórico; replace substitui a entrada
  atual. Na sequência início -> catálogo -> detalhe -> substituir por início, a entrada do
  detalhe é trocada pelo início, por isso o botão Anterior volta ao catálogo.
*/
export default {
  computed: {
    workshop() {
      const id = Number(this.$route.params.id)
      return workshops.find((workshop) => workshop.id === id)
    },
  },
  watch: {
    '$route.params.id'(novoId) {
      if (novoId !== undefined) {
        console.log('Novo id:', novoId)
      }
    },
  },
  methods: {
    voltar() {
      this.$router.go(-1)
    },
    substituirPorInicio() {
      this.$router.replace({ name: 'inicio' })
    },
  },
}
</script>

<style>
.sub-menu {
  border-bottom: none;
  padding-bottom: 0;
}
</style>
