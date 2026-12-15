// Testes (Vitest) às regras principais do GDD

import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { mount } from '@vue/test-utils'
import { useCatalogoStore } from '../stores/catalogo'
import { useLegacyStore } from '../stores/legacy'
import { ATIVIDADES_INICIAIS, DIAS_CONCLUIDAS_VISIVEIS, LIMITES, MAX_SUGESTOES_INICIAIS, MINUTOS_POR_TEMPO, calcularIP, pilarDoODS } from '../utils/regras'
import OdsIcone from '../components/OdsIcone.vue'
import RegistarAcaoView from '../views/RegistarAcaoView.vue'
import AtividadesView from '../views/AtividadesView.vue'
import CriarContaView from '../views/CriarContaView.vue'
import EntrarView from '../views/EntrarView.vue'
import BotaoAcoes from '../components/BotaoAcoes.vue'
import router from '../router'
import PerfilView from '../views/PerfilView.vue'
import OnboardingView from '../views/OnboardingView.vue'
import {
  DIAS_AVANCO_TESTE,
  EMAIL_TESTE,
  criarConta,
  eContaTeste,
  iniciarSessao,
  obterContaSessao,
  palavraPasseValida,
  guardarJogo,
  prepararContas,
  procurarConta,
  regrasPalavraPasse,
  terminarSessao,
} from '../services/contas'
import ods from '../../public/data/ods.json'
import atividades from '../../public/data/atividades.json'
import eventos from '../../public/data/eventos.json'
import provas from '../../public/data/provas.json'

// Põe na store do catálogo os dados de public/data
function carregarCatalogo() {
  const catalogo = useCatalogoStore()
  catalogo.ods = ods
  catalogo.atividades = atividades
  catalogo.eventos = eventos
  catalogo.provasComunidade = provas
  catalogo.carregado = true
}

// Todas as combinações dos elementos de uma lista (ex.: [a, b] dá [], [a], [b] e [a, b])
function combinacoes(lista) {
  const resultado = [[]]
  for (const elemento of lista) {
    const novas = []
    for (const combinacao of resultado) {
      const copia = combinacao.slice()
      copia.push(elemento)
      novas.push(copia)
    }
    for (const nova of novas) {
      resultado.push(nova)
    }
  }
  return resultado
}

// Cria as stores com o catálogo e um onboarding feito a 14/12/2026
function preparar() {
  carregarCatalogo()
  const legacy = useLegacyStore()
  legacy.concluirOnboarding({ nome: 'Linda', tempo: '', areas: [], preferencias: [], atividades: [1, 4, 16] })
  legacy.hoje = '2026-12-14'
  legacy.inicioHistorico = '2026-12-14'
  return legacy
}

// Junta à lista uma atividade de um ODS e regista-a
function fazerAtividade(legacy, odsId, visibilidade, fotografia) {
  const atividade = atividades.find((a) => a.odsId === odsId && !legacy.estaNaLista(a.id))
  legacy.adicionarAtividade(atividade.id, 'teste')
  const item = legacy.atividadesPorFazer.find((i) => i.atividadeId === atividade.id)
  const resultado = legacy.registarAcao(item.id, visibilidade, fotografia)
  legacy.cardsEscolha = null
  return resultado
}

describe('Legacy', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('onboarding: 3 atividades, carta de boas-vindas e sugestão do dia', () => {
    const legacy = preparar()
    expect(legacy.atividadesPorFazer.length).toBe(ATIVIDADES_INICIAIS)
    expect(legacy.cartasRecebidas.length).toBe(1)
    expect(legacy.cartasRecebidas[0].tipo).toBe('boas_vindas')
    expect(legacy.sugestaoDiaria).not.toBe(null)
    expect(legacy.estadoODS[5]).toBe('por_descobrir')
  })

  it('onboarding: só sugere as áreas escolhidas quando há atividades que cheguem', () => {
    carregarCatalogo()
    const legacy = useLegacyStore()
    const sugestoes = legacy.sugestoesIniciais(['pessoas'])
    expect(sugestoes.length).toBeGreaterThan(ATIVIDADES_INICIAIS)
    expect(sugestoes.length).toBeLessThanOrEqual(MAX_SUGESTOES_INICIAIS)
    for (const atividade of sugestoes) {
      expect(pilarDoODS(atividade.odsId)).toBe('pessoas')
    }
  })

  it('onboarding: com poucas atividades, as sugestões são completadas até às atividades iniciais', () => {
    // Combinações de respostas que deixavam só 2 atividades
    const casos = [
      { areas: ['paz'], tempo: '', preferencias: ['casa'] },
      { areas: ['paz'], tempo: '', preferencias: ['sem_deslocacoes'] },
      { areas: ['paz'], tempo: 'ate1h', preferencias: [] },
      { areas: ['parcerias'], tempo: '', preferencias: ['sem_esforco'] },
      { areas: ['parcerias'], tempo: '', preferencias: ['casa'] },
      { areas: ['parcerias'], tempo: 'ate1h', preferencias: [] },
      { areas: ['paz'], tempo: 'ate1h', preferencias: ['casa', 'sem_deslocacoes', 'sem_custos', 'sem_esforco'] },
    ]
    carregarCatalogo()
    const legacy = useLegacyStore()
    for (const caso of casos) {
      legacy.definirTempoDisponivel(caso.tempo)
      legacy.definirPreferencias(caso.preferencias)
      const sugestoes = legacy.sugestoesIniciais(caso.areas)
      expect(sugestoes.length).toBe(ATIVIDADES_INICIAIS)
      // A primeira é da área escolhida e todas cabem no tempo
      expect(pilarDoODS(sugestoes[0].odsId)).toBe(caso.areas[0])
      for (const atividade of sugestoes) {
        expect(legacy.cabeNoTempo(atividade)).toBe(true)
      }
    }
  })

  it('onboarding: nenhuma combinação de respostas deixa menos sugestões do que as atividades iniciais', () => {
    carregarCatalogo()
    const legacy = useLegacyStore()
    for (const tempo of ['', 'ate1h', '1a3h', 'mais3h']) {
      for (const preferencias of combinacoes(['casa', 'sem_deslocacoes', 'sem_custos', 'sem_esforco'])) {
        for (const areas of combinacoes(['pessoas', 'planeta', 'prosperidade', 'paz', 'parcerias'])) {
          legacy.definirTempoDisponivel(tempo)
          legacy.definirPreferencias(preferencias)
          expect(legacy.sugestoesIniciais(areas).length).toBeGreaterThanOrEqual(ATIVIDADES_INICIAIS)
        }
      }
    }
  })

  it('onboarding: sem atividades elegíveis que cheguem, junta as que só cabem no tempo (as mais curtas primeiro)', () => {
    carregarCatalogo()
    const catalogo = useCatalogoStore()
    // Catálogo pequeno: só 2 atividades feitas em casa; a 5 vem antes da 3 mas é mais longa
    catalogo.atividades = [
      { id: 2, odsId: 16, minutos: 40, casa: true },
      { id: 1, odsId: 16, minutos: 30, casa: true },
      { id: 5, odsId: 1, minutos: 55, casa: false },
      { id: 3, odsId: 1, minutos: 50, casa: false },
      { id: 4, odsId: 1, minutos: 120, casa: false },
    ]
    const legacy = useLegacyStore()
    legacy.definirTempoDisponivel('ate1h')
    legacy.definirPreferencias(['casa'])
    const ids = legacy.sugestoesIniciais(['paz']).map((atividade) => atividade.id)
    expect(ids).toEqual([1, 2, 3])
  })

  it('onboarding: as outras áreas que respeitam as preferências vêm antes das que só cabem no tempo', () => {
    carregarCatalogo()
    const catalogo = useCatalogoStore()
    catalogo.atividades = [
      { id: 1, odsId: 16, minutos: 30, casa: true },
      { id: 2, odsId: 1, minutos: 50, casa: true },
      { id: 3, odsId: 1, minutos: 10, casa: false },
    ]
    const legacy = useLegacyStore()
    legacy.definirTempoDisponivel('ate1h')
    legacy.definirPreferencias(['casa'])
    // A 2 (outra área, feita em casa) entra antes da 3, apesar de a 3 ser mais curta
    const ids = legacy.sugestoesIniciais(['paz']).map((atividade) => atividade.id)
    expect(ids).toEqual([1, 2, 3])
  })

  it('onboarding: sem áreas, preferências que deixam menos de 3 atividades são completadas', () => {
    carregarCatalogo()
    const catalogo = useCatalogoStore()
    // Catálogo pequeno: só 2 atividades sem custos, fora de ordem de duração
    catalogo.atividades = [
      { id: 2, odsId: 14, minutos: 90, custo: false },
      { id: 4, odsId: 9, minutos: 45, custo: true },
      { id: 1, odsId: 3, minutos: 20, custo: false },
      { id: 3, odsId: 7, minutos: 30, custo: true },
    ]
    const legacy = useLegacyStore()
    legacy.definirTempoDisponivel('mais3h')
    legacy.definirPreferencias(['sem_custos'])
    expect(legacy.atividadesElegiveis.length).toBe(2)
    const ids = legacy.sugestoesIniciais([]).map((atividade) => atividade.id)
    // Primeiro as 2 que respeitam as preferências (a mais curta primeiro), depois a mais curta das outras
    expect(ids).toEqual([1, 2, 3])
  })

  it('cabeNoTempo: limites de cada escalão de tempo', () => {
    // Valores da tabela "Valores do jogo" (tempo disponível: 60 e 180 minutos)
    expect(MINUTOS_POR_TEMPO).toEqual({ ate1h: 60, '1a3h': 180 })
    carregarCatalogo()
    const legacy = useLegacyStore()
    legacy.definirTempoDisponivel('ate1h')
    expect(legacy.cabeNoTempo({ minutos: 60 })).toBe(true)
    expect(legacy.cabeNoTempo({ minutos: 61 })).toBe(false)
    legacy.definirTempoDisponivel('1a3h')
    expect(legacy.cabeNoTempo({ minutos: 180 })).toBe(true)
    expect(legacy.cabeNoTempo({ minutos: 181 })).toBe(false)
    // Mais de 3 horas ou sem resposta: cabe tudo
    legacy.definirTempoDisponivel('mais3h')
    expect(legacy.cabeNoTempo({ minutos: 600 })).toBe(true)
    legacy.definirTempoDisponivel('')
    expect(legacy.cabeNoTempo({ minutos: 600 })).toBe(true)
  })

  it('eElegivel: cada preferência exclui só o seu atributo', () => {
    carregarCatalogo()
    const legacy = useLegacyStore()
    legacy.definirTempoDisponivel('ate1h')
    // Sem preferências, até a atividade "pior" é aceite
    legacy.definirPreferencias([])
    expect(legacy.eElegivel({ id: 900, minutos: 30, casa: false, deslocacao: true, custo: true, esforco: true })).toBe(true)
    // Cada atividade falha uma só preferência
    const casos = [
      { preferencia: 'casa', atividade: { id: 901, minutos: 30, casa: false, deslocacao: false, custo: false, esforco: false } },
      { preferencia: 'sem_deslocacoes', atividade: { id: 902, minutos: 30, casa: true, deslocacao: true, custo: false, esforco: false } },
      { preferencia: 'sem_custos', atividade: { id: 903, minutos: 30, casa: true, deslocacao: false, custo: true, esforco: false } },
      { preferencia: 'sem_esforco', atividade: { id: 904, minutos: 30, casa: true, deslocacao: false, custo: false, esforco: true } },
    ]
    for (const caso of casos) {
      legacy.definirPreferencias([caso.preferencia])
      for (const outro of casos) {
        // Só a atividade que falha esta preferência é excluída
        expect(legacy.eElegivel(outro.atividade)).toBe(outro !== caso)
      }
    }
  })

  it('eElegivel: o tempo e o "não é para mim" excluem a atividade', () => {
    carregarCatalogo()
    const legacy = useLegacyStore()
    const simples = { id: 910, minutos: 30, casa: true, deslocacao: false, custo: false, esforco: false }
    legacy.definirTempoDisponivel('ate1h')
    expect(legacy.eElegivel(simples)).toBe(true)
    expect(legacy.eElegivel({ id: 911, minutos: 90, casa: true, deslocacao: false, custo: false, esforco: false })).toBe(false)
    legacy.marcarNaoEParaMim(910)
    expect(legacy.eElegivel(simples)).toBe(false)
  })

  it('cada ODS indica se o texto sobre a sua cor é claro ou escuro', () => {
    for (const objetivo of ods) {
      expect([true, false]).toContain(objetivo.textoClaro)
    }
  })

  it('IP conforme a visibilidade e a fotografia', () => {
    expect(calcularIP('privada', false)).toBe(2)
    expect(calcularIP('amigos', false)).toBe(4)
    expect(calcularIP('amigos', true)).toBe(7)
    expect(calcularIP('publica', false)).toBe(6)
    expect(calcularIP('publica', true)).toBe(10)
  })

  it('só três ações sem fotografia dão IP por dia', () => {
    const legacy = preparar()
    fazerAtividade(legacy, 1, 'privada', '')
    fazerAtividade(legacy, 2, 'amigos', '')
    fazerAtividade(legacy, 3, 'publica', '')
    const quarta = fazerAtividade(legacy, 4, 'privada', '')
    expect(quarta.ip).toBe(0)
    expect(legacy.saldoIP).toBe(12)
    // Com fotografia continua a dar IP
    fazerAtividade(legacy, 5, 'publica', 'foto.jpg')
    expect(legacy.saldoIP).toBe(22)
  })

  it('a atividade acende o ODS e gera os dois cards', () => {
    const legacy = preparar()
    const item = legacy.atividadesPorFazer[0]
    legacy.registarAcao(item.id, 'privada', '')
    expect(legacy.estadoODS[item.odsId]).toBe('a_brilhar')
    expect(legacy.cardsEscolha).not.toBe(null)
    legacy.escolherCard('explorar')
    expect(legacy.historicoEscolhas.explorar).toBe(1)
    expect(legacy.cardsEscolha).toBe(null)
    expect(legacy.tituloAtual).not.toBe('Por definir')
  })

  it('esmorece aos 7 dias, apaga aos 30 e reacende com anel dourado', () => {
    const legacy = preparar()
    fazerAtividade(legacy, 14, 'privada', '')
    legacy.avancarDias(8)
    expect(legacy.estadoODS[14]).toBe('a_esmorecer')
    expect(legacy.pedidosAjuda.length).toBe(1)
    legacy.avancarDias(23)
    expect(legacy.estadoODS[14]).toBe('apagado')
    fazerAtividade(legacy, 14, 'privada', '')
    expect(legacy.estadoODS[14]).toBe('reacendido')
  })

  it('o sexto ODS a brilhar empurra o mais antigo para a esmorecer', () => {
    const legacy = preparar()
    for (let ods = 1; ods <= 5; ods++) {
      fazerAtividade(legacy, ods, 'publica', 'foto.jpg')
      legacy.avancarDias(1)
    }
    fazerAtividade(legacy, 6, 'publica', 'foto.jpg')
    expect(legacy.odsABrilhar).toBe(5)
    expect(legacy.estadoODS[1]).toBe('a_esmorecer')
  })

  it('validação: 3 sim dão bónus, 3 não deixam a prova privada com 2 IP, 14 dias sem votos', () => {
    const legacy = preparar()
    fazerAtividade(legacy, 1, 'publica', 'a.jpg')
    fazerAtividade(legacy, 2, 'amigos', 'b.jpg')
    fazerAtividade(legacy, 3, 'publica', 'c.jpg')
    expect(legacy.saldoIP).toBe(27)
    const a = legacy.provas[0]
    const b = legacy.provas[1]
    const c = legacy.provas[2]
    for (let i = 0; i < 3; i++) legacy.votarProva(a.id, 'sim')
    expect(a.estado).toBe('validada')
    expect(legacy.saldoIP).toBe(32)
    for (let i = 0; i < 3; i++) legacy.votarProva(b.id, 'nao')
    expect(b.estado).toBe('rejeitada')
    expect(b.visibilidade).toBe('privada')
    expect(legacy.saldoIP).toBe(27)
    legacy.avancarDias(14)
    expect(c.estado).toBe('nao_validada')
    expect(c.ip).toBe(10)
  })

  it('limite de 10 validações por dia', () => {
    const legacy = preparar()
    for (let id = 1; id <= 10; id++) legacy.validarProvaComunidade(id, 'sim')
    expect(() => legacy.validarProvaComunidade(11, 'sim')).toThrow()
  })

  it('sorteio: respeita as preferências, custa IP e tem limite diário', () => {
    const legacy = preparar()
    legacy.preferencias = ['casa']
    legacy.saldoIP = 20
    for (let i = 0; i < 3; i++) {
      legacy.sortearAtividade()
      const atividade = atividades.find((a) => a.id === legacy.sorteioAtual.atividadeId)
      expect(atividade.casa).toBe(true)
      legacy.rejeitarSorteio()
    }
    expect(legacy.saldoIP).toBe(11)
    expect(legacy.podeGastar('sorteio')).toBe(false)
    expect(() => legacy.sortearAtividade()).toThrow()
  })

  it('"Não é para mim" tira a atividade dos sorteios', () => {
    const legacy = preparar()
    legacy.saldoIP = 3
    legacy.sortearAtividade()
    const id = legacy.sorteioAtual.atividadeId
    legacy.marcarNaoEParaMim(id)
    expect(legacy.sorteioAtual).toBe(null)
    expect(legacy.atividadesElegiveis.find((a) => a.id === id)).toBe(undefined)
  })

  it('padrão do legado: limites de 35% e 65% contam como equilibrado', () => {
    const legacy = preparar()
    legacy.historicoEscolhas = { continuar: 5, explorar: 4 }
    expect(legacy.padraoLegado).toBe(null)
    legacy.historicoEscolhas = { continuar: 7, explorar: 3 }
    expect(legacy.padraoLegado).toBe('especialista')
    legacy.historicoEscolhas = { continuar: 13, explorar: 7 }
    expect(legacy.padraoLegado).toBe('equilibrado')
    legacy.historicoEscolhas = { continuar: 7, explorar: 13 }
    expect(legacy.padraoLegado).toBe('equilibrado')
    legacy.historicoEscolhas = { continuar: 3, explorar: 7 }
    expect(legacy.padraoLegado).toBe('explorador')
  })

  it('cartas: mensal no dia 1, dezembro a 1 de janeiro e final a 31/12/2030', () => {
    const legacy = preparar()
    fazerAtividade(legacy, 12, 'privada', '')
    legacy.irParaData('2027-01-01')
    const dezembro = legacy.cartasRecebidas[legacy.cartasRecebidas.length - 1]
    expect(dezembro.tipo).toBe('dezembro')
    // Menos de três meses de histórico: sai sem legado
    expect(dezembro.legado).toBe(null)

    legacy.historicoEscolhas = { continuar: 2, explorar: 8 }
    legacy.irParaData('2027-02-01')
    const fevereiro = legacy.cartasRecebidas[legacy.cartasRecebidas.length - 1]
    expect(fevereiro.tipo).toBe('mensal')
    expect(fevereiro.titulo).toBe('Carta de janeiro de 2027')

    legacy.irParaData('2028-01-01')
    expect(legacy.legados[1]).toEqual({ ano: 2027, legado: 'explorador' })

    legacy.irParaData('2030-12-31')
    const ultima = legacy.cartasRecebidas[legacy.cartasRecebidas.length - 1]
    expect(ultima.tipo).toBe('final')
    legacy.avancarDias(1)
    expect(legacy.cartasRecebidas[legacy.cartasRecebidas.length - 1].tipo).toBe('final')
  })

  it('evento com código acende o ODS e dá IP', () => {
    const legacy = preparar()
    const evento = legacy.participarEvento(' mar2026 ')
    expect(evento.odsId).toBe(14)
    expect(legacy.estadoODS[14]).toBe('a_brilhar')
    expect(legacy.saldoIP).toBe(15)
    expect(() => legacy.participarEvento('MAR2026')).toThrow()
    expect(() => legacy.participarEvento('XPTO')).toThrow()
  })

  it('inscrição em eventos', () => {
    const legacy = preparar()
    legacy.inscreverEvento(3)
    legacy.inscreverEvento(3)
    expect(legacy.eventosInscritos).toEqual([3])
    legacy.cancelarInscricao(3)
    expect(legacy.eventosInscritos).toEqual([])
  })

  it('trocar a sugestão gasta IP', () => {
    const legacy = preparar()
    expect(() => legacy.trocarSugestao()).toThrow()
    legacy.saldoIP = 3
    legacy.trocarSugestao()
    expect(legacy.saldoIP).toBe(0)
    expect(legacy.usosHoje.trocas).toBe(1)
  })

  it('Registar ação avisa quando a ação sem fotografia não dá IP', async () => {
    const legacy = preparar()
    const item = legacy.atividadesPorFazer[0]
    const opcoes = { global: { mocks: { $route: { params: { id: item.id } } }, stubs: { RouterLink: true } } }

    // Antes do limite: valores normais e sem aviso
    let wrapper = mount(RegistarAcaoView, opcoes)
    expect(wrapper.text()).toContain('Privada (só tu) · 2 IP')
    expect(wrapper.text()).not.toContain('2 IP com fotografia')
    expect(wrapper.text()).toContain('Amigos · 4 IP, ou 7 com fotografia')
    expect(wrapper.text()).toContain('Pública · 6 IP, ou 10 com fotografia')
    expect(wrapper.find('.aviso-hover').exists()).toBe(false)

    // Com o limite do dia atingido: 0 IP sem fotografia e aviso no botão
    legacy.usosHoje.acoesSemFoto = LIMITES.acoesSemFoto
    wrapper = mount(RegistarAcaoView, opcoes)
    expect(wrapper.text()).toContain('Privada (só tu) · 0 IP, 2 IP com fotografia')
    expect(wrapper.text()).toContain('Amigos · 0 IP, ou 7 com fotografia')
    expect(wrapper.text()).toContain('Pública · 0 IP, ou 10 com fotografia')
    expect(wrapper.find('button[type="submit"]').text()).toBe('Registar ação (+0 IP)')
    expect(wrapper.find('button[type="submit"]').attributes('aria-describedby')).toBe('aviso-sem-ip')
    expect(wrapper.find('.aviso-hover').text()).toContain('não vai dar IP')

    // O Esc fecha o aviso (também com o foco num rádio) e o rato volta a abri-lo
    await wrapper.find('button[type="submit"]').trigger('keyup', { key: 'Escape' })
    expect(wrapper.find('.aviso-hover').classes()).toContain('fechado')
    await wrapper.find('.botao-com-aviso').trigger('mouseenter')
    expect(wrapper.find('.aviso-hover').classes()).not.toContain('fechado')
    await wrapper.find('input[value="amigos"]').trigger('keyup', { key: 'Escape' })
    expect(wrapper.find('.aviso-hover').classes()).toContain('fechado')

    // Com fotografia já dá IP e o aviso desaparece
    await wrapper.setData({ fotografia: 'foto.jpg', visibilidade: 'publica' })
    expect(wrapper.find('button[type="submit"]').text()).toBe('Registar ação (+10 IP)')
    expect(wrapper.find('.aviso-hover').exists()).toBe(false)

    // Retirar limpa o campo do ficheiro, para se poder escolher o mesmo outra vez
    // (no jsdom o campo começa vazio, por isso finge-se que tem um ficheiro escolhido)
    const campo = wrapper.find('input[type="file"]').element
    Object.defineProperty(campo, 'value', { value: 'C:\\fakepath\\foto.jpg', writable: true })
    await wrapper.find('button.secundario').trigger('click')
    expect(wrapper.vm.fotografia).toBe('')
    expect(campo.value).toBe('')
    expect(wrapper.find('button[type="submit"]').text()).toBe('Registar ação (+0 IP)')
  })

  it('Atividades só mostra as concluídas dos últimos 30 dias, e os dados ficam guardados', async () => {
    const legacy = preparar()
    fazerAtividade(legacy, 1, 'privada', '')
    const opcoes = { global: { stubs: { RouterLink: true } } }

    // No próprio dia: aparece, com o aviso do "!"
    let wrapper = mount(AtividadesView, opcoes)
    expect(wrapper.text()).toContain('Concluídas nos últimos 30 dias (1)')
    expect(wrapper.find('.aviso-historico').text()).toContain('ficam aqui durante ' + DIAS_CONCLUIDAS_VISIVEIS + ' dias')

    // Ao fim de 29 dias ainda aparece (a data passa pelo 1 de janeiro, o que não muda nada aqui)
    legacy.avancarDias(DIAS_CONCLUIDAS_VISIVEIS - 1)
    wrapper = mount(AtividadesView, opcoes)
    expect(wrapper.text()).toContain('Concluídas nos últimos 30 dias (1)')

    // Uma segunda atividade feita agora aparece em primeiro
    fazerAtividade(legacy, 2, 'privada', '')
    wrapper = mount(AtividadesView, opcoes)
    expect(wrapper.text()).toContain('Concluídas nos últimos 30 dias (2)')
    const antiga = legacy.atividadesConcluidas[0].titulo
    const recente = legacy.atividadesConcluidas[1].titulo
    expect(wrapper.text().indexOf(recente)).toBeLessThan(wrapper.text().indexOf(antiga))

    // Ao fim de 30 dias, a primeira desaparece e a recente fica
    legacy.avancarDias(1)
    wrapper = mount(AtividadesView, opcoes)
    expect(wrapper.text()).toContain('Concluídas nos últimos 30 dias (1)')
    expect(wrapper.text()).not.toContain(antiga)
    expect(wrapper.text()).toContain(recente)

    // Ao fim de mais 30 dias já não há nenhuma visível, mas as duas continuam guardadas na store
    legacy.avancarDias(DIAS_CONCLUIDAS_VISIVEIS)
    wrapper = mount(AtividadesView, opcoes)
    expect(wrapper.text()).toContain('Concluídas nos últimos 30 dias (0)')
    expect(wrapper.text()).toContain('Não concluíste nenhuma atividade nos últimos')
    expect(legacy.atividadesConcluidas.length).toBe(2)
  })

  it('Palavra-passe: 8 caracteres, maiúscula, minúscula, número e carácter especial', () => {
    expect(palavraPasseValida('Test@123')).toBe(true)
    expect(palavraPasseValida('Ação#2030')).toBe(true)
    expect(palavraPasseValida('test@123')).toBe(false) // sem maiúscula
    expect(palavraPasseValida('TEST@123')).toBe(false) // sem minúscula
    expect(palavraPasseValida('Test@abc')).toBe(false) // sem número
    expect(palavraPasseValida('Test1234')).toBe(false) // sem carácter especial
    expect(palavraPasseValida('Te@1abc')).toBe(false) // só 7 caracteres
    expect(palavraPasseValida('Test 123')).toBe(false) // o espaço não é carácter especial
    // Cada regra diz se está cumprida
    const regras = regrasPalavraPasse('test')
    expect(regras.length).toBe(5)
    expect(regras.filter((regra) => regra.cumprida).length).toBe(1) // só a minúscula
  })

  it('Contas: a conta de teste existe, o email não se repete e a sessão guarda só o id', () => {
    localStorage.clear()
    sessionStorage.clear()
    // A conta de teste é criada no arranque
    prepararContas()
    const teste = procurarConta(EMAIL_TESTE, 'Test@123')
    expect(teste.id).toBe(1)
    expect(procurarConta(EMAIL_TESTE, 'outra')).toBe(undefined)

    // Conta nova e email repetido
    const nova = criarConta('linda@exemplo.pt', 'Legacy#2030')
    expect(nova.id).toBe(2)
    expect(() => criarConta('linda@exemplo.pt', 'Legacy#2030')).toThrow('Já existe uma conta com este email.')

    // Sessão
    expect(obterContaSessao()).toBe(null)
    iniciarSessao(nova.id)
    expect(sessionStorage.getItem('legacy-idConta')).toBe('2')
    expect(obterContaSessao()).toEqual({ id: 2, email: 'linda@exemplo.pt' })
    expect(eContaTeste(obterContaSessao())).toBe(false)
    iniciarSessao(teste.id)
    expect(eContaTeste(obterContaSessao())).toBe(true)
    terminarSessao()
    expect(obterContaSessao()).toBe(null)
  })

  it('Criar conta e Entrar mostram os erros e iniciam a sessão', async () => {
    localStorage.clear()
    sessionStorage.clear()
    prepararContas()
    // Router a fingir: guarda a página para onde se mandou ir
    const router = {
      destino: null,
      push(rota) {
        this.destino = rota
      },
    }
    const opcoes = { global: { mocks: { $router: router }, stubs: { RouterLink: true } } }

    // Criar conta: palavra-passe fraca, depois uma boa
    const criar = mount(CriarContaView, opcoes)
    await criar.find('#conta-email').setValue('linda@exemplo.pt')
    await criar.find('#conta-palavra-passe').setValue('legacy')
    expect(criar.findAll('.regras .cumprida').length).toBe(1)
    await criar.find('form').trigger('submit')
    expect(criar.find('.erro').text()).toContain('ainda não cumpre todas as regras')
    await criar.find('#conta-palavra-passe').setValue('Legacy#2030')
    expect(criar.findAll('.regras .cumprida').length).toBe(5)
    await criar.find('form').trigger('submit')
    expect(obterContaSessao().email).toBe('linda@exemplo.pt')
    expect(router.destino).toEqual({ name: 'inicio' })

    // Entrar: palavra-passe errada, depois a certa (o email aceita maiúsculas)
    terminarSessao()
    const entrar = mount(EntrarView, opcoes)
    await entrar.find('#entrar-email').setValue('Test@Email.com')
    await entrar.find('#entrar-palavra-passe').setValue('errada')
    await entrar.find('form').trigger('submit')
    expect(entrar.find('.erro').text()).toContain('não estão certos')
    await entrar.find('#entrar-palavra-passe').setValue('Test@123')
    router.destino = null
    await entrar.find('form').trigger('submit')
    expect(eContaTeste(obterContaSessao())).toBe(true)
    expect(router.destino).toEqual({ name: 'inicio' })
    terminarSessao()
  })

  it('Router: sem sessão só se abrem Entrar e Criar conta; com sessão segue o onboarding', async () => {
    localStorage.clear()
    sessionStorage.clear()
    prepararContas()
    const legacy = preparar()

    // Sem sessão
    await router.push('/perfil')
    expect(router.currentRoute.value.name).toBe('entrar')
    await router.push('/criar-conta')
    expect(router.currentRoute.value.name).toBe('criarConta')

    // Com sessão (conta normal): Entrar e Criar conta levam ao início, e as outras páginas abrem
    const nova = criarConta('linda@exemplo.pt', 'Legacy#2030')
    iniciarSessao(nova.id)
    await router.push('/entrar')
    expect(router.currentRoute.value.name).toBe('inicio')
    await router.push('/perfil')
    expect(router.currentRoute.value.name).toBe('perfil')
    expect(legacy.idConta).toBe(nova.id)
    expect(legacy.nome).toBe('Linda') // o jogo de antes das contas ficou com esta conta
    expect(legacy.tempoSimulado).toBe(false)

    // Ao mudar para a conta de teste, a guarda troca de jogo
    iniciarSessao(1)
    await router.push('/atividades')
    expect(legacy.idConta).toBe(1)
    expect(legacy.tempoSimulado).toBe(true)
    expect(legacy.nome).toBe('')

    // Sem onboarding (o jogo da conta de teste está vazio), tudo leva ao onboarding
    expect(router.currentRoute.value.name).toBe('onboarding')
    terminarSessao()
  })

  it('Só a conta de teste vê o botão para avançar 30 dias', async () => {
    const legacy = preparar()
    const opcoes = { global: { stubs: { RouterLink: true } } }

    // Outra conta: o menu não tem o botão
    let wrapper = mount(BotaoAcoes, opcoes)
    await wrapper.find('button.mais').trigger('click')
    expect(wrapper.find('button.teste').exists()).toBe(false)

    // Conta de teste (tempo simulado): o botão avança a data
    legacy.trocarConta(1, true)
    legacy.concluirOnboarding({ nome: 'Teste', tempo: '', areas: [], preferencias: [], atividades: [1, 4, 16] })
    legacy.hoje = '2026-12-14'
    wrapper = mount(BotaoAcoes, opcoes)
    await wrapper.find('button.mais').trigger('click')
    expect(wrapper.find('button.teste').text()).toBe('Avançar ' + DIAS_AVANCO_TESTE + ' dias')
    await wrapper.find('button.teste').trigger('click')
    expect(legacy.hoje).toBe('2027-01-13')
  })

  it('Cada conta tem o seu jogo, e só a conta de teste avança o tempo', () => {
    localStorage.clear()
    const pinia = createPinia()
    setActivePinia(pinia)
    const legacy = preparar()
    // Faz o mesmo que o watch de main.js: guarda o jogo ativo na chave da conta
    const guardar = () => guardarJogo(pinia.state.value.legacy)
    // O jogo que já existia passa a ser da primeira conta normal que entra
    legacy.trocarConta(2, false)
    expect(legacy.nome).toBe('Linda')
    expect(legacy.tempoSimulado).toBe(false)
    expect(() => legacy.avancarTempoTeste(30)).toThrow('Só a conta de teste pode avançar o tempo.')
    expect(legacy.hoje).toBe('2026-12-14')
    guardar()

    // A conta de teste começa com um jogo novo, e só ela avança o tempo
    legacy.trocarConta(1, true)
    expect(legacy.onboardingFeito).toBe(false)
    expect(legacy.nome).toBe('')
    expect(legacy.tempoSimulado).toBe(true)
    legacy.concluirOnboarding({ nome: 'Teste', tempo: '', areas: [], preferencias: [], atividades: [1, 4, 16] })
    legacy.hoje = '2026-12-14'
    legacy.avancarTempoTeste(30)
    expect(legacy.hoje).toBe('2027-01-13')
    guardar()

    // Ao voltar à primeira conta, o jogo dela está como estava
    legacy.trocarConta(2, false)
    expect(legacy.nome).toBe('Linda')
    expect(legacy.hoje).toBe('2026-12-14')
    expect(legacy.tempoSimulado).toBe(false)

    // E o da conta de teste também
    guardar()
    legacy.trocarConta(1, true)
    expect(legacy.nome).toBe('Teste')
    expect(legacy.hoje).toBe('2027-01-13')

    // Recomeçar apaga o jogo, mas a conta e o tempo simulado ficam
    legacy.recomecar()
    expect(legacy.onboardingFeito).toBe(false)
    expect(legacy.idConta).toBe(1)
    expect(legacy.tempoSimulado).toBe(true)
  })

  it('Um jogo sem dono nunca vai para a conta de teste, nem com uma data no futuro', () => {
    localStorage.clear()
    let legacy = preparar()
    legacy.trocarConta(1, true)
    expect(legacy.onboardingFeito).toBe(false) // a conta de teste começa do zero

    setActivePinia(createPinia())
    legacy = preparar()
    legacy.hoje = '2999-01-01' // jogo de antes das contas, com a data no futuro
    legacy.trocarConta(2, false)
    expect(legacy.onboardingFeito).toBe(false) // a conta normal começa do zero

    // Um jogo vazio sem dono não tapa o jogo que a conta já tem guardado
    guardarJogo({ idConta: 3, nome: 'Ana', onboardingFeito: true })
    setActivePinia(createPinia())
    legacy = useLegacyStore()
    legacy.trocarConta(3, false)
    expect(legacy.nome).toBe('Ana')
    expect(legacy.onboardingFeito).toBe(true)
  })

  it('A carta de dezembro conta as atividades do ano, mesmo as que já saíram da lista', () => {
    const legacy = preparar()
    legacy.hoje = '2026-02-10'
    legacy.inicioHistorico = '2026-02-10'
    fazerAtividade(legacy, 1, 'privada', '')
    legacy.irParaData('2026-11-01')
    fazerAtividade(legacy, 2, 'privada', '')
    // A de fevereiro tem mais de 30 dias (já não aparece na página Atividades), mas continua guardada
    expect(legacy.atividadesConcluidas.length).toBe(2)
    legacy.irParaData('2027-01-01')
    const carta = legacy.cartasRecebidas.find((c) => c.tipo === 'dezembro')
    expect(carta.paragrafos.join(' ')).toContain('concluíste 2 atividade(s), em 2 ODS diferente(s). Fizeste a diferença.')
  })

  it('A carta de dezembro dá os parabéns e diz os ODS mais praticados do ano', () => {
    const catalogo = useCatalogoStore()
    const legacy = preparar()
    legacy.hoje = '2026-03-01'
    legacy.inicioHistorico = '2026-03-01'
    // ODS 6 três vezes, ODS 13 duas vezes, ODS 4 e ODS 1 uma vez (no empate, fica o ODS 1, que tem o número mais baixo)
    fazerAtividade(legacy, 6, 'privada', '')
    fazerAtividade(legacy, 13, 'privada', '')
    fazerAtividade(legacy, 6, 'privada', '')
    fazerAtividade(legacy, 4, 'privada', '')
    legacy.irParaData('2026-04-01')
    fazerAtividade(legacy, 13, 'privada', '')
    fazerAtividade(legacy, 6, 'privada', '')
    fazerAtividade(legacy, 1, 'privada', '')
    expect(legacy.odsMaisPraticados(2026)).toEqual([
      { odsId: 6, vezes: 3 },
      { odsId: 13, vezes: 2 },
      { odsId: 1, vezes: 1 },
    ])
    legacy.irParaData('2027-01-01')
    const texto = legacy.cartasRecebidas.find((c) => c.tipo === 'dezembro').paragrafos.join(' ')
    expect(texto).toContain('Parabéns!')
    expect(texto).toContain('concluíste 7 atividade(s), em 4 ODS diferente(s).')
    expect(texto).toContain('Os ODS que mais praticaste foram: ODS 6 (' + catalogo.procurarODS(6).nome + '), ODS 13 (')
    expect(texto).toContain(catalogo.procurarODS(6).frase)
    // Um ano com um só ODS
    fazerAtividade(legacy, 2, 'privada', '')
    legacy.irParaData('2028-01-01')
    const umODS = legacy.cartasRecebidas.find((c) => c.titulo === 'Carta de dezembro de 2027').paragrafos.join(' ')
    expect(umODS).toContain('O ODS que mais praticaste foi o ODS 2 (' + catalogo.procurarODS(2).nome + ').')
    // Um ano sem atividades não tem parabéns
    legacy.irParaData('2029-01-01')
    const calma = legacy.cartasRecebidas.find((c) => c.titulo === 'Carta de dezembro de 2028').paragrafos.join(' ')
    expect(calma).not.toContain('Parabéns')
    expect(calma).toContain('Este ano foi mais calmo')
  })

  it('Perfil: email da conta, terminar sessão e modo de cores', async () => {
    localStorage.clear()
    sessionStorage.clear()
    prepararContas()
    preparar()
    iniciarSessao(1)
    const legacy = useLegacyStore()
    // Router a fingir: guarda a página para onde se mandou ir
    const router = {
      destino: null,
      push(rota) {
        this.destino = rota
      },
    }
    const wrapper = mount(PerfilView, { global: { mocks: { $router: router }, stubs: { RouterLink: true, RouterView: true } } })
    expect(wrapper.text()).toContain('Email: ' + EMAIL_TESTE)

    // O modo de cores começa no claro e muda na store
    expect(legacy.tema).toBe('claro')
    await wrapper.find('input[value="escuro"]').setValue()
    expect(legacy.tema).toBe('escuro')
    await wrapper.find('input[value="automatico"]').setValue()
    expect(legacy.tema).toBe('automatico')

    // Terminar sessão
    const sair = wrapper.findAll('button').find((botao) => botao.text() === 'Terminar sessão')
    await sair.trigger('click')
    expect(obterContaSessao()).toBe(null)
    expect(router.destino).toEqual({ name: 'entrar' })
  })

  it('Onboarding: o modo de cores escolhe-se no passo 1 e começa no claro', async () => {
    localStorage.clear()
    const legacy = preparar()
    const wrapper = mount(OnboardingView)
    expect(wrapper.text()).toContain('Modo de cores')
    expect(wrapper.find('input[value="claro"]').element.checked).toBe(true)
    await wrapper.find('input[value="escuro"]').setValue()
    expect(legacy.tema).toBe('escuro')
  })

  it('Cada conta tem o seu tema, e uma conta nova começa no claro', () => {
    localStorage.clear()
    const pinia = createPinia()
    setActivePinia(pinia)
    const legacy = preparar()
    legacy.trocarConta(2, false)
    legacy.mudarTema('escuro')
    guardarJogo(pinia.state.value.legacy)
    // Outra conta, no mesmo navegador: começa no claro
    legacy.trocarConta(3, false)
    expect(legacy.tema).toBe('claro')
    guardarJogo(pinia.state.value.legacy)
    // Ao voltar à primeira conta, o tema dela volta
    legacy.trocarConta(2, false)
    expect(legacy.tema).toBe('escuro')
    // Recomeçar do zero volta ao claro
    legacy.recomecar()
    expect(legacy.tema).toBe('claro')
  })

  it('OdsIcone mostra o estado como classe', () => {
    const wrapper = mount(OdsIcone, { props: { odsId: 7, estado: 'reacendido' } })
    expect(wrapper.attributes('alt')).toBe('ODS 7')
    expect(wrapper.classes()).toContain('reacendido')
    expect(wrapper.attributes('src')).toContain('ods-07.svg')
  })
})
