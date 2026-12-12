<template>
  <h1>Administração</h1>

  <h2>Adicionar jogo</h2>
  <form novalidate @submit.prevent="adicionar">
    <p>
      <label for="adm-nome">Nome</label><br />
      <input id="adm-nome" type="text" v-model.trim="nome" />
    </p>
    <p>
      <label for="adm-genero">Género</label><br />
      <input id="adm-genero" type="text" v-model.trim="genero" />
    </p>
    <p>
      <label for="adm-ano">Ano</label><br />
      <input id="adm-ano" type="number" v-model.number="ano" />
    </p>
    <p>
      <label for="adm-capa">URL da capa</label><br />
      <input id="adm-capa" type="url" v-model.trim="capa" />
    </p>
    <p>
      <label for="adm-sinopse">Sinopse</label><br />
      <textarea id="adm-sinopse" v-model.trim="sinopse"></textarea>
    </p>
    <button type="submit">Adicionar</button>
  </form>
  <p v-if="mensagem" :class="tipoMensagem">{{ mensagem }}</p>

  <h2>Jogos ({{ games.jogos.length }})</h2>
  <p v-if="games.jogos.length === 0">Não existem jogos.</p>
  <ul>
    <li v-for="jogo in games.jogos" :key="jogo.id">
      {{ jogo.nome }} ({{ jogo.genero }}, {{ jogo.ano }})
      <button @click="remover(jogo.id)">Remover</button>
    </li>
  </ul>
</template>

<script>
import { useGamesStore } from '@/stores/games'

export default {
  data() {
    return {
      games: useGamesStore(),
      nome: '',
      genero: '',
      ano: '',
      capa: '',
      sinopse: '',
      mensagem: '',
      tipoMensagem: '',
    }
  },
  async created() {
    try {
      await this.games.carregarJogos()
    } catch (error) {
      this.mostrar(error.message, 'erro')
    }
  },
  methods: {
    mostrar(mensagem, tipo) {
      this.mensagem = mensagem
      this.tipoMensagem = tipo
    },
    adicionar() {
      if (!this.nome || !this.genero || !this.capa || !this.sinopse || this.ano === '') {
        this.mostrar('Preencha todos os campos.', 'erro')
        return
      }
      if (this.ano % 1 !== 0 || this.ano <= 0) {
        this.mostrar('O ano deve ser um número inteiro positivo.', 'erro')
        return
      }
      try {
        this.games.adicionarJogo({
          nome: this.nome,
          genero: this.genero,
          ano: this.ano,
          capa: this.capa,
          sinopse: this.sinopse,
        })
        this.nome = ''
        this.genero = ''
        this.ano = ''
        this.capa = ''
        this.sinopse = ''
        this.mostrar('Jogo adicionado.', 'sucesso')
      } catch (error) {
        this.mostrar(error.message, 'erro')
      }
    },
    remover(id) {
      try {
        this.games.removerJogo(id)
        this.mostrar('Jogo removido.', 'sucesso')
      } catch (error) {
        this.mostrar(error.message, 'erro')
      }
    },
  },
}
</script>
