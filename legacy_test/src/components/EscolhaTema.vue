<template>
  <!-- Opções do modo de cores; a escolha aplica-se logo -->
  <fieldset class="temas">
    <legend class="secundario-texto">Modo de cores</legend>
    <label v-for="(texto, valor) in nomesTemas" :key="valor" class="opcao">
      <input v-model="tema" type="radio" name="tema" :value="valor" /> {{ texto }}
    </label>
    <p class="secundario-texto">Automático segue a definição do teu dispositivo.</p>
  </fieldset>
</template>

<script>
// Componente EscolhaTema: escolher o modo claro, escuro ou automático (usado no onboarding e no Perfil)
import { useLegacyStore } from '../stores/legacy'
import { NOMES_TEMAS } from '../utils/textos'

export default {
  data() {
    return {
      legacy: useLegacyStore(),
      nomesTemas: NOMES_TEMAS,
    }
  },
  computed: {
    // Modo de cores: lê e muda o tema na store (computed com setter)
    tema: {
      get() {
        return this.legacy.tema
      },
      set(valor) {
        this.legacy.mudarTema(valor)
      },
    },
  },
}
</script>

<style scoped>
/* Sem a moldura do fieldset */
.temas {
  border: none;
  padding: 0;
  margin: 0;
}
</style>
