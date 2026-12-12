<template>
  <h1>Administração do catálogo</h1>

  <h2>Nova série</h2>
  <form novalidate @submit.prevent="criarSerie">
    <p>
      <label for="adm-titulo">Título</label><br />
      <input id="adm-titulo" type="text" v-model="titulo" />
      <span v-if="erros.titulo" class="erro"> {{ erros.titulo }}</span>
    </p>
    <p>
      <label for="adm-sinopse">Sinopse</label><br />
      <textarea id="adm-sinopse" v-model="sinopse"></textarea>
      <span v-if="erros.sinopse" class="erro"> {{ erros.sinopse }}</span>
    </p>
    <p>
      <label for="adm-categoria">Categoria</label><br />
      <input id="adm-categoria" type="text" v-model="categoria" />
      <span v-if="erros.categoria" class="erro"> {{ erros.categoria }}</span>
    </p>
    <p>
      <label for="adm-plataforma">Plataforma</label><br />
      <input id="adm-plataforma" type="text" v-model="plataforma" />
      <span v-if="erros.plataforma" class="erro"> {{ erros.plataforma }}</span>
    </p>
    <p>
      <label for="adm-ano">Ano</label><br />
      <input id="adm-ano" type="number" v-model.number="ano" />
      <span v-if="erros.ano" class="erro"> {{ erros.ano }}</span>
    </p>
    <p>
      <label for="adm-temporadas">Número de temporadas</label><br />
      <input id="adm-temporadas" type="number" v-model.number="numeroTemporadas" />
      <span v-if="erros.numeroTemporadas" class="erro"> {{ erros.numeroTemporadas }}</span>
    </p>
    <p>
      <label for="adm-imagem">URL da imagem</label><br />
      <input id="adm-imagem" type="url" v-model="imagem" />
      <span v-if="erros.imagem" class="erro"> {{ erros.imagem }}</span>
    </p>
    <button type="submit">Criar série</button>
  </form>
  <p v-if="mensagem" :class="tipoMensagem">{{ mensagem }}</p>

  <h2>Séries ({{ series.length }})</h2>
  <p v-if="series.length === 0">Não existem séries.</p>
  <ul>
    <li v-for="serie in series" :key="serie.id">
      {{ serie.titulo }} ({{ serie.ano }})
      <button @click="removerSerie(serie.id)">Remover</button>
    </li>
  </ul>
</template>

<script>
import {
  obterSeries,
  guardarSeries,
  obterVistas,
  guardarVistas,
  obterUtilizadorSessao,
} from '../services/storage.js'

export default {
  data() {
    return {
      series: obterSeries(),
      titulo: '',
      sinopse: '',
      categoria: '',
      plataforma: '',
      ano: '',
      numeroTemporadas: '',
      imagem: '',
      erros: {},
      mensagem: '',
      tipoMensagem: '',
    }
  },
  methods: {
    // Valida a sessão e o perfil antes de qualquer criação ou remoção
    eAdmin() {
      const utilizador = obterUtilizadorSessao()
      if (!utilizador || utilizador.perfil !== 'admin') {
        this.mensagem = 'Acesso não autorizado'
        this.tipoMensagem = 'erro'
        return false
      }
      return true
    },
    validar() {
      let valido = true
      this.erros = {}

      if (this.titulo.trim() === '') {
        this.erros.titulo = 'Campo obrigatório.'
        valido = false
      }
      if (this.sinopse.trim() === '') {
        this.erros.sinopse = 'Campo obrigatório.'
        valido = false
      }
      if (this.categoria.trim() === '') {
        this.erros.categoria = 'Campo obrigatório.'
        valido = false
      }
      if (this.plataforma.trim() === '') {
        this.erros.plataforma = 'Campo obrigatório.'
        valido = false
      }
      if (this.imagem.trim() === '') {
        this.erros.imagem = 'Campo obrigatório.'
        valido = false
      }
      // Ano: inteiro positivo com quatro algarismos
      if (this.ano === '' || this.ano % 1 !== 0 || this.ano < 1000 || this.ano > 9999) {
        this.erros.ano = 'O ano deve ser um inteiro positivo com quatro algarismos.'
        valido = false
      }
      // Temporadas: inteiro maior que zero
      if (this.numeroTemporadas === '' || this.numeroTemporadas % 1 !== 0 || this.numeroTemporadas <= 0) {
        this.erros.numeroTemporadas = 'O número de temporadas deve ser um inteiro maior que zero.'
        valido = false
      }
      return valido
    },
    limparFormulario() {
      this.titulo = ''
      this.sinopse = ''
      this.categoria = ''
      this.plataforma = ''
      this.ano = ''
      this.numeroTemporadas = ''
      this.imagem = ''
    },
    criarSerie() {
      this.mensagem = ''
      if (!this.eAdmin()) {
        return
      }
      if (!this.validar()) {
        return
      }

      this.series.push({
        id: Date.now(),
        titulo: this.titulo.trim(),
        sinopse: this.sinopse.trim(),
        categoria: this.categoria.trim(),
        plataforma: this.plataforma.trim(),
        ano: this.ano,
        numeroTemporadas: this.numeroTemporadas,
        imagem: this.imagem.trim(),
      })
      guardarSeries(this.series)

      this.limparFormulario()
      this.mensagem = 'Série criada com sucesso.'
      this.tipoMensagem = 'sucesso'
    },
    removerSerie(id) {
      this.mensagem = ''
      if (!this.eAdmin()) {
        return
      }
      if (!confirm('Tem a certeza de que pretende remover esta série?')) {
        return
      }

      this.series = this.series.filter((serie) => serie.id !== id)
      guardarSeries(this.series)

      // Remove também as séries vistas que apontam para esta série
      const vistas = obterVistas().filter((v) => v.idSerie !== id)
      guardarVistas(vistas)

      this.mensagem = 'Série removida.'
      this.tipoMensagem = 'sucesso'
    },
  },
}
</script>
