<template>
  <!-- Página Comunidade: validar provas, as tuas provas e feed -->
  <section>
    <h1>Comunidade</h1>

    <!-- Validar provas de outras pessoas (ninguém valida as próprias provas) -->
    <h2>Validar provas</h2>
    <p class="secundario-texto">Validações hoje: {{ legacy.usosHoje.validacoes }} de {{ limites.validacoes }}</p>
    <div v-if="proximaProva" class="cartao prova">
      <div class="foto">📷 Fotografia de {{ proximaProva.autor }}</div>
      <div>
        <h3>{{ proximaProva.titulo }}</h3>
        <p class="secundario-texto">{{ proximaProva.autor }} · ODS {{ proximaProva.odsId }} · {{ nomesVisibilidade[proximaProva.visibilidade] }}</p>
        <p>A fotografia mostra esta ação?</p>
        <div class="botoes">
          <button @click="validar('sim')">Sim</button>
          <button class="secundario" @click="validar('nao')">Não</button>
        </div>
      </div>
    </div>
    <p v-else class="secundario-texto">Não há mais provas para rever. Obrigado pela ajuda!</p>

    <!-- As minhas provas partilhadas com fotografia -->
    <h2>As tuas provas em validação</h2>
    <p v-if="minhasProvas.length === 0" class="secundario-texto">
      Ainda não partilhaste nenhuma fotografia. As provas são privadas por defeito.
    </p>
    <div v-for="prova in minhasProvas" :key="prova.id" class="cartao">
      <strong>{{ prova.titulo }}</strong>
      <span v-if="prova.estado === 'validada'" class="etiqueta validada" title="Validada pela comunidade">✔ Validada</span>
      <p class="secundario-texto">
        {{ formatarData(prova.data) }} · {{ nomesVisibilidade[prova.visibilidade] }} · {{ prova.ip }} IP ·
        {{ nomesEstadosProva[prova.estado] }} · Sim: {{ prova.votosSim }} · Não: {{ prova.votosNao }}
      </p>
      <!-- No protótipo, os votos das outras pessoas são simulados -->
      <div v-if="prova.estado === 'a_espera'" class="simulacao">
        Simular o voto de outra pessoa:
        <button class="secundario" @click="legacy.votarProva(prova.id, 'sim')">+1 sim</button>
        <button class="secundario" @click="legacy.votarProva(prova.id, 'nao')">+1 não</button>
      </div>
    </div>

    <!-- Feed com as ações públicas -->
    <h2>Feed</h2>
    <div v-for="publicacao in feed" :key="publicacao.chave" class="cartao publicacao">
      <OdsIcone :odsId="publicacao.odsId" :tamanho="32" />
      <span><strong>{{ publicacao.autor }}</strong> concluiu "{{ publicacao.titulo }}"</span>
      <span class="secundario-texto">{{ formatarData(publicacao.data) }}</span>
    </div>

    <!-- Os eventos têm uma página própria -->
    <RouterLink :to="{ name: 'eventos' }" class="cartao link-eventos">
      <strong>Eventos</strong> · Os teus eventos e o código de presença →
    </RouterLink>
  </section>
</template>

<script>
import OdsIcone from '../components/OdsIcone.vue'
import { useCatalogoStore } from '../stores/catalogo'
import { useLegacyStore } from '../stores/legacy'
import { LIMITES } from '../utils/regras'
import { useNotificacoesStore } from '../stores/notificacoes'
import { formatarData } from '../utils/datas'
import { NOMES_VISIBILIDADE, NOMES_ESTADOS_PROVA } from '../utils/textos'

export default {
  components: { OdsIcone },
  data() {
    return {
      catalogo: useCatalogoStore(),
      legacy: useLegacyStore(),
      notificacoes: useNotificacoesStore(),
      limites: LIMITES,
      nomesVisibilidade: NOMES_VISIBILIDADE,
      nomesEstadosProva: NOMES_ESTADOS_PROVA,
    }
  },
  computed: {
    // A primeira prova da comunidade em que ainda não votei
    proximaProva() {
      for (const prova of this.catalogo.provasComunidade) {
        const jaVotei = this.legacy.provasValidadas.find((validacao) => validacao.provaId === prova.id)
        if (!jaVotei) return prova
      }
      return null
    },
    // As minhas provas com fotografia partilhada
    minhasProvas() {
      return this.legacy.provas.filter((prova) => prova.fotografia !== '' && (prova.visibilidade !== 'privada' || prova.estado === 'rejeitada'))
    },
    // Ações públicas (minhas e da comunidade)
    feed() {
      const lista = []
      for (const prova of this.legacy.provas) {
        if (prova.visibilidade === 'publica') {
          lista.push({ chave: 'eu' + prova.id, autor: 'Tu', titulo: prova.titulo, odsId: prova.odsId, data: prova.data })
        }
      }
      for (const prova of this.catalogo.provasComunidade) {
        if (prova.visibilidade === 'publica') {
          lista.push({ chave: 'c' + prova.id, autor: prova.autor, titulo: prova.titulo, odsId: prova.odsId, data: prova.data })
        }
      }
      // As mais recentes primeiro
      return lista.sort((a, b) => {
        if (a.data > b.data) return -1
        if (a.data < b.data) return 1
        return 0
      })
    },
  },
  methods: {
    formatarData(data) {
      return formatarData(data)
    },
    // Voto "sim" ou "não" na prova de outra pessoa
    validar(voto) {
      try {
        this.legacy.validarProvaComunidade(this.proximaProva.id, voto)
        this.notificacoes.sucesso('Validação registada. Aqui está a prova seguinte.')
      } catch (erro) {
        this.notificacoes.erro(erro.message)
      }
    },
  },
}
</script>

<style scoped>
.prova {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.foto {
  width: 160px;
  height: 120px;
  background: var(--subtil);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-size: 0.85rem;
  padding: 8px;
}

.validada {
  margin-left: 6px;
  background: var(--marca-subtil);
  color: var(--marca-hover);
}

.simulacao {
  background: var(--subtil);
  padding: 8px;
  border-radius: 8px;
  font-size: 0.9rem;
}

.publicacao {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  margin-bottom: 8px;
}

.publicacao .secundario-texto {
  margin-left: auto;
}

.link-eventos {
  display: block;
  color: var(--texto);
  text-decoration: none;
}

.link-eventos:hover {
  border-color: var(--marca);
}
</style>
