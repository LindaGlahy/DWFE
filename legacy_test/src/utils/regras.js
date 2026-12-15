// Regras fixas do jogo (valores do GDD, secções 5 a 7)

// Pilares da Agenda 2030 e os ODS de cada um (áreas de interesse do onboarding)
export const PILARES = {
  pessoas: [1, 2, 3, 4, 5],
  planeta: [6, 12, 13, 14, 15],
  prosperidade: [7, 8, 9, 10, 11],
  paz: [16],
  parcerias: [17],
}

// Custo em IP de cada uso (o sorteio custa menos do que escolher uma tarefa)
export const CUSTOS = { troca: 3, tarefa: 5, sorteio: 3 }

// Limites por dia
export const LIMITES = { trocas: 3, sorteios: 3, validacoes: 10, acoesSemFoto: 3 }

// Máximo de ODS a brilhar ao mesmo tempo
export const MAX_BRILHAR = 5

// Último dia da Agenda 2030 (dia da carta final)
export const FIM_AGENDA = '2030-12-31'

// Atividades a escolher no fim do onboarding (GDD 7.2, âmbito do protótipo; a app móvel tem 20)
export const ATIVIDADES_INICIAIS = 3

// Máximo de sugestões mostradas no passo 5 do onboarding (decisão nossa)
export const MAX_SUGESTOES_INICIAIS = 12

// Minutos máximos de uma atividade em cada escalão de tempo disponível (GDD 6.2 e 7.2; decisão nossa)
export const MINUTOS_POR_TEMPO = { ate1h: 60, '1a3h': 180 }

// Dias em que uma atividade concluída aparece na página Atividades (decisão nossa; os dados ficam guardados)
export const DIAS_CONCLUIDAS_VISIVEIS = 30

// IP ganhos ao registar uma ação, conforme a visibilidade e a fotografia
export function calcularIP(visibilidade, temFoto) {
  if (visibilidade === 'publica') {
    if (temFoto) return 10
    return 6
  }
  if (visibilidade === 'amigos') {
    if (temFoto) return 7
    return 4
  }
  return 2
}

// Pilar a que pertence um ODS (ex.: 14 -> 'planeta')
export function pilarDoODS(odsId) {
  for (const pilar in PILARES) {
    if (PILARES[pilar].includes(Number(odsId))) return pilar
  }
  return ''
}

// Escolhe um elemento ao acaso de uma lista (null se estiver vazia)
export function escolherAoAcaso(lista) {
  if (lista.length === 0) return null
  return lista[Math.floor(Math.random() * lista.length)]
}
