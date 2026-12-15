<template>
  <!-- Painel lateral de um ODS (rota filha /perfil/ods/:id), por cima do perfil -->
  <div class="fundo-painel" @click.self="fechar">
    <aside v-if="ods" ref="painel" class="painel" tabindex="-1" @keyup.esc="fechar">
      <!-- Pilar e botão de fechar -->
      <div class="topo">
        <span class="pilar">ODS {{ ods.id }} · {{ nomesPilares[pilar] }}</span>
        <button class="fechar" aria-label="Fechar" @click="fechar">✕</button>
      </div>

      <div class="cabecalho">
        <OdsIcone :odsId="ods.id" :estado="estado" :tamanho="80" />
        <h2>{{ ods.nome }}</h2>
      </div>
      <span :class="['estado', estado]">{{ nomesEstados[estado] }}</span>

      <p>{{ ods.descricao }}</p>
      <p class="secundario-texto">{{ textoUltima }}</p>

      <!-- Três atividades deste ODS -->
      <h3 class="subtitulo">Três coisas para começar</h3>
      <RouterLink
        v-for="atividade in tresAtividades"
        :key="atividade.id"
        :to="{ name: 'ods', params: { id: ods.id } }"
        class="atividade"
      >
        <OdsIcone :odsId="ods.id" :tamanho="48" />
        <div>
          <strong>{{ atividade.titulo }}</strong>
          <p class="secundario-texto">ODS {{ ods.id }} · {{ atividade.minutos }} min · {{ atividade.custo ? 'Com custos' : 'Grátis' }}</p>
        </div>
      </RouterLink>

      <!-- Página completa do ODS -->
      <RouterLink :to="{ name: 'ods', params: { id: ods.id } }" class="botao ver-todas">Ver atividades deste ODS</RouterLink>
    </aside>
  </div>
</template>

<script>
import OdsIcone from '../components/OdsIcone.vue'
import { useCatalogoStore } from '../stores/catalogo'
import { useLegacyStore } from '../stores/legacy'
import { pilarDoODS } from '../utils/regras'
import { diasEntre } from '../utils/datas'
import { NOMES_PILARES, NOMES_ESTADOS_ODS } from '../utils/textos'

export default {
  components: { OdsIcone },
  data() {
    return {
      catalogo: useCatalogoStore(),
      legacy: useLegacyStore(),
      nomesPilares: NOMES_PILARES,
      nomesEstados: NOMES_ESTADOS_ODS,
    }
  },
  computed: {
    // ODS escolhido no endereço (/perfil/ods/:id)
    ods() {
      return this.catalogo.procurarODS(this.$route.params.id)
    },
    estado() {
      return this.legacy.estadoODS[this.ods.id]
    },
    pilar() {
      return pilarDoODS(this.ods.id)
    },
    // Texto com a data da última atividade
    textoUltima() {
      const ultima = this.legacy.ultimaAtividadeODS[this.ods.id]
      if (!ultima) return 'Ainda não tens atividades neste ODS.'
      const dias = diasEntre(ultima, this.legacy.hoje)
      if (dias === 0) return 'Última atividade hoje.'
      if (dias === 1) return 'Última atividade ontem.'
      return 'Última atividade há ' + dias + ' dias.'
    },
    // As três primeiras atividades deste ODS que não foram marcadas como "Não é para mim"
    tresAtividades() {
      const lista = this.catalogo.atividadesDoODS(this.ods.id).filter((atividade) => !this.legacy.naoEParaMim.includes(atividade.id))
      return lista.slice(0, 3)
    },
  },
  mounted() {
    // Com o foco no painel, a tecla Esc fecha-o
    if (this.$refs.painel) this.$refs.painel.focus()
  },
  methods: {
    // Fechar o painel é voltar ao perfil
    fechar() {
      this.$router.push({ name: 'perfil' })
    },
  },
}
</script>

<style scoped>
.fundo-painel {
  position: fixed;
  inset: 0;
  background: rgba(15, 24, 43, 0.35);
  z-index: 25;
}

.painel {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: 440px;
  max-width: 100%;
  background: var(--superficie);
  padding: 24px;
  overflow-y: auto;
  box-shadow: -4px 0 16px rgba(15, 24, 43, 0.2);
  display: flex;
  flex-direction: column;
  animation: entrar 0.25s ease-out;
}

.painel:focus {
  outline: none;
}

@keyframes entrar {
  from {
    transform: translateX(100%);
  }
  to {
    transform: translateX(0);
  }
}

.topo {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.pilar,
.subtitulo {
  color: var(--marca-texto);
  font-family: 'Noto Sans', system-ui, sans-serif;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.fechar {
  background: none;
  color: var(--texto);
  font-size: 1.3rem;
  padding: 4px 8px;
}

.fechar:hover {
  background: var(--subtil);
}

.cabecalho {
  display: flex;
  align-items: center;
  gap: 16px;
  margin: 16px 0 12px;
}

.cabecalho h2 {
  margin: 0;
}

.estado {
  align-self: flex-start;
  padding: 4px 14px;
  border: 1px solid var(--contorno);
  border-radius: 999px;
  font-size: 0.9rem;
}

.estado.reacendido {
  border-color: var(--dourado);
}

.subtitulo {
  margin: 16px 0 8px;
}

.atividade {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  margin-bottom: 12px;
  border: 1px solid var(--contorno);
  border-radius: var(--raio);
  color: var(--texto);
  text-decoration: none;
}

.atividade:hover {
  border-color: var(--marca);
}

.atividade p {
  margin: 2px 0 0;
}

.ver-todas {
  margin-top: auto;
  text-align: center;
  padding: 14px;
}
</style>
