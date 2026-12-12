<template>
  <div>
    <button :disabled="quantidade === 1" @click="$emit('alterar-quantidade', -1)">-</button>
    <span class="quantidade">{{ quantidade }}</span>
    <button @click="aumentar">+</button>
  </div>
</template>

<script>
export default {
  props: {
    quantidade: {
      type: Number,
      required: true,
    },
  },
  emits: ['alterar-quantidade'],
  methods: {
    aumentar() {
      this.$emit('alterar-quantidade', 1)
    },
  },
}
</script>

<style>
.quantidade {
  display: inline-block;
  min-width: 30px;
  text-align: center;
}
</style>
