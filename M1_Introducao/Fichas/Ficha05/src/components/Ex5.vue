<template>
  <form @submit.prevent>
    <p>
      <label for="nome">Nome</label><br />
      <input id="nome" type="text" v-model="nome" />
    </p>
    <p>
      <label for="apresentacao">Apresentação</label><br />
      <textarea id="apresentacao" v-model="apresentacao"></textarea>
    </p>
    <p>
      <input id="novidades" type="checkbox" v-model="novidades" />
      <label for="novidades">Receber novidades</label>
    </p>
    <p>
      Interesses:
      <input id="i-vue" type="checkbox" value="Vue" v-model="interesses" />
      <label for="i-vue">Vue</label>
      <input id="i-js" type="checkbox" value="JavaScript" v-model="interesses" />
      <label for="i-js">JavaScript</label>
      <input id="i-css" type="checkbox" value="CSS" v-model="interesses" />
      <label for="i-css">CSS</label>
    </p>
    <p>
      Modalidade:
      <input id="presencial" type="radio" value="Presencial" v-model="modalidade" />
      <label for="presencial">Presencial</label>
      <input id="online" type="radio" value="Online" v-model="modalidade" />
      <label for="online">Online</label>
    </p>
    <button type="button" @click="reporPerfil">Repor perfil</button>
  </form>

  <h3>Resumo</h3>
  <p>Nome: {{ nome }}</p>
  <p>Apresentação: {{ apresentacao }}</p>
  <p>Receber novidades: {{ novidades ? 'Sim' : 'Não' }}</p>
  <p>
    Interesses:
    <span v-if="interesses.length > 0">{{ interesses.join(', ') }}</span>
    <span v-else>Sem interesses selecionados</span>
  </p>
  <p>Modalidade: {{ modalidade }}</p>
</template>

<script>
export default {
  data() {
    return {
      nome: 'Ana',
      apresentacao: 'Estudante de desenvolvimento Web',
      novidades: false,
      interesses: ['Vue'],
      modalidade: 'Online',
    }
  },
  methods: {
    reporPerfil() {
      this.nome = 'Ana'
      this.apresentacao = 'Estudante de desenvolvimento Web'
      this.novidades = false
      this.interesses = ['Vue']
      this.modalidade = 'Online'
    },
  },
}
</script>
