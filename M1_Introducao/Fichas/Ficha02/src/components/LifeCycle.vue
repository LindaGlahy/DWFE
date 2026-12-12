<template>
  <p id="mensagem">{{ message }}</p>
</template>

<script>
export default {
  data() {
    return {
      message: 'Olá, Vue!',
    }
  },
  beforeCreate() {
    console.log('beforeCreate:', this.message)
  },
  created() {
    console.log('created:', this.message)
    const elemento = document.querySelector('#mensagem')
    console.log('Elemento (created):', elemento)
  },
  beforeMount() {
    console.log('beforeMount:', this.message)
  },
  mounted() {
    console.log('mounted:', this.message)
    const elemento = document.querySelector('#mensagem')
    console.log('Elemento (mounted):', elemento)
  },
  // Desafio final
  beforeUpdate() {
    console.log('beforeUpdate')
  },
  updated() {
    console.log('updated')
  },
}

/*
  1. Observar a criação do componente
  a) Ordem de execução: beforeCreate -> created -> beforeMount -> mounted.
  b) Em beforeCreate o valor de message ainda não está disponível (aparece undefined),
     porque o data() ainda não foi inicializado.
  c) Em created, beforeMount e mounted já é possível aceder a message.

  2. Experimentar o acesso ao DOM
  a) O elemento <p> só está disponível no DOM em mounted.
  b) Em created a instância já foi inicializada (data disponível), mas o template ainda
     não foi renderizado nem inserido no DOM. Por isso querySelector devolve null.

  Tabela:
  | Ciclo de vida | data() disponível? | DOM disponível? |
  |---------------|--------------------|-----------------|
  | beforeCreate  | Não                | Não             |
  | created       | Sim                | Não             |
  | beforeMount   | Sim                | Não             |
  | mounted       | Sim                | Sim             |

  Questão final: quando uma propriedade reativa é alterada (por exemplo no Vue DevTools),
  são executados beforeUpdate (antes de o DOM ser atualizado) e updated (depois de o DOM
  ser atualizado).
*/
</script>
