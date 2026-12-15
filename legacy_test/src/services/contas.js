// Contas e sessão (como na Ficha 08): as contas ficam no localStorage e a sessão no sessionStorage.
// No protótipo, as palavras-passe ficam guardadas no próprio navegador, sem servidor.

// Conta especial de teste: só ela vê o botão "Avançar 30 dias" no menu do +
//   email: test@email.com
//   palavra-passe: Test@123
export const EMAIL_TESTE = 'test@email.com'
const contaTeste = { id: 1, email: EMAIL_TESTE, palavraPasse: 'Test@123' }

// Dias que o botão da conta de teste faz avançar (ferramenta de demonstração, não é uma regra do jogo)
export const DIAS_AVANCO_TESTE = 30

// Tamanho mínimo da palavra-passe (o mesmo do legacy-web)
export const MIN_CARACTERES = 8

// Cria a conta de teste se ainda não existir (corre uma vez, no arranque, em main.js)
export function prepararContas() {
  const contas = obterContas()
  if (!contas.find((conta) => conta.email === EMAIL_TESTE)) {
    contas.push(contaTeste)
    guardarContas(contas)
  }
}

// Contas guardadas
export function obterContas() {
  return JSON.parse(localStorage.getItem('legacy-contas')) || []
}

export function guardarContas(contas) {
  localStorage.setItem('legacy-contas', JSON.stringify(contas))
}

// Regras da palavra-passe: devolve a lista das regras, cada uma com o texto e se está cumprida
export function regrasPalavraPasse(palavraPasse) {
  let temMaiuscula = false
  let temMinuscula = false
  let temNumero = false
  let temEspecial = false

  // Vê cada carácter: um número, uma letra maiúscula, uma minúscula ou outro (especial).
  // Uma letra maiúscula muda quando passa a minúscula ('A' -> 'a'), e uma minúscula muda quando passa a maiúscula.
  // Os outros caracteres (@, #, !) não mudam. O espaço não conta como especial.
  for (const letra of palavraPasse) {
    if ('0123456789'.includes(letra)) {
      temNumero = true
    } else if (letra !== letra.toLowerCase()) {
      temMaiuscula = true
    } else if (letra !== letra.toUpperCase()) {
      temMinuscula = true
    } else if (letra !== ' ') {
      temEspecial = true
    }
  }

  return [
    { texto: 'Pelo menos ' + MIN_CARACTERES + ' caracteres', cumprida: palavraPasse.length >= MIN_CARACTERES },
    { texto: 'Uma letra maiúscula', cumprida: temMaiuscula },
    { texto: 'Uma letra minúscula', cumprida: temMinuscula },
    { texto: 'Um número', cumprida: temNumero },
    { texto: 'Um carácter especial (por exemplo @, # ou !)', cumprida: temEspecial },
  ]
}

// A palavra-passe é válida quando cumpre todas as regras
export function palavraPasseValida(palavraPasse) {
  const regras = regrasPalavraPasse(palavraPasse)
  return !regras.some((regra) => !regra.cumprida)
}

// Cria uma conta nova e devolve-a (lança um erro se o email já existir)
export function criarConta(email, palavraPasse) {
  const contas = obterContas()
  if (contas.find((conta) => conta.email === email)) {
    throw new Error('Já existe uma conta com este email.')
  }
  let maiorId = 0
  for (const conta of contas) {
    if (conta.id > maiorId) maiorId = conta.id
  }
  const nova = { id: maiorId + 1, email: email, palavraPasse: palavraPasse }
  contas.push(nova)
  guardarContas(contas)
  return nova
}

// Procura a conta com este email e esta palavra-passe (undefined se não existir)
export function procurarConta(email, palavraPasse) {
  return obterContas().find((c) => c.email === email && c.palavraPasse === palavraPasse)
}

// Jogo de cada conta (localStorage['legacy-jogo-<id>']): guardado pelo watch em main.js
export function guardarJogo(jogo) {
  if (jogo.idConta !== null) {
    localStorage.setItem('legacy-jogo-' + jogo.idConta, JSON.stringify(jogo))
  }
}

// Jogo guardado de uma conta (null se ainda não tiver jogo)
export function obterJogo(idConta) {
  return JSON.parse(localStorage.getItem('legacy-jogo-' + idConta))
}

// Sessão: só guarda o id da conta, nunca a palavra-passe
export function iniciarSessao(idConta) {
  sessionStorage.setItem('legacy-idConta', JSON.stringify(idConta))
}

export function terminarSessao() {
  sessionStorage.removeItem('legacy-idConta')
}

// Conta da sessão, sem a palavra-passe (null se ninguém tiver entrado)
export function obterContaSessao() {
  const id = JSON.parse(sessionStorage.getItem('legacy-idConta'))
  if (id === null) return null
  const conta = obterContas().find((c) => c.id === id)
  if (!conta) {
    terminarSessao()
    return null
  }
  return { id: conta.id, email: conta.email }
}

// A sessão é da conta de teste
export function eContaTeste(conta) {
  return conta !== null && conta.email === EMAIL_TESTE
}
