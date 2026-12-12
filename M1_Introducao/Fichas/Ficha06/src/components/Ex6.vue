<template>
  <PainelMensagem titulo="Aviso">
    <p>As inscrições terminam na próxima sexta-feira.</p>
  </PainelMensagem>

  <PainelMensagem titulo="Estado" />

  <PainelMensagem titulo="Contador">
    <button @click="contador++">Incrementar</button>
    <p>Valor do contador: {{ contador }}</p>
  </PainelMensagem>
</template>

<script>
import PainelMensagem from './PainelMensagem.vue'

export default {
  components: { PainelMensagem },
  data() {
    return {
      contador: 0,
    }
  },
}
</script>
