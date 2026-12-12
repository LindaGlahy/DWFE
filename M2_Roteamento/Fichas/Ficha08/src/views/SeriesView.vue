<template>
  <h1>Catálogo de séries</h1>
  <p v-if="$route.query.erro === 'acesso'" class="erro">Acesso não autorizado</p>

  <div class="filtros">
    <label>
      Categoria
      <select v-model="categoria">
        <option value="">Todas</option>
        <option v-for="c in categorias" :key="c" :value="c">{{ c }}</option>
      </select>
    </label>
    <label>
      Plataforma
      <select v-model="plataforma">
        <option value="">Todas</option>
        <option v-for="p in plataformas" :key="p" :value="p">{{ p }}</option>
      </select>
    </label>
    <label>
      Ordenar
      <select v-model="ordenacao">
        <option value="az">Título A-Z</option>
        <option value="za">Título Z-A</option>
      </select>
    </label>
    <button @click="limparFiltros">Limpar filtros</button>
  </div>

  <p>{{ seriesFiltradas.length }} resultado(s)</p>
  <p v-if="seriesFiltradas.length === 0">Não existem séries para os filtros selecionados.</p>

  <div class="grelha">
    <div v-for="serie in seriesFiltradas" :key="serie.id" class="cartao">
      <img :src="serie.imagem" :alt="serie.titulo" />
      <h3>{{ serie.titulo }}</h3>
      <p>{{ serie.categoria }} · {{ serie.plataforma }}</p>
      <p v-if="foiVista(serie.id)" class="vista">✔ Vista</p>
      <RouterLink :to="{ name: 'serie', params: { id: serie.id } }">Ver detalhe</RouterLink>
    </div>
  </div>
</template>

<script>
import { obterSeries, obterVistas, obterUtilizadorSessao } from '../services/storage.js'

export default {
  data() {
    return {
      series: obterSeries(),
      vistas: obterVistas(),
      utilizador: obterUtilizadorSessao(),
      categoria: '',
      plataforma: '',
      ordenacao: 'az',
    }
  },
  computed: {
    // Opções obtidas a partir dos dados disponíveis, sem repetições
    categorias() {
      const lista = []
      for (const serie of this.series) {
        if (!lista.includes(serie.categoria)) lista.push(serie.categoria)
      }
      return lista
    },
    plataformas() {
      const lista = []
      for (const serie of this.series) {
        if (!lista.includes(serie.plataforma)) lista.push(serie.plataforma)
      }
      return lista
    },
    seriesFiltradas() {
      const filtradas = this.series.filter(
        (serie) =>
          (this.categoria === '' || serie.categoria === this.categoria) &&
          (this.plataforma === '' || serie.plataforma === this.plataforma),
      )
      // filter já devolve um array novo, por isso o sort não altera a coleção original
      return filtradas.sort((a, b) =>
        this.ordenacao === 'az'
          ? a.titulo.localeCompare(b.titulo, 'pt')
          : b.titulo.localeCompare(a.titulo, 'pt'),
      )
    },
  },
  methods: {
    foiVista(idSerie) {
      return this.vistas.some(
        (v) => v.idUtilizador === this.utilizador.id && v.idSerie === idSerie,
      )
    },
    limparFiltros() {
      this.categoria = ''
      this.plataforma = ''
      this.ordenacao = 'az'
    },
  },
}
</script>

<style>
.filtros {
  display: flex;
  gap: 12px;
  align-items: end;
}
.filtros label {
  display: flex;
  flex-direction: column;
}
.grelha {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
.cartao {
  width: 200px;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 10px;
}
.cartao img {
  width: 100%;
  height: 260px;
  object-fit: cover;
  border-radius: 4px;
}
.cartao h3 {
  margin: 8px 0 4px;
}
.vista {
  color: #27ae60;
  font-weight: bold;
}
</style>
