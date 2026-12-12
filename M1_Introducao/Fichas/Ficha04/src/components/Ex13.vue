<template>
  <h3>Alunos aprovados</h3>
  <p v-for="aluno in aprovados" :key="aluno.nome">{{ aluno.nome }} — {{ aluno.nota }}</p>

  <!-- Extra -->
  <h3>Todos os alunos</h3>
  <p v-for="aluno in alunos" :key="aluno.nome">
    {{ aluno.nome }} — {{ aluno.nota }}
    <span v-if="aluno.nota >= 10">🟢 Aprovado</span>
    <span v-else>🔴 Reprovado</span>
  </p>
</template>

<script>
export default {
  data() {
    return {
      alunos: [
        { nome: 'Ana', nota: 15 },
        { nome: 'João', nota: 9 },
        { nome: 'Maria', nota: 17 },
        { nome: 'Pedro', nota: 12 },
        { nome: 'Rita', nota: 7 },
      ],
    }
  },
  computed: {
    // Computed que devolve uma versão filtrada do array, sem alterar os dados originais
    aprovados() {
      return this.alunos.filter((aluno) => aluno.nota >= 10)
    },
  },
}
</script>
