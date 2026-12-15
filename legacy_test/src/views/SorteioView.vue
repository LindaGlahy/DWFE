<template>
  <!-- Página Sorteio (ST10): sortear com o botão ou com a barra de espaços -->
  <!-- O ecrã recebe o foco para se poder sortear com a barra de espaços -->
  <section
    ref="ecra"
    class="sorteio"
    tabindex="0"
    aria-labelledby="titulo-sorteio"
    :style="{ background: corFundo, color: corTexto }"
    @keyup.space.self="sortear"
  >
    <!-- Antes de sortear -->
    <template v-if="legacy.sorteioAtual === null">
      <h1 id="titulo-sorteio">Sortear uma atividade</h1>
      <p>Por {{ custos.sorteio }} IP, menos do que custa escolher uma tarefa, recebes uma atividade ao acaso que cabe no teu tempo e nas tuas preferências.</p>
      <p class="secundario-texto">Tens {{ legacy.saldoIP }} IP · Sorteios hoje: {{ legacy.usosHoje.sorteios }} de {{ limites.sorteios }}</p>
      <button :disabled="!legacy.podeGastar('sorteio')" @click="sortear">Sortear ({{ custos.sorteio }} IP)</button>
      <p class="secundario-texto">ou carrega na barra de espaços</p>
    </template>

    <!-- Atividade sorteada -->
    <template v-else>
      <OdsIcone :odsId="legacy.sorteioAtual.odsId" :tamanho="96" class="icone" />
      <p>ODS {{ ods.id }} · {{ ods.nome }}</p>
      <h1 id="titulo-sorteio">{{ atividade.titulo }}</h1>
      <p>{{ atividade.descricao }}</p>
      <p>{{ atividade.minutos }} min</p>
      <div class="botoes centrados">
        <button class="branco" @click="guardar">Guardar</button>
        <button class="branco" @click="rejeitar">Rejeitar (perdes os IP)</button>
        <button class="branco" @click="naoEParaMim">Não é para mim</button>
      </div>
    </template>

  </section>
</template>

<script>
import OdsIcone from '../components/OdsIcone.vue'
import { useCatalogoStore } from '../stores/catalogo'
import { useLegacyStore } from '../stores/legacy'
import { CUSTOS, LIMITES } from '../utils/regras'
import { useNotificacoesStore } from '../stores/notificacoes'

export default {
  components: { OdsIcone },
  data() {
    return {
      catalogo: useCatalogoStore(),
      legacy: useLegacyStore(),
      notificacoes: useNotificacoesStore(),
      custos: CUSTOS,
      limites: LIMITES,
    }
  },
  computed: {
    // ODS e atividade sorteados
    ods() {
      return this.catalogo.procurarODS(this.legacy.sorteioAtual.odsId)
    },
    atividade() {
      return this.catalogo.procurarAtividade(this.legacy.sorteioAtual.atividadeId)
    },
    // A cor do ODS sorteado cobre o ecrã
    corFundo() {
      if (this.legacy.sorteioAtual === null) return 'var(--superficie)'
      return this.ods.cor
    },
    // Texto branco nos ODS de cor escura e escuro nos de cor clara (campo textoClaro de ods.json, escolhido pelo contraste)
    corTexto() {
      if (this.legacy.sorteioAtual === null) return 'var(--texto)'
      if (this.ods.textoClaro) return 'var(--branco)'
      return 'var(--escuro)'
    },
  },
  // O ecrã fica com o foco para a barra de espaços funcionar
  mounted() {
    this.$refs.ecra.focus()
  },
  methods: {
    // Ações do sorteio (depois de cada uma, o foco volta ao ecrã)
    sortear() {
      try {
        this.legacy.sortearAtividade()
      } catch (erro) {
        this.notificacoes.erro(erro.message)
      }
      this.$refs.ecra.focus()
    },
    guardar() {
      this.legacy.guardarSorteio()
      this.notificacoes.sucesso('Guardada na tua lista de atividades.')
      this.$refs.ecra.focus()
    },
    rejeitar() {
      this.legacy.rejeitarSorteio()
      this.notificacoes.sucesso('Sorteio rejeitado. Os IP gastos não são devolvidos.')
      this.$router.push({ name: 'atividades' })
    },
    naoEParaMim() {
      this.legacy.marcarNaoEParaMim(this.legacy.sorteioAtual.atividadeId)
      this.notificacoes.sucesso('Essa atividade não volta a aparecer nas sugestões e nos sorteios.')
      this.$refs.ecra.focus()
    },
  },
}
</script>

<style scoped>
.sorteio {
  min-height: 70vh;
  border-radius: 16px;
  padding: 32px 16px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: background 0.4s, color 0.4s;
}

/* Contorno quando o navegador mostra o foco (teclado): por dentro do ecrã,
   na cor do texto, que contrasta com o fundo */
.sorteio:focus-visible {
  outline: 3px solid currentColor;
  outline-offset: -8px;
}

.icone {
  border: 3px solid currentColor;
}

.centrados {
  justify-content: center;
}

button.branco {
  background: var(--branco);
  color: var(--escuro);
}

/* O fundo fica branco nos dois temas; ao passar o rato, o texto fica sublinhado */
button.branco:hover {
  background: var(--branco);
  text-decoration: underline;
}
</style>
