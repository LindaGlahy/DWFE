import { seriesIniciais } from './seriesIniciais.js'

// Chaves distintas para cada tipo de dados
const CHAVE_UTILIZADORES = 'ficha08_utilizadores'
const CHAVE_SERIES = 'ficha08_series'
const CHAVE_VISTAS = 'ficha08_vistas'
const CHAVE_SESSAO = 'ficha08_sessao'

// Conta admin inicial (credenciais fictícias, documentadas no README do projeto)
const CONTA_ADMIN = {
  id: 1,
  nome: 'Administrador',
  email: 'admin@series.pt',
  password: 'admin123',
  perfil: 'admin',
}

function ler(storage, chave, valorOmissao) {
  const valor = storage.getItem(chave)
  return valor === null ? valorOmissao : JSON.parse(valor)
}

function guardar(storage, chave, valor) {
  storage.setItem(chave, JSON.stringify(valor))
}

export function gerarId() {
  return Date.now()
}

export function inicializarDados() {
  // As séries só são inicializadas se a chave ainda não existir:
  // uma lista vazia (depois de remover todas) não volta a ser reposta.
  if (localStorage.getItem(CHAVE_SERIES) === null) {
    guardar(localStorage, CHAVE_SERIES, seriesIniciais)
  }

  const utilizadores = obterUtilizadores()
  if (!utilizadores.some((u) => u.perfil === 'admin')) {
    utilizadores.push(CONTA_ADMIN)
    guardarUtilizadores(utilizadores)
  }
}

// Utilizadores
export function obterUtilizadores() {
  return ler(localStorage, CHAVE_UTILIZADORES, [])
}

export function guardarUtilizadores(utilizadores) {
  guardar(localStorage, CHAVE_UTILIZADORES, utilizadores)
}

// Séries
export function obterSeries() {
  return ler(localStorage, CHAVE_SERIES, [])
}

export function guardarSeries(series) {
  guardar(localStorage, CHAVE_SERIES, series)
}

// Séries vistas: associações { idUtilizador, idSerie }
export function obterVistas() {
  return ler(localStorage, CHAVE_VISTAS, [])
}

export function guardarVistas(vistas) {
  guardar(localStorage, CHAVE_VISTAS, vistas)
}

// Sessão: guarda apenas o id do utilizador (nunca a palavra-passe)
export function iniciarSessao(idUtilizador) {
  guardar(sessionStorage, CHAVE_SESSAO, { idUtilizador })
}

export function terminarSessao() {
  sessionStorage.removeItem(CHAVE_SESSAO)
}

// Devolve o utilizador da sessão (sem a palavra-passe) ou null.
// Se a conta da sessão já não existir, a sessão é limpa.
export function obterUtilizadorSessao() {
  const sessao = ler(sessionStorage, CHAVE_SESSAO, null)
  if (!sessao) {
    return null
  }
  const conta = obterUtilizadores().find((u) => u.id === sessao.idUtilizador)
  if (!conta) {
    terminarSessao()
    return null
  }
  return { id: conta.id, nome: conta.nome, email: conta.email, perfil: conta.perfil }
}
