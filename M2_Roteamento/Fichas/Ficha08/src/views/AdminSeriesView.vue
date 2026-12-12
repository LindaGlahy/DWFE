<template>
  <h1>Administração do catálogo</h1>

  <h2>Nova série</h2>
  <form novalidate @submit.prevent="criarSerie">
    <p>
      <label for="adm-titulo">Título</label><br />
      <input id="adm-titulo" type="text" v-model="form.titulo" />
      <span v-if="erros.titulo" class="erro"> {{ erros.titulo }}</span>
    </p>
    <p>
      <label for="adm-sinopse">Sinopse</label><br />
      <textarea id="adm-sinopse" v-model="form.sinopse"></textarea>
      <span v-if="erros.sinopse" class="erro"> {{ erros.sinopse }}</span>
    </p>
    <p>
      <label for="adm-categoria">Categoria</label><br />
      <input id="adm-categoria" type="text" v-model="form.categoria" />
      <span v-if="erros.categoria" class="erro"> {{ erros.categoria }}</span>
    </p>
    <p>
      <label for="adm-plataforma">Plataforma</label><br />
      <input id="adm-plataforma" type="text" v-model="form.plataforma" />
      <span v-if="erros.plataforma" class="erro"> {{ erros.plataforma }}</span>
    </p>
    <p>
      <label for="adm-ano">Ano</label><br />
      <input id="adm-ano" type="number" v-model.number="form.ano" />
      <span v-if="erros.ano" class="erro"> {{ erros.ano }}</span>
    </p>
    <p>
      <label for="adm-temporadas">Número de temporadas</label><br />
      <input id="adm-temporadas" type="number" v-model.number="form.numeroTemporadas" />
      <span v-if="erros.numeroTemporadas" class="erro"> {{ erros.numeroTemporadas }}</span>
    </p>
    <p>
      <label for="adm-imagem">URL da imagem</label><br />
      <input id="adm-imagem" type="url" v-model="form.imagem" />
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
  gerarId,
} from '../services/storage.js'

function formularioVazio() {
  return {
    titulo: '',
    sinopse: '',
    categoria: '',
    plataforma: '',
    ano: '',
    numeroTemporadas: '',
    imagem: '',
  }
}

export default {
  data() {
    return {
      series: obterSeries(),
      form: formularioVazio(),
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
      const erros = {}
      for (const campo of ['titulo', 'sinopse', 'categoria', 'plataforma', 'imagem']) {
        if (this.form[campo].trim() === '') {
          erros[campo] = 'Campo obrigatório.'
        }
      }
      const ano = this.form.ano
      if (!Number.isInteger(ano) || ano < 1000 || ano > 9999) {
        erros.ano = 'O ano deve ser um inteiro positivo com quatro algarismos.'
      }
      const temporadas = this.form.numeroTemporadas
      if (!Number.isInteger(temporadas) || temporadas <= 0) {
        erros.numeroTemporadas = 'O número de temporadas deve ser um inteiro maior que zero.'
      }
      return erros
    },
    criarSerie() {
      this.mensagem = ''
      if (!this.eAdmin()) return

      this.erros = this.validar()
      if (Object.keys(this.erros).length > 0) return

      this.series.push({
        id: gerarId(),
        titulo: this.form.titulo.trim(),
        sinopse: this.form.sinopse.trim(),
        categoria: this.form.categoria.trim(),
        plataforma: this.form.plataforma.trim(),
        ano: this.form.ano,
        numeroTemporadas: this.form.numeroTemporadas,
        imagem: this.form.imagem.trim(),
      })
      guardarSeries(this.series)

      this.form = formularioVazio()
      this.mensagem = 'Série criada com sucesso.'
      this.tipoMensagem = 'sucesso'
    },
    removerSerie(id) {
      this.mensagem = ''
      if (!this.eAdmin()) return
      if (!window.confirm('Tem a certeza de que pretende remover esta série?')) return

      this.series = this.series.filter((serie) => serie.id !== id)
      guardarSeries(this.series)

      // Remove também as associações de séries vistas que apontam para esta série
      guardarVistas(obterVistas().filter((v) => v.idSerie !== id))

      this.mensagem = 'Série removida.'
      this.tipoMensagem = 'sucesso'
    },
  },
}
</script>
