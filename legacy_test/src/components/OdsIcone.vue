<template>
  <img
    :src="caminho"
    :alt="'ODS ' + odsId"
    :class="['ods-icone', estado]"
    :style="{ width: tamanho + 'px', height: tamanho + 'px' }"
  />
</template>

<script>
// Ícone de um ODS (o aspeto muda com o estado)
export default {
  props: {
    odsId: { type: Number, required: true },
    estado: { type: String, default: 'a_brilhar' },
    tamanho: { type: Number, default: 56 },
  },
  computed: {
    // Caminho do ícone em public/ods (ex.: ods-07.svg)
    caminho() {
      let numero = String(this.odsId)
      if (numero.length === 1) numero = '0' + numero
      return import.meta.env.BASE_URL + 'ods/ods-' + numero + '.svg'
    },
  },
}
</script>

<style scoped>
.ods-icone {
  border-radius: 8px;
  display: block;
}

/* Cada estado muda o aspeto do ícone (o nome do estado também aparece escrito) */
.por_descobrir {
  filter: grayscale(1);
  opacity: 0.3;
}

.a_esmorecer {
  opacity: 0.5;
}

.apagado {
  filter: grayscale(1);
  opacity: 0.6;
}

.reacendido {
  outline: 4px solid var(--dourado);
  outline-offset: 2px;
}
</style>
