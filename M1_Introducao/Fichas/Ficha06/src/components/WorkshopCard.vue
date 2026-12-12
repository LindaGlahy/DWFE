<template>
  <div class="workshop-card">
    <strong>{{ workshop.titulo }}</strong>
    <p>{{ workshop.preco }} €</p>
    <button :disabled="inscrito" @click="$emit('inscrever', workshop.id)">
      {{ inscrito ? 'Inscrito' : 'Inscrever' }}
    </button>
  </div>
</template>

<script>
export default {
  props: {
    workshop: {
      type: Object,
      required: true,
    },
    inscrito: {
      type: Boolean,
      default: false,
    },
  },
  emits: ['inscrever'],
}
</script>

<style>
.workshop-card {
  display: inline-block;
  border: 1px solid #ccc;
  border-radius: 6px;
  padding: 10px;
  margin: 0 8px 8px 0;
  width: 170px;
}
</style>
