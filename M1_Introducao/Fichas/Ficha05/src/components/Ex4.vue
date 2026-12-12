<template>
  <input type="text" @keyup.enter="copiar($event)" @keyup.esc="limpar($event)" />
  <p>Mensagem: {{ mensagem }}</p>

  <!-- 3. Apenas Ctrl + clique, sem Alt, Shift ou Meta -->
  <button @click.ctrl.exact="cliquesCtrl++">Ctrl + clique</button>
  <p>Ações Ctrl + clique: {{ cliquesCtrl }}</p>

  <!-- 4 e 5. Zona que responde aos botões do rato -->
  <div
    class="zona"
    @click.left="botaoRato = 'Botão esquerdo'"
    @contextmenu.right.prevent="botaoRato = 'Botão direito'"
    @mouseup.middle="botaoRato = 'Botão central'"
  >
    Clique aqui com qualquer botão do rato
  </div>
  <p>{{ botaoRato }}</p>
</template>

<script>
export default {
  data() {
    return {
      mensagem: '',
      cliquesCtrl: 0,
      botaoRato: '',
    }
  },
  methods: {
    copiar(event) {
      // Texto obtido através do objeto do evento
      this.mensagem = event.target.value
    },
    limpar(event) {
      event.target.value = ''
      this.mensagem = ''
    },
  },
}
</script>

<style>
.zona {
  border: 2px dashed #42b883;
  padding: 30px;
  text-align: center;
  user-select: none;
}
</style>
