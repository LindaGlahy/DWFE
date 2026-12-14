import { defineStore } from 'pinia'
import { useCatalogoStore } from './catalogo'
import { hojeReal, somarDias, diasEntre, nomeMes } from '@/utils/datas'

// Pilares da Agenda 2030 usados como áreas de interesse (GDD 5.2)
export const PILARES = {
  pessoas: [1, 2, 3, 4, 5],
  planeta: [6, 12, 13, 14, 15],
  prosperidade: [7, 8, 9, 10, 11],
  paz: [16],
  parcerias: [17],
}

export const NOMES_PILARES = {
  pessoas: 'Pessoas',
  planeta: 'Planeta',
  prosperidade: 'Prosperidade',
  paz: 'Paz',
  parcerias: 'Parcerias',
}

// Quanto custa cada uso de IP (o sorteio custa menos do que escolher uma tarefa)
export const CUSTOS = { troca: 3, tarefa: 5, sorteio: 3 }

// Limites por dia
export const LIMITES = { trocas: 3, sorteios: 3, validacoes: 10, acoesSemFoto: 3 }

// Máximo de ODS a brilhar ao mesmo tempo
export const MAX_BRILHAR = 5

// Último dia da Agenda 2030
const FIM_AGENDA = '2030-12-31'

// IP ganhos ao registar uma ação (GDD 7.1)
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

export function pilarDoODS(odsId) {
  for (const pilar in PILARES) {
    if (PILARES[pilar].includes(Number(odsId))) return pilar
  }
  return ''
}

function escolherAoAcaso(lista) {
  if (lista.length === 0) return null
  return lista[Math.floor(Math.random() * lista.length)]
}

export const useLegacyStore = defineStore('legacy', {
  state: () => ({
    nome: '',
    onboardingFeito: false,
    hoje: '', // data simulada 'AAAA-MM-DD'
    inicioHistorico: '',
    proximoId: 1,

    // Onboarding
    tempoDisponivel: '', // 'ate1h', '1a3h' ou 'mais3h'
    areasInteresse: [],
    preferencias: [], // 'casa', 'sem_deslocacoes', 'sem_custos', 'sem_esforco'
    naoEParaMim: [], // ids de atividades que deixam de aparecer

    // { id, atividadeId, odsId, titulo, estado: 'por_fazer' | 'concluida', dataAdicao, dataConclusao, origem }
    listaAtividades: [],

    // Estados dos 17 ODS (chave = número do ODS)
    estadoODS: {},
    atividadesPorODS: {},
    ultimaAtividadeODS: {},

    cardsEscolha: null, // { continuar: idAtividade, explorar: idAtividade }
    historicoEscolhas: { continuar: 0, explorar: 0 },

    // { id, itemId, titulo, odsId, fotografia, visibilidade, estado, votosSim, votosNao, data, ip }
    provas: [],
    saldoIP: 0,

    sugestaoDiaria: null, // id da atividade sugerida hoje
    usosHoje: { trocas: 0, sorteios: 0, validacoes: 0, acoesSemFoto: 0 },
    sorteioAtual: null, // { atividadeId, odsId }

    tituloAtual: 'Por definir',
    cartasRecebidas: [],
    legados: [], // { ano, legado }

    pedidosAjuda: [], // { odsId, atividadeId }
    eventosInscritos: [], // ids dos eventos em que me inscrevi
    eventosFeitos: [], // ids dos eventos com presença registada
    provasValidadas: [], // votos que dei nas provas da comunidade { provaId, voto }
    avisos: [], // mensagens curtas por mostrar { id, titulo, texto }
  }),

  getters: {
    // Quantos ODS estão a brilhar (o reacendido também brilha, com anel dourado)
    odsABrilhar: (state) => {
      let total = 0
      for (let id = 1; id <= 17; id++) {
        if (state.estadoODS[id] === 'a_brilhar' || state.estadoODS[id] === 'reacendido') total++
      }
      return total
    },

    // ODS com mais atividades concluídas
    temaDominante: (state) => {
      let melhor = null
      let maximo = 0
      for (let id = 1; id <= 17; id++) {
        if (state.atividadesPorODS[id] > maximo) {
          maximo = state.atividadesPorODS[id]
          melhor = id
        }
      }
      return melhor
    },

    // ODS com mais atividades concluídas num período ('2026-11' para um mês, '2026' para um ano)
    odsDoMes: (state) => (periodo) => {
      const contagem = {}
      let melhor = null
      for (const item of state.listaAtividades) {
        if (item.estado === 'concluida' && item.dataConclusao.startsWith(periodo)) {
          if (!contagem[item.odsId]) contagem[item.odsId] = 0
          contagem[item.odsId]++
          if (melhor === null || contagem[item.odsId] > contagem[melhor]) melhor = item.odsId
        }
      }
      return melhor
    },

    // Legado da temporada a partir da percentagem de escolhas de explorar
    padraoLegado: (state) => {
      const total = state.historicoEscolhas.continuar + state.historicoEscolhas.explorar
      if (total < 10) return null
      const percentagem = (state.historicoEscolhas.explorar / total) * 100
      if (percentagem < 35) return 'especialista'
      if (percentagem > 65) return 'explorador'
      return 'equilibrado'
    },

    // Verifica o saldo e os limites do dia antes de gastar IP
    podeGastar: (state) => (uso) => {
      if (state.saldoIP < CUSTOS[uso]) return false
      if (uso === 'troca' && state.usosHoje.trocas >= LIMITES.trocas) return false
      if (uso === 'sorteio' && state.usosHoje.sorteios >= LIMITES.sorteios) return false
      return true
    },

    atividadesPorFazer: (state) => state.listaAtividades.filter((item) => item.estado === 'por_fazer'),

    atividadesConcluidas: (state) => state.listaAtividades.filter((item) => item.estado === 'concluida'),

    cartasPorLer: (state) => state.cartasRecebidas.filter((carta) => !carta.lida).length,

    // ODS a esmorecer ou apagados (os por descobrir não contam como falha)
    odsEmAberto: (state) => {
      const lista = []
      for (let id = 1; id <= 17; id++) {
        if (state.estadoODS[id] === 'a_esmorecer' || state.estadoODS[id] === 'apagado') lista.push(id)
      }
      return lista
    },

    // A atividade cabe no tempo e nas preferências indicados no onboarding?
    eElegivel: (state) => (atividade) => {
      if (state.naoEParaMim.includes(atividade.id)) return false
      if (state.tempoDisponivel === 'ate1h' && atividade.minutos > 60) return false
      if (state.tempoDisponivel === '1a3h' && atividade.minutos > 180) return false
      if (state.preferencias.includes('casa') && !atividade.casa) return false
      if (state.preferencias.includes('sem_deslocacoes') && atividade.deslocacao) return false
      if (state.preferencias.includes('sem_custos') && atividade.custo) return false
      if (state.preferencias.includes('sem_esforco') && atividade.esforco) return false
      return true
    },

    // Atividades do catálogo que são elegíveis e que ainda não estão por fazer na lista
    atividadesElegiveis() {
      const catalogo = useCatalogoStore()
      const porFazer = this.atividadesPorFazer.map((item) => item.atividadeId)
      return catalogo.atividades.filter((atividade) => this.eElegivel(atividade) && !porFazer.includes(atividade.id))
    },

    // Está na lista por fazer?
    estaNaLista() {
      return (atividadeId) => {
        const item = this.atividadesPorFazer.find((item) => item.atividadeId === atividadeId)
        return item !== undefined
      }
    },
  },

  actions: {
    // ---------- Onboarding ----------

    definirTempoDisponivel(escalao) {
      this.tempoDisponivel = escalao
    },

    definirAreasInteresse(areas) {
      this.areasInteresse = areas
    },

    definirPreferencias(lista) {
      this.preferencias = lista
    },

    iniciarODS() {
      for (let id = 1; id <= 17; id++) {
        this.estadoODS[id] = 'por_descobrir'
        this.atividadesPorODS[id] = 0
        this.ultimaAtividadeODS[id] = null
      }
    },

    concluirOnboarding(dados) {
      this.nome = dados.nome
      this.definirTempoDisponivel(dados.tempo)
      this.definirAreasInteresse(dados.areas)
      this.definirPreferencias(dados.preferencias)
      this.iniciarODS()
      this.hoje = hojeReal()
      this.inicioHistorico = this.hoje

      for (const id of dados.atividades) {
        this.adicionarAtividade(id, 'onboarding')
      }

      this.onboardingFeito = true
      this.gerarCartaBoasVindas()
      this.gerarSugestao()
    },

    recomecar() {
      this.$reset()
    },

    // ---------- Tempo ----------

    // Sempre que a aplicação abre: acerta a data e recalcula os estados dos ODS
    abrirApp() {
      if (!this.onboardingFeito) return
      const real = hojeReal()
      if (real > this.hoje) {
        this.avancarDias(diasEntre(this.hoje, real))
      }
      this.atualizarEstadosODS()
    },

    avancarDias(n) {
      for (let i = 0; i < n; i++) {
        this.hoje = somarDias(this.hoje, 1)
        this.novoDia()
      }
    },

    irParaData(data) {
      while (this.hoje < data) {
        this.hoje = somarDias(this.hoje, 1)
        this.novoDia()
      }
    },

    novoDia() {
      this.reiniciarDia()
      this.atualizarEstadosODS()
      this.expirarProvas()
      this.verificarCartas()
      this.gerarSugestao()
    },

    reiniciarDia() {
      this.usosHoje.trocas = 0
      this.usosHoje.sorteios = 0
      this.usosHoje.validacoes = 0
      this.usosHoje.acoesSemFoto = 0
    },

    // ---------- IP ----------

    ganharIP(quantidade) {
      this.saldoIP = this.saldoIP + quantidade
    },

    gastarIP(uso) {
      this.saldoIP = this.saldoIP - CUSTOS[uso]
    },

    // Lança um erro com a explicação quando não é possível gastar
    verificarGasto(uso) {
      if (this.saldoIP < CUSTOS[uso]) {
        throw new Error('Precisas de ' + CUSTOS[uso] + ' IP. Regista uma ação para ganhar mais.')
      }
      if (uso === 'troca' && this.usosHoje.trocas >= LIMITES.trocas) {
        throw new Error('Já trocaste a sugestão ' + LIMITES.trocas + ' vezes hoje. Amanhã há mais.')
      }
      if (uso === 'sorteio' && this.usosHoje.sorteios >= LIMITES.sorteios) {
        throw new Error('Já fizeste os ' + LIMITES.sorteios + ' sorteios de hoje. Amanhã há mais.')
      }
    },

    // ---------- Lista de atividades ----------

    adicionarAtividade(atividadeId, origem) {
      const catalogo = useCatalogoStore()
      const atividade = catalogo.procurarAtividade(atividadeId)
      if (!atividade) return false
      // Não repete uma atividade que já está por fazer
      if (this.estaNaLista(atividade.id)) return false

      this.listaAtividades.push({
        id: this.proximoId,
        atividadeId: atividade.id,
        odsId: atividade.odsId,
        titulo: atividade.titulo,
        estado: 'por_fazer',
        dataAdicao: this.hoje,
        dataConclusao: null,
        origem: origem,
      })
      this.proximoId++
      return true
    },

    // Acrescentar uma tarefa escolhida do catálogo custa IP
    comprarTarefa(atividadeId) {
      this.verificarGasto('tarefa')
      if (this.estaNaLista(Number(atividadeId))) {
        throw new Error('Esta atividade já está na tua lista.')
      }
      this.gastarIP('tarefa')
      this.adicionarAtividade(atividadeId, 'tarefa')
    },

    removerAtividade(itemId) {
      this.listaAtividades = this.listaAtividades.filter((item) => item.id !== itemId)
    },

    marcarNaoEParaMim(atividadeId) {
      if (!this.naoEParaMim.includes(atividadeId)) {
        this.naoEParaMim.push(atividadeId)
      }
      if (this.sugestaoDiaria === atividadeId) {
        this.gerarSugestao()
      }
      if (this.sorteioAtual !== null && this.sorteioAtual.atividadeId === atividadeId) {
        this.sorteioAtual = null
      }
    },

    // ---------- Registo de ações ----------

    registarAcao(itemId, visibilidade, fotografia) {
      const item = this.listaAtividades.find((item) => item.id === Number(itemId))
      if (!item || item.estado === 'concluida') {
        throw new Error('Esta atividade já foi registada.')
      }

      const temFoto = fotografia !== ''
      let ip = calcularIP(visibilidade, temFoto)
      let semIP = false

      // No máximo três ações sem fotografia dão IP por dia
      if (!temFoto) {
        if (this.usosHoje.acoesSemFoto < LIMITES.acoesSemFoto) {
          this.usosHoje.acoesSemFoto++
        } else {
          ip = 0
          semIP = true
        }
      }

      // Só a fotografia partilhada vai a validação
      let estado = 'concluida'
      if (temFoto && visibilidade !== 'privada') {
        estado = 'a_espera'
      }

      this.provas.push({
        id: this.proximoId,
        itemId: item.id,
        titulo: item.titulo,
        odsId: item.odsId,
        fotografia: fotografia,
        visibilidade: visibilidade,
        estado: estado,
        votosSim: 0,
        votosNao: 0,
        data: this.hoje,
        ip: ip,
      })
      this.proximoId++

      item.estado = 'concluida'
      item.dataConclusao = this.hoje
      this.ganharIP(ip)
      this.concluirAtividade(item.odsId)

      return { ip: ip, semIP: semIP }
    },

    // O que acontece depois de qualquer atividade concluída
    concluirAtividade(odsId) {
      this.registarAtividadeODS(odsId)
      this.atualizarTitulo()
      this.gerarCards()
    },

    // ---------- Estados dos ODS ----------

    registarAtividadeODS(odsId) {
      const antes = this.estadoODS[odsId]
      this.atividadesPorODS[odsId]++
      this.ultimaAtividadeODS[odsId] = this.hoje

      if (antes === 'apagado') {
        this.reacenderODS(odsId)
      } else if (antes !== 'reacendido') {
        this.estadoODS[odsId] = 'a_brilhar'
      }

      // O pedido de ajuda deste ODS deixa de fazer sentido
      this.pedidosAjuda = this.pedidosAjuda.filter((pedido) => pedido.odsId !== Number(odsId))

      this.verificarLimiteBrilho(Number(odsId))
    },

    reacenderODS(odsId) {
      const catalogo = useCatalogoStore()
      this.estadoODS[odsId] = 'reacendido'
      this.adicionarAviso(
        'ODS ' + odsId + ' reacendido',
        catalogo.procurarODS(odsId).nome + ' voltou a brilhar, agora com um anel dourado. Recuperaste um objetivo que se tinha apagado.',
      )
    },

    // Só cinco ODS podem brilhar: o sexto empurra o mais antigo para "a esmorecer"
    verificarLimiteBrilho(odsNovo) {
      if (this.odsABrilhar <= MAX_BRILHAR) return

      let maisAntigo = null
      for (let id = 1; id <= 17; id++) {
        const estado = this.estadoODS[id]
        if (id !== odsNovo && (estado === 'a_brilhar' || estado === 'reacendido')) {
          if (maisAntigo === null || this.ultimaAtividadeODS[id] < this.ultimaAtividadeODS[maisAntigo]) {
            maisAntigo = id
          }
        }
      }

      const catalogo = useCatalogoStore()
      this.estadoODS[maisAntigo] = 'a_esmorecer'
      this.criarPedidoAjuda(maisAntigo)
      this.adicionarAviso(
        'Só cinco podem brilhar',
        'Com o ODS ' + odsNovo + ' a brilhar, ' + catalogo.procurarODS(maisAntigo).nome +
          ' (ODS ' + maisAntigo + '), o que tinha a atividade mais antiga, começou a esmorecer. Uma atividade chega para o recuperar.',
      )
    },

    // Calculado a partir da última atividade de cada ODS
    atualizarEstadosODS() {
      const catalogo = useCatalogoStore()
      for (let id = 1; id <= 17; id++) {
        const estado = this.estadoODS[id]
        const ultima = this.ultimaAtividadeODS[id]
        if (estado !== 'por_descobrir' && estado !== 'apagado' && ultima) {
          const dias = diasEntre(ultima, this.hoje)
          if (dias > 30) {
            this.estadoODS[id] = 'apagado'
            this.pedidosAjuda = this.pedidosAjuda.filter((pedido) => pedido.odsId !== id)
            this.adicionarAviso(
              'ODS ' + id + ' apagou-se',
              catalogo.procurarODS(id).nome + ' perdeu a cor. Pode voltar a acender com uma só atividade.',
            )
          } else if (dias > 7 && (estado === 'a_brilhar' || estado === 'reacendido')) {
            this.estadoODS[id] = 'a_esmorecer'
            this.criarPedidoAjuda(id)
          }
        }
      }
    },

    // ---------- Pedido de ajuda de um ODS (ST04) ----------

    criarPedidoAjuda(odsId) {
      const jaExiste = this.pedidosAjuda.find((pedido) => pedido.odsId === odsId)
      if (jaExiste) return

      // Uma atividade simples desse ODS: a mais curta das que cabem nas preferências
      const catalogo = useCatalogoStore()
      let opcoes = catalogo.atividadesDoODS(odsId).filter((atividade) => this.eElegivel(atividade))
      if (opcoes.length === 0) opcoes = catalogo.atividadesDoODS(odsId)
      let maisCurta = opcoes[0]
      for (const atividade of opcoes) {
        if (atividade.minutos < maisCurta.minutos) maisCurta = atividade
      }
      this.pedidosAjuda.push({ odsId: odsId, atividadeId: maisCurta.id })
    },

    aceitarPedido(odsId) {
      const pedido = this.pedidosAjuda.find((pedido) => pedido.odsId === odsId)
      if (!pedido) return
      this.adicionarAtividade(pedido.atividadeId, 'pedido')
      this.ignorarPedido(odsId)
    },

    ignorarPedido(odsId) {
      this.pedidosAjuda = this.pedidosAjuda.filter((pedido) => pedido.odsId !== odsId)
    },

    // ---------- Dois cards (ST02) ----------

    gerarCards() {
      const catalogo = useCatalogoStore()
      const elegiveis = this.atividadesElegiveis
      const tema = this.temaDominante

      // Card de continuar: uma atividade do tema dominante
      let opcoesContinuar = elegiveis.filter((atividade) => atividade.odsId === tema)
      if (opcoesContinuar.length === 0) {
        opcoesContinuar = catalogo.atividadesDoODS(tema).filter((atividade) => !this.estaNaLista(atividade.id))
      }

      // Card de explorar: um ODS por descobrir ou a esmorecer
      const odsExplorar = []
      for (let id = 1; id <= 17; id++) {
        if (id !== tema && (this.estadoODS[id] === 'por_descobrir' || this.estadoODS[id] === 'a_esmorecer')) {
          odsExplorar.push(id)
        }
      }
      let opcoesExplorar = elegiveis.filter((atividade) => odsExplorar.includes(atividade.odsId))
      if (opcoesExplorar.length === 0) {
        opcoesExplorar = elegiveis.filter((atividade) => atividade.odsId !== tema)
      }

      const continuar = escolherAoAcaso(opcoesContinuar)
      const explorar = escolherAoAcaso(opcoesExplorar)
      if (continuar === null || explorar === null) {
        this.cardsEscolha = null
        return
      }
      this.cardsEscolha = { continuar: continuar.id, explorar: explorar.id }
    },

    escolherCard(tipo) {
      if (this.cardsEscolha === null) return
      this.historicoEscolhas[tipo]++
      this.adicionarAtividade(this.cardsEscolha[tipo], tipo)
      this.cardsEscolha = null
      this.atualizarTitulo()
    },

    // ---------- Título (ST08) ----------

    atualizarTitulo() {
      const tema = this.temaDominante
      if (tema === null) return

      const catalogo = useCatalogoStore()
      const ods = catalogo.procurarODS(tema)
      let titulo = ods.titulo

      // O padrão das escolhas acrescenta um qualificativo
      const total = this.historicoEscolhas.continuar + this.historicoEscolhas.explorar
      if (total >= 3) {
        const percentagem = (this.historicoEscolhas.explorar / total) * 100
        if (percentagem < 35) {
          titulo = titulo + ', de raiz funda'
        } else if (percentagem > 65) {
          titulo = titulo + ', de olhar largo'
        } else {
          titulo = titulo + ', em equilíbrio'
        }
      }

      if (titulo === this.tituloAtual) return

      // Só se mostra o ecrã de novo título quando muda o ramo (o tema dominante)
      if (!this.tituloAtual.startsWith(ods.titulo)) {
        this.adicionarAviso(
          'Novo título: ' + ods.titulo,
          'O teu ramo é agora ' + catalogo.procurarODS(tema).nome + ' (ODS ' + tema + '), do pilar ' +
            NOMES_PILARES[pilarDoODS(tema)] + '.',
        )
      }
      this.tituloAtual = titulo
    },

    // ---------- Sugestão do dia (ST03) ----------

    gerarSugestao() {
      const elegiveis = this.atividadesElegiveis.filter((atividade) => atividade.id !== this.sugestaoDiaria)

      // Dá prioridade às áreas de interesse
      let opcoes = elegiveis
      if (this.areasInteresse.length > 0) {
        opcoes = elegiveis.filter((atividade) => this.areasInteresse.includes(pilarDoODS(atividade.odsId)))
        if (opcoes.length === 0) opcoes = elegiveis
      }

      const escolhida = escolherAoAcaso(opcoes)
      if (escolhida === null) {
        this.sugestaoDiaria = null
      } else {
        this.sugestaoDiaria = escolhida.id
      }
    },

    trocarSugestao() {
      this.verificarGasto('troca')
      this.gastarIP('troca')
      this.usosHoje.trocas++
      this.gerarSugestao()
    },

    aceitarSugestao() {
      return this.adicionarAtividade(this.sugestaoDiaria, 'sugestao')
    },

    // ---------- Sorteio (ST10) ----------

    sortearAtividade() {
      // Ainda há um sorteio por decidir
      if (this.sorteioAtual !== null) return
      this.verificarGasto('sorteio')

      const elegiveis = this.atividadesElegiveis

      // Os ODS com atividades elegíveis têm todos a mesma probabilidade
      const odsComAtividades = []
      for (const atividade of elegiveis) {
        if (!odsComAtividades.includes(atividade.odsId)) odsComAtividades.push(atividade.odsId)
      }
      if (odsComAtividades.length === 0) {
        throw new Error('Não há atividades que caibam no teu tempo e nas tuas preferências.')
      }

      const odsId = escolherAoAcaso(odsComAtividades)
      const atividade = escolherAoAcaso(elegiveis.filter((atividade) => atividade.odsId === odsId))

      this.gastarIP('sorteio')
      this.usosHoje.sorteios++
      this.sorteioAtual = { atividadeId: atividade.id, odsId: odsId }
    },

    guardarSorteio() {
      if (this.sorteioAtual === null) return
      this.adicionarAtividade(this.sorteioAtual.atividadeId, 'sorteio')
      this.sorteioAtual = null
    },

    // Os IP gastos perdem-se
    rejeitarSorteio() {
      this.sorteioAtual = null
    },

    // ---------- Validação das provas ----------

    // Votos de outros utilizadores nas minhas provas (simulados no protótipo)
    votarProva(provaId, voto) {
      const prova = this.provas.find((prova) => prova.id === provaId)
      if (!prova || prova.estado !== 'a_espera') return

      if (voto === 'sim') {
        prova.votosSim++
      } else {
        prova.votosNao++
      }

      if (prova.votosSim === 3) {
        prova.estado = 'validada'
        prova.ip = prova.ip + 5
        this.ganharIP(5)
        this.adicionarAviso('Prova validada', 'A comunidade validou "' + prova.titulo + '". Recebeste um bónus de 5 IP.')
      } else if (prova.votosNao === 3) {
        this.acertarIP(provaId)
        this.adicionarAviso(
          'Prova não validada',
          'Desta vez a prova não foi validada. A ação continua no teu perfil, em privado, e o ODS continua aceso.',
        )
      }
    },

    // Uma prova rejeitada passa a privada e fica com os 2 IP de uma ação privada
    acertarIP(provaId) {
      const prova = this.provas.find((prova) => prova.id === provaId)
      prova.estado = 'rejeitada'
      prova.visibilidade = 'privada'
      this.saldoIP = this.saldoIP - (prova.ip - 2)
      if (this.saldoIP < 0) this.saldoIP = 0
      prova.ip = 2
    },

    // Sem três votos em 14 dias, a prova fica não validada e mantém os IP
    expirarProvas() {
      for (const prova of this.provas) {
        if (prova.estado === 'a_espera' && diasEntre(prova.data, this.hoje) >= 14) {
          prova.estado = 'nao_validada'
          this.adicionarAviso(
            'Prova sem votos suficientes',
            '"' + prova.titulo + '" não juntou três votos em 14 dias. A ação fica como estava, com os mesmos IP.',
          )
        }
      }
    },

    // Validar as provas de outras pessoas (até 10 por dia)
    validarProvaComunidade(provaId, voto) {
      const jaVotei = this.provasValidadas.find((validacao) => validacao.provaId === provaId)
      if (jaVotei) return
      if (this.usosHoje.validacoes >= LIMITES.validacoes) {
        throw new Error('Já fizeste as ' + LIMITES.validacoes + ' validações de hoje. Volta amanhã.')
      }
      this.provasValidadas.push({ provaId: provaId, voto: voto })
      this.usosHoje.validacoes++
    },

    // ---------- Eventos (ST09) ----------

    inscreverEvento(eventoId) {
      if (!this.eventosInscritos.includes(eventoId)) {
        this.eventosInscritos.push(eventoId)
      }
    },

    cancelarInscricao(eventoId) {
      this.eventosInscritos = this.eventosInscritos.filter((id) => id !== eventoId)
    },

    participarEvento(codigo) {
      const catalogo = useCatalogoStore()
      const evento = catalogo.eventos.find((evento) => evento.codigo === codigo.trim().toUpperCase())
      if (!evento) {
        throw new Error('Código não encontrado. Confirma o código com o organizador.')
      }
      if (this.eventosFeitos.includes(evento.id)) {
        throw new Error('Já registaste a tua presença neste evento.')
      }

      this.eventosFeitos.push(evento.id)
      this.listaAtividades.push({
        id: this.proximoId,
        atividadeId: null,
        odsId: evento.odsId,
        titulo: evento.titulo,
        estado: 'concluida',
        dataAdicao: this.hoje,
        dataConclusao: this.hoje,
        origem: 'evento',
      })
      this.proximoId++
      this.ganharIP(evento.ip)
      this.concluirAtividade(evento.odsId)
      return evento
    },

    // ---------- Avisos ----------

    adicionarAviso(titulo, texto) {
      this.avisos.push({ id: this.proximoId, titulo: titulo, texto: texto })
      this.proximoId++
    },

    fecharAviso(id) {
      this.avisos = this.avisos.filter((aviso) => aviso.id !== id)
    },

    fecharTodosAvisos() {
      this.avisos = []
    },

    // ---------- Cartas do "eu de 2030" ----------

    guardarCarta(tipo, titulo, paragrafos, passoAtividadeId, legado) {
      this.cartasRecebidas.push({
        id: this.proximoId,
        tipo: tipo,
        titulo: titulo,
        data: this.hoje,
        paragrafos: paragrafos,
        passoAtividadeId: passoAtividadeId,
        legado: legado,
        lida: false,
        envolvimento: false,
      })
      this.proximoId++
    },

    // Dia 1 de cada mês chega uma carta; a 1 de janeiro chega a de dezembro; a 31/12/2030 chega a final
    verificarCartas() {
      if (this.hoje === FIM_AGENDA) {
        this.gerarCartaFinal()
        return
      }
      if (this.hoje > FIM_AGENDA) return
      if (this.hoje.slice(8, 10) !== '01') return

      const mesAnterior = somarDias(this.hoje, -1).slice(0, 7)
      if (this.hoje.slice(5, 7) === '01') {
        this.gerarCartaDezembro(Number(mesAnterior.slice(0, 4)))
      } else {
        this.gerarCarta(mesAnterior)
      }
    },

    // Um passo possível: atividade simples de um ODS em aberto, ou uma qualquer elegível
    escolherPasso() {
      const catalogo = useCatalogoStore()
      for (const id of this.odsEmAberto) {
        const opcoes = catalogo.atividadesDoODS(id).filter((atividade) => this.eElegivel(atividade))
        if (opcoes.length > 0) return opcoes[0]
      }
      return escolherAoAcaso(this.atividadesElegiveis)
    },

    // Frases sobre o que ficou por fazer: no máximo dois ODS, sem culpa
    frasesEmAberto() {
      const catalogo = useCatalogoStore()
      const frases = []
      const emAberto = this.odsEmAberto.slice(0, 2)
      for (const id of emAberto) {
        frases.push(catalogo.procurarODS(id).falta + ' (ODS ' + id + ')')
      }
      if (frases.length > 0) {
        frases.unshift('Há coisas que ainda estão por fazer, e está tudo bem:')
      }
      return frases
    },

    // Resumo do que foi feito num período ('2026-11' ou '2026')
    resumoPeriodo(periodo) {
      const feitas = this.atividadesConcluidas.filter((item) => item.dataConclusao.startsWith(periodo))
      const odsDiferentes = []
      for (const item of feitas) {
        if (!odsDiferentes.includes(item.odsId)) odsDiferentes.push(item.odsId)
      }
      return { atividades: feitas.length, ods: odsDiferentes.length }
    },

    gerarCartaBoasVindas() {
      const titulos = this.atividadesPorFazer.map((item) => item.titulo)
      const paragrafos = [
        'Olá, ' + this.nome + '.',
        'Sou tu, em 2030. Escrevo-te de um futuro que ainda não está decidido.',
        'O mundo que te vou descrever depende do que fizeres a partir de hoje. Não precisas de fazer tudo: ninguém consegue.',
      ]
      if (titulos.length > 0) {
        paragrafos.push('Escolheste começar por: ' + titulos.join(', ') + '. É um bom começo.')
      }
      paragrafos.push('Todos os meses, no dia 1, vou contar-te como está o mundo deste lado.')
      paragrafos.push('Até já,')
      paragrafos.push('Tu, em 2030')
      const passo = escolherAoAcaso(this.atividadesElegiveis)
      let passoId = null
      if (passo !== null) passoId = passo.id
      this.guardarCarta('boas_vindas', 'Uma carta de 2030', paragrafos, passoId, null)
    },

    gerarCarta(mes) {
      const catalogo = useCatalogoStore()
      const resumo = this.resumoPeriodo(mes)
      const paragrafos = ['Olá, ' + this.nome + '.']

      if (resumo.atividades === 0) {
        paragrafos.push('Este mês foi mais calmo por aí. Não faz mal: daqui de 2030 sei que voltas sempre.')
      } else {
        paragrafos.push(
          'Em ' + nomeMes(mes) + ' concluíste ' + resumo.atividades + ' atividade(s), em ' + resumo.ods +
            ' ODS diferente(s). Daqui consigo ver o efeito.',
        )
        // Frase que muda com o ODS mais ativo do mês
        paragrafos.push(catalogo.procurarODS(this.odsDoMes(mes)).frase)
      }

      const emAberto = this.frasesEmAberto()
      for (const frase of emAberto) paragrafos.push(frase)

      const passo = this.escolherPasso()
      let passoId = null
      if (passo !== null) {
        passoId = passo.id
        paragrafos.push('Um passo possível para este mês: ' + passo.titulo + '.')
      }
      paragrafos.push('Até ao próximo mês,')
      paragrafos.push('Tu, em 2030')

      this.guardarCarta('mensal', 'Carta de ' + nomeMes(mes), paragrafos, passoId, null)
    },

    // Texto do legado, ligado às escolhas concretas da temporada
    textoLegado(legado) {
      const explorar = this.historicoEscolhas.explorar
      const total = this.historicoEscolhas.continuar + this.historicoEscolhas.explorar
      let texto = ''
      if (legado === 'especialista') {
        texto = 'O teu legado deste ano é o de especialista. Foste a fundo naquilo que conhecias, e isso nota-se.'
      } else if (legado === 'explorador') {
        texto = 'O teu legado deste ano é o de explorador. Abriste caminho em objetivos que quase ninguém visitava.'
      } else {
        texto = 'O teu legado deste ano é o de equilíbrio. Aprofundaste uns temas sem perder outros de vista.'
      }
      return texto + ' Em ' + total + ' escolhas, decidiste explorar ' + explorar + ' vezes.'
    },

    // Fecha a temporada: calcula o legado e recomeça as escolhas
    fecharTemporada(ano) {
      let legado = null
      // O legado só se revela com pelo menos três meses de histórico e dez escolhas
      if (diasEntre(this.inicioHistorico, this.hoje) >= 90) {
        legado = this.padraoLegado
      }
      let texto = 'Ainda é cedo para revelar o teu legado: o padrão ainda é curto. Vai revelar-se no fim da próxima temporada.'
      if (legado !== null) {
        texto = this.textoLegado(legado)
      }
      this.legados.push({ ano: ano, legado: legado })
      this.historicoEscolhas.continuar = 0
      this.historicoEscolhas.explorar = 0
      return { legado: legado, texto: texto }
    },

    gerarCartaDezembro(ano) {
      const catalogo = useCatalogoStore()
      const resumo = this.resumoPeriodo(String(ano))
      const paragrafos = [
        'Olá, ' + this.nome + '.',
        'Chegou ao fim a temporada de ' + ano + '. Este ano concluíste ' + resumo.atividades +
          ' atividade(s), em ' + resumo.ods + ' ODS diferente(s).',
      ]
      const odsDoAno = this.odsDoMes(String(ano))
      if (odsDoAno !== null) {
        paragrafos.push(catalogo.procurarODS(odsDoAno).frase)
      }

      const fecho = this.fecharTemporada(ano)
      paragrafos.push(fecho.texto)

      const passo = this.escolherPasso()
      let passoId = null
      if (passo !== null) {
        passoId = passo.id
        paragrafos.push('Para começar o novo ano, um passo possível: ' + passo.titulo + '.')
      }
      paragrafos.push('Feliz ano novo,')
      paragrafos.push('Tu, em 2030')

      this.guardarCarta('dezembro', 'Carta de dezembro de ' + ano, paragrafos, passoId, fecho.legado)
    },

    gerarCartaFinal() {
      const catalogo = useCatalogoStore()
      const fecho = this.fecharTemporada(2030)
      const paragrafos = [
        'Olá, ' + this.nome + '.',
        'Hoje é 31 de dezembro de 2030. Já não te escrevo do futuro: chegámos ao mesmo dia.',
        'Ao todo concluíste ' + this.atividadesConcluidas.length + ' atividade(s). ' + fecho.texto,
      ]

      for (const temporada of this.legados) {
        if (temporada.legado === null) {
          paragrafos.push('Em ' + temporada.ano + ' ainda estavas a encontrar o teu caminho.')
        } else {
          paragrafos.push('Em ' + temporada.ano + ' o teu legado foi o de ' + temporada.legado + '.')
        }
      }

      const aBrilhar = []
      for (let id = 1; id <= 17; id++) {
        if (this.estadoODS[id] === 'a_brilhar' || this.estadoODS[id] === 'reacendido') {
          aBrilhar.push(catalogo.procurarODS(id).nome)
        }
      }
      if (aBrilhar.length > 0) {
        paragrafos.push('Os objetivos que mantiveste vivos: ' + aBrilhar.join(', ') + '.')
      }
      paragrafos.push('O mundo não ficou perfeito, mas ficou diferente. E parte dessa diferença foste tu.')
      paragrafos.push('Obrigado,')
      paragrafos.push('Tu')

      this.guardarCarta('final', 'A carta final', paragrafos, null, fecho.legado)
    },

    abrirCarta(cartaId) {
      const carta = this.cartasRecebidas.find((carta) => carta.id === cartaId)
      if (carta) carta.lida = true
    },

    // Escolher a atividade proposta na carta conta como envolvimento
    registarEnvolvimentoCarta(cartaId) {
      const carta = this.cartasRecebidas.find((carta) => carta.id === cartaId)
      if (!carta || carta.passoAtividadeId === null) return false
      this.adicionarAtividade(carta.passoAtividadeId, 'carta')
      carta.envolvimento = true
      return true
    },
  },

  persist: true,
})
