<template>
  <h1>Workshops</h1>
  <p>Consulte os workshops disponíveis.</p>
  <ul>
    <li v-for="workshop in workshops" :key="workshop.id">
      <RouterLink :to="{ name: 'workshop-resumo', params: { id: workshop.id } }">
        {{ workshop.titulo }}
      </RouterLink>
    </li>
  </ul>

  <!-- Exercício 5: navegação programática -->
  <p>
    <label for="id-workshop">Id do workshop: </label>
    <input id="id-workshop" type="number" v-model.number="idPesquisa" />
    <button @click="abrir">Abrir</button>
  </p>
  <p v-if="mensagem">{{ mensagem }}</p>
</template>

<script>
import { workshops } from '../data/workshops.js'

export default {
  data() {
    return {
      workshops,
      idPesquisa: '',
      mensagem: '',
    }
  },
  methods: {
    abrir() {
      const existe = this.workshops.some((workshop) => workshop.id === this.idPesquisa)
      if (existe) {
        this.mensagem = ''
        this.$router.push({ name: 'workshop-resumo', params: { id: this.idPesquisa } })
      } else {
        this.mensagem = 'Não existe nenhum workshop com esse id.'
      }
    },
  },
}
</script>
