// Séries iniciais (dados do ficheiro de apoio da ficha)
const seriesIniciais = [
  {
    id: 1,
    titulo: 'Stranger Things',
    sinopse:
      'Um grupo de amigos investiga acontecimentos sobrenaturais e o desaparecimento de uma criança numa pequena cidade.',
    categoria: 'Ficção científica',
    plataforma: 'Netflix',
    ano: 2016,
    numeroTemporadas: 5,
    imagem: 'https://static.tvmaze.com/uploads/images/original_untouched/595/1489169.jpg',
  },
  {
    id: 2,
    titulo: 'Dark',
    sinopse:
      'O desaparecimento de duas crianças revela segredos familiares e ligações entre diferentes épocas.',
    categoria: 'Ficção científica',
    plataforma: 'Netflix',
    ano: 2017,
    numeroTemporadas: 3,
    imagem: 'https://static.tvmaze.com/uploads/images/original_untouched/504/1262352.jpg',
  },
  {
    id: 3,
    titulo: 'Fleabag',
    sinopse:
      'Uma jovem londrina enfrenta os desafios das relações pessoais, da família e da gestão de um café.',
    categoria: 'Comédia',
    plataforma: 'Prime Video',
    ano: 2016,
    numeroTemporadas: 2,
    imagem: 'https://static.tvmaze.com/uploads/images/original_untouched/192/482341.jpg',
  },
  {
    id: 4,
    titulo: 'The Marvelous Mrs. Maisel',
    sinopse:
      'Na Nova Iorque dos anos 1950, uma dona de casa descobre o seu talento para a comédia de palco.',
    categoria: 'Comédia',
    plataforma: 'Prime Video',
    ano: 2017,
    numeroTemporadas: 5,
    imagem: 'https://static.tvmaze.com/uploads/images/original_untouched/456/1141825.jpg',
  },
  {
    id: 5,
    titulo: 'Chernobyl',
    sinopse:
      'Uma dramatização do desastre nuclear de Chernobyl e dos esforços para limitar as suas consequências.',
    categoria: 'Drama',
    plataforma: 'HBO Max',
    ano: 2019,
    numeroTemporadas: 1,
    imagem: 'https://static.tvmaze.com/uploads/images/original_untouched/193/482599.jpg',
  },
  {
    id: 6,
    titulo: 'Succession',
    sinopse:
      'Os membros de uma família disputam o controlo de um poderoso grupo de comunicação social.',
    categoria: 'Drama',
    plataforma: 'HBO Max',
    ano: 2018,
    numeroTemporadas: 4,
    imagem: 'https://static.tvmaze.com/uploads/images/original_untouched/453/1134275.jpg',
  },
]

// Conta admin inicial (credenciais fictícias):
//   email: admin@series.pt
//   palavra-passe: admin123
const contaAdmin = {
  id: 1,
  nome: 'Administrador',
  email: 'admin@series.pt',
  password: 'admin123',
  perfil: 'admin',
}

export function inicializarDados() {
  // As séries só são guardadas se a chave ainda não existir.
  // Assim, uma lista vazia (depois de remover todas) não volta a ser reposta.
  if (localStorage.getItem('series') === null) {
    localStorage.setItem('series', JSON.stringify(seriesIniciais))
  }

  const utilizadores = obterUtilizadores()
  const admin = utilizadores.find((u) => u.perfil === 'admin')
  if (!admin) {
    utilizadores.push(contaAdmin)
    guardarUtilizadores(utilizadores)
  }
}

// Utilizadores (localStorage)
export function obterUtilizadores() {
  return JSON.parse(localStorage.getItem('utilizadores')) || []
}

export function guardarUtilizadores(utilizadores) {
  localStorage.setItem('utilizadores', JSON.stringify(utilizadores))
}

// Séries (localStorage)
export function obterSeries() {
  return JSON.parse(localStorage.getItem('series')) || []
}

export function guardarSeries(series) {
  localStorage.setItem('series', JSON.stringify(series))
}

// Séries vistas (localStorage): lista de { idUtilizador, idSerie }
export function obterVistas() {
  return JSON.parse(localStorage.getItem('vistas')) || []
}

export function guardarVistas(vistas) {
  localStorage.setItem('vistas', JSON.stringify(vistas))
}

// Sessão (sessionStorage): só guarda o id do utilizador, nunca a palavra-passe
export function iniciarSessao(idUtilizador) {
  sessionStorage.setItem('idUtilizador', JSON.stringify(idUtilizador))
}

export function terminarSessao() {
  sessionStorage.removeItem('idUtilizador')
}

// Devolve o utilizador da sessão (sem a palavra-passe) ou null.
// Se a conta já não existir, a sessão é limpa.
export function obterUtilizadorSessao() {
  const id = JSON.parse(sessionStorage.getItem('idUtilizador'))
  if (id === null) {
    return null
  }
  const conta = obterUtilizadores().find((u) => u.id === id)
  if (!conta) {
    terminarSessao()
    return null
  }
  return { id: conta.id, nome: conta.nome, email: conta.email, perfil: conta.perfil }
}
