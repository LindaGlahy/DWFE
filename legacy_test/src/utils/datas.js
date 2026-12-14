// Funções simples para trabalhar com datas no formato 'AAAA-MM-DD'.
// A aplicação usa uma data simulada (store.hoje) para se poder avançar no tempo durante os testes.

const MESES = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
]

// Data de hoje no formato 'AAAA-MM-DD'
export function hojeReal() {
  const agora = new Date()
  let mes = String(agora.getMonth() + 1)
  let dia = String(agora.getDate())
  if (mes.length === 1) mes = '0' + mes
  if (dia.length === 1) dia = '0' + dia
  return agora.getFullYear() + '-' + mes + '-' + dia
}

// Soma (ou subtrai, se n for negativo) dias a uma data
export function somarDias(data, n) {
  const d = new Date(data)
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}

// Número de dias entre duas datas
export function diasEntre(inicio, fim) {
  const umDia = 1000 * 60 * 60 * 24
  return Math.round((new Date(fim) - new Date(inicio)) / umDia)
}

// '2026-12-14' -> '14/12/2026'
export function formatarData(data) {
  if (!data) return ''
  return data.slice(8, 10) + '/' + data.slice(5, 7) + '/' + data.slice(0, 4)
}

// '2026-11' -> 'novembro de 2026'
export function nomeMes(mes) {
  const numero = Number(mes.slice(5, 7))
  return MESES[numero - 1] + ' de ' + mes.slice(0, 4)
}
