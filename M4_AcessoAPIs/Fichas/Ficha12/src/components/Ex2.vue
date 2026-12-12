<template>
  <form @submit.prevent="pesquisar">
    <input type="text" v-model="nome" placeholder="Nome do Pokémon" />
    <button type="submit">Pesquisar</button>
  </form>
  <p v-if="erro" class="erro">{{ erro }}</p>
  <div v-if="pokemon">
    <img :src="pokemon.sprites.front_default" :alt="pokemon.name" />
    <p>Id: {{ pokemon.id }}</p>
    <p>Nome: {{ pokemon.name }}</p>
    <p>Altura: {{ pokemon.height / 10 }} m</p>
  </div>
</template>

<script>
import { get } from '@/api/api.js'

const POKE_API_BASE_URL = 'https://pokeapi.co/api/v2'

export default {
  data() {
    return {
      nome: '',
      pokemon: null,
      erro: '',
    }
  },
  methods: {
    async pesquisar() {
      const nome = this.nome.trim().toLowerCase()
      try {
        this.erro = ''
        this.pokemon = await get(POKE_API_BASE_URL, `pokemon/${nome}`)
      } catch (error) {
        // Limpa o resultado anterior e mostra uma mensagem
        this.pokemon = null
        this.erro = `Não foi encontrado nenhum Pokémon com o nome "${this.nome.trim()}".`
      }
    },
  },
}
</script>
