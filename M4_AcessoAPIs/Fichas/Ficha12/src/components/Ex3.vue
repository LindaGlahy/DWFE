<template>
  <p v-if="erro" class="erro">{{ erro }}</p>
  <p v-else-if="episodios.length === 0">A carregar episódios...</p>
  <template v-else>
    <label>
      Temporada
      <select v-model="temporada">
        <option v-for="t in temporadas" :key="t" :value="t">{{ t }}</option>
      </select>
    </label>

    <table>
      <thead>
        <tr>
          <th>N.º</th>
          <th>Data</th>
          <th>Nome</th>
          <th>Rating</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="episodio in episodiosTemporada" :key="episodio.id">
          <td>{{ episodio.number }}</td>
          <td>{{ episodio.airdate }}</td>
          <td>{{ episodio.name }}</td>
          <td>{{ episodio.rating.average ?? '—' }}</td>
        </tr>
      </tbody>
    </table>
  </template>
</template>

<script>
import { get } from '@/api/api.js'

const TVMAZE_API_BASE_URL = 'https://api.tvmaze.com'

export default {
  data() {
    return {
      episodios: [],
      temporadas: [],
      temporada: 1,
      erro: '',
    }
  },
  async created() {
    try {
      // Um único pedido: todos os episódios da série Dark
      this.episodios = await get(TVMAZE_API_BASE_URL, 'shows/17861/episodes')

      // Temporadas sem repetições
      for (const episodio of this.episodios) {
        if (!this.temporadas.includes(episodio.season)) {
          this.temporadas.push(episodio.season)
        }
      }
      this.temporada = this.temporadas[0]
    } catch (error) {
      this.erro = 'Não foi possível obter os episódios.'
    }
  },
  computed: {
    // Mudar de temporada não faz outro pedido à API: filtra os dados já recebidos
    episodiosTemporada() {
      return this.episodios.filter((episodio) => episodio.season === this.temporada)
    },
  },
}
</script>

<style>
table {
  border-collapse: collapse;
  margin-top: 10px;
}
th,
td {
  border: 1px solid #ccc;
  padding: 4px 10px;
  text-align: left;
}
</style>
