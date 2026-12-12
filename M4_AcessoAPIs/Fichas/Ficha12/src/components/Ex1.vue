<template>
  <button @click="sortearCao">Sortear cão</button>
  <p v-if="erro" class="erro">{{ erro }}</p>
  <p v-if="imagem"><img :src="imagem" alt="Fotografia de um cão" class="foto-cao" /></p>
</template>

<script>
import { get } from '@/api/api.js'

const DOG_API_BASE_URL = 'https://dog.ceo/api'

export default {
  data() {
    return {
      imagem: '',
      erro: '',
    }
  },
  methods: {
    async sortearCao() {
      try {
        this.erro = ''
        const data = await get(DOG_API_BASE_URL, 'breeds/image/random')
        // A resposta contém o endereço da fotografia na propriedade message
        this.imagem = data.message
      } catch (error) {
        this.erro = 'Não foi possível obter a fotografia.'
      }
    },
  },
}
</script>

<style>
.foto-cao {
  max-width: 320px;
  border-radius: 8px;
}
.erro {
  color: #c0392b;
}
</style>
