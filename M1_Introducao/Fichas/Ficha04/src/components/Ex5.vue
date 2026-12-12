<template>
  <button @click="mostrarDescricao = !mostrarDescricao">
    {{ mostrarDescricao ? 'Esconder' : 'Mostrar' }} descrição
  </button>
  <button @click="mostrarTecnica = !mostrarTecnica">
    {{ mostrarTecnica ? 'Esconder' : 'Mostrar' }} informação técnica
  </button>

  <!-- v-if: a secção é removida/inserida no DOM -->
  <section v-if="mostrarDescricao">
    <h3>Descrição do produto</h3>
    <p>Portátil leve, ideal para estudantes e para trabalhar em mobilidade.</p>
  </section>

  <!-- v-show: a secção está sempre no DOM, apenas muda o display (CSS) -->
  <section v-show="mostrarTecnica">
    <h3>Informação técnica</h3>
    <p>Processador de 8 núcleos, 16 GB de RAM, SSD de 512 GB.</p>
  </section>
</template>

<script>
export default {
  data() {
    return {
      mostrarDescricao: true,
      mostrarTecnica: true,
    }
  },
}
</script>
