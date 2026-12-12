<template>
  <div class="cartao">
    <img :src="imagem" :alt="'Fotografia de ' + nome" />
    <h3>{{ nome }}</h3>
    <p>{{ siglaCurso() }} — {{ ano }}.º ano</p>

    <button @click.prevent="mostrarEmail = !mostrarEmail">
      {{ mostrarEmail ? 'Ocultar email' : 'Mostrar email' }}
    </button>
    <p v-if="mostrarEmail">{{ email }}</p>

    <p v-if="ativo" class="estado ativo">● Estudante ativo</p>
    <p v-else class="estado inativo">○ Estudante inativo</p>

    <!-- Desafio final -->
    <button v-on:click="alterarEstado">Alterar estado</button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      nome: 'Ana Silva',
      curso: 'Tecnologias e Desenvolvimento Web',
      ano: 1,
      email: 'ana@example.com',
      imagem: 'https://picsum.photos/150',
      ativo: true,
      mostrarEmail: false,
    }
  },
  methods: {
    siglaCurso() {
      // "Tecnologias e Desenvolvimento Web" -> "TDW" (ignora palavras pequenas como "e")
      return this.curso
        .split(' ')
        .filter((palavra) => palavra.length > 1)
        .map((palavra) => palavra[0])
        .join('')
    },
    alterarEstado() {
      this.ativo = !this.ativo
    },
  },
}
</script>

<style>
.cartao {
  width: 260px;
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 16px;
  text-align: center;
}
.cartao img {
  border-radius: 50%;
}
.estado.ativo {
  color: green;
}
.estado.inativo {
  color: gray;
}
</style>
