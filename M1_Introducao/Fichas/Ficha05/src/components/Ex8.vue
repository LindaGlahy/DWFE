<template>
  <form @submit.prevent="inscrever">
    <p>
      <label for="ins-nome">Nome</label><br />
      <input id="ins-nome" ref="nome" type="text" v-model.trim="nome" />
    </p>
    <p>
      <label for="ins-email">Email</label><br />
      <!-- O formato do email é validado pelas restrições HTML (required + type="email") -->
      <input id="ins-email" type="email" required v-model.trim="email" />
    </p>
    <p>
      <label for="ins-workshop">Workshop</label><br />
      <select id="ins-workshop" ref="workshop" v-model="workshop">
        <option disabled :value="null">Selecione um workshop</option>
        <option v-for="w in workshops" :key="w.id" :value="w">{{ w.titulo }}</option>
      </select>
    </p>
    <p>
      Modalidade:
      <input id="ins-presencial" type="radio" value="Presencial" v-model="modalidade" />
      <label for="ins-presencial">Presencial</label>
      <input id="ins-online" type="radio" value="Online" v-model="modalidade" />
      <label for="ins-online">Online</label>
    </p>
    <p>
      Interesses:
      <input id="ins-vue" type="checkbox" value="Vue" v-model="interesses" />
      <label for="ins-vue">Vue</label>
      <input id="ins-js" type="checkbox" value="JavaScript" v-model="interesses" />
      <label for="ins-js">JavaScript</label>
      <input id="ins-css" type="checkbox" value="CSS" v-model="interesses" />
      <label for="ins-css">CSS</label>
    </p>
    <p>
      <input id="ins-condicoes" ref="condicoes" type="checkbox" v-model="condicoes" />
      <label for="ins-condicoes">Aceito as condições</label>
    </p>
    <p v-if="erro" class="erro">{{ erro }}</p>
    <button type="submit">Inscrever</button>
    <button type="button" @click="limpar">Limpar</button>
  </form>

  <h3>Inscrições</h3>
  <p v-if="inscricoes.length === 0">Ainda não existem inscrições.</p>
  <ul>
    <li v-for="inscricao in inscricoes" :key="inscricao.id">
      {{ inscricao.nome }} ({{ inscricao.email }}) — {{ inscricao.workshop.titulo }},
      {{ inscricao.modalidade }}
      <span v-if="inscricao.interesses.length > 0">— {{ inscricao.interesses.join(', ') }}</span>
      <button @click="remover(inscricao.id)">Remover</button>
    </li>
  </ul>
</template>

<script>
export default {
  data() {
    return {
      workshops: [
        { id: 1, titulo: 'Introdução ao Vue', preco: 25 },
        { id: 2, titulo: 'Eventos e formulários', preco: 30 },
        { id: 3, titulo: 'Interfaces com Vue', preco: 40 },
      ],
      nome: '',
      email: '',
      workshop: null,
      modalidade: 'Online',
      interesses: [],
      condicoes: false,
      erro: '',
      inscricoes: [],
      proximoId: 1,
    }
  },
  mounted() {
    this.$refs.nome.focus()
  },
  methods: {
    inscrever() {
      // Validação das regras que não são cobertas pelas restrições HTML
      if (this.nome.length < 3) {
        this.erro = 'O nome deve ter pelo menos três caracteres.'
        this.$refs.nome.focus()
        return
      }
      if (!this.workshop) {
        this.erro = 'Selecione um workshop.'
        this.$refs.workshop.focus()
        return
      }
      if (!this.condicoes) {
        this.erro = 'Tem de aceitar as condições.'
        this.$refs.condicoes.focus()
        return
      }

      this.inscricoes.push({
        id: this.proximoId++,
        nome: this.nome,
        email: this.email,
        workshop: this.workshop,
        modalidade: this.modalidade,
        // Cópia do array para que alterações no formulário não mudem esta inscrição
        interesses: this.interesses.slice(),
      })
      this.limpar()
    },
    limpar() {
      this.nome = ''
      this.email = ''
      this.workshop = null
      this.modalidade = 'Online'
      this.interesses = []
      this.condicoes = false
      this.erro = ''
      this.$refs.nome.focus()
    },
    remover(id) {
      this.inscricoes = this.inscricoes.filter((inscricao) => inscricao.id !== id)
    },
  },
}
</script>

<style>
.erro {
  color: red;
}
</style>
