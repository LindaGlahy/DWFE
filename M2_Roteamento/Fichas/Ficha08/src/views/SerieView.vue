<template>
  <div v-if="serie" class="detalhe">
    <img :src="serie.imagem" :alt="serie.titulo" />
    <div>
      <h1>{{ serie.titulo }}</h1>
      <p>{{ serie.sinopse }}</p>
      <p><strong>Categoria:</strong> {{ serie.categoria }}</p>
      <p><strong>Plataforma:</strong> {{ serie.plataforma }}</p>
      <p><strong>Ano:</strong> {{ serie.ano }}</p>
      <p><strong>Temporadas:</strong> {{ serie.numeroTemporadas }}</p>

      <template v-if="utilizador && utilizador.perfil === 'user'">
        <p v-if="vista" class="vista">✔ Vista</p>
        <button v-else @click="marcarComoVista">Marcar como vista</button>
      </template>

      <p><RouterLink to="/series">Voltar ao catálogo</RouterLink></p>
    </div>
  </div>
  <div v-else>
    <h1>Série não encontrada</h1>
    <RouterLink to="/series">Voltar ao catálogo</RouterLink>
  </div>
</template>

<script>
import {
  obterSeries,
  obterVistas,
  guardarVistas,
  obterUtilizadorSessao,
} from '../services/storage.js'

export default {
  data() {
    return {
      series: obterSeries(),
      vistas: obterVistas(),
      utilizador: obterUtilizadorSessao(),
    }
  },
  computed: {
    // Depende do parâmetro da rota: atualiza ao navegar diretamente entre duas séries.
    // O parâmetro é sempre texto, por isso o id é convertido para String antes de comparar.
    serie() {
      return this.series.find((s) => String(s.id) === this.$route.params.id)
    },
    vista() {
      return this.vistas.some(
        (v) => v.idUtilizador === this.utilizador.id && v.idSerie === this.serie.id,
      )
    },
  },
  methods: {
    marcarComoVista() {
      // Apenas o utilizador normal pode marcar séries como vistas
      const utilizador = obterUtilizadorSessao()
      if (!utilizador || utilizador.perfil !== 'user' || this.vista) {
        return
      }
      this.vistas.push({ idUtilizador: utilizador.id, idSerie: this.serie.id })
      guardarVistas(this.vistas)
    },
  },
}
</script>

<style>
.detalhe {
  display: flex;
  gap: 24px;
}
.detalhe img {
  width: 260px;
  border-radius: 8px;
  align-self: start;
}
.vista {
  color: #27ae60;
  font-weight: bold;
}
</style>
