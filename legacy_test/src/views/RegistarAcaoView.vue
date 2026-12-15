<template>
  <!-- Página Registar ação: fotografia, visibilidade e IP -->
  <section>
    <RouterLink :to="{ name: 'atividades' }">← Atividades</RouterLink>

    <p v-if="!item" class="erro">Esta atividade não existe na tua lista.</p>

    <!-- Depois do registo -->
    <div v-else-if="resultado" class="cartao">
      <h1>Ação registada!</h1>
      <OdsIcone :odsId="item.odsId" :estado="legacy.estadoODS[item.odsId]" :tamanho="96" class="acende" />
      <p>O ODS {{ item.odsId }}, {{ ods.nome }}, acendeu no teu perfil.</p>
      <p v-if="resultado.semIP" class="secundario-texto">
        Hoje já tiveste IP por {{ limites.acoesSemFoto }} ações sem fotografia. Esta ação conta para o perfil, mas não dá IP.
      </p>
      <p v-else><span class="etiqueta etiqueta-ip">+{{ resultado.ip }} IP</span></p>
      <p v-if="fotografia !== '' && visibilidade !== 'privada'" class="secundario-texto">
        A tua fotografia foi para validação. Com três votos "sim" recebes mais 5 IP.
      </p>
      <RouterLink class="botao" :to="{ name: 'atividades' }">Voltar às atividades</RouterLink>
    </div>

    <!-- Formulário de registo -->
    <form v-else-if="item.estado === 'por_fazer'" class="cartao" @submit.prevent="registar" @keyup.esc="avisoFechado = true">
      <h1>Registar ação</h1>
      <p><strong>{{ item.titulo }}</strong> · ODS {{ item.odsId }}</p>

      <h3>Fotografia (opcional)</h3>
      <input ref="campoFoto" type="file" accept="image/*" @change="escolherFoto($event)" />
      <p v-if="fotografia !== ''" class="secundario-texto">
        Fotografia: {{ fotografia }}
        <button type="button" class="secundario" @click="retirarFoto">Retirar</button>
      </p>

      <!-- Visibilidade: com o limite do dia atingido, sem fotografia dá 0 IP -->
      <h3>Quem pode ver?</h3>
      <label class="opcao">
        <input v-model="visibilidade" type="radio" value="privada" /> Privada (só tu) ·
        <strong>{{ ipSemFoto('privada') }} IP</strong>
        <template v-if="limiteAtingido">, {{ ipComFoto('privada') }} IP com fotografia</template>
      </label>
      <label class="opcao">
        <input v-model="visibilidade" type="radio" value="amigos" /> Amigos ·
        <strong>{{ ipSemFoto('amigos') }} IP</strong>, ou {{ ipComFoto('amigos') }} com fotografia
      </label>
      <label class="opcao">
        <input v-model="visibilidade" type="radio" value="publica" /> Pública ·
        <strong>{{ ipSemFoto('publica') }} IP</strong>, ou {{ ipComFoto('publica') }} com fotografia
      </label>

      <p class="secundario-texto">
        Ações sem fotografia com IP hoje: {{ legacy.usosHoje.acoesSemFoto }} de {{ limites.acoesSemFoto }}.
        Só a fotografia partilhada vai a validação e pode receber o bónus de 5 IP.
      </p>

      <!-- Botão de registo, com um aviso ao passar o rato quando não dá IP -->
      <div class="botao-com-aviso" @mouseenter="avisoFechado = false" @focusin="avisoFechado = false">
        <button type="submit" :aria-describedby="semIP ? 'aviso-sem-ip' : null">
          Registar ação (+{{ ipPrevisto }} IP)
        </button>
        <span v-if="semIP" id="aviso-sem-ip" role="tooltip" class="aviso-hover" :class="{ fechado: avisoFechado }">
          Esta ação não vai dar IP, porque não tem fotografia e hoje já tiveste IP por
          {{ limites.acoesSemFoto }} ações sem fotografia. Junta uma fotografia para ganhares IP.
        </span>
      </div>
    </form>

    <p v-else class="secundario-texto">Esta atividade já foi registada.</p>
  </section>
</template>

<script>
import OdsIcone from '../components/OdsIcone.vue'
import { useCatalogoStore } from '../stores/catalogo'
import { useLegacyStore } from '../stores/legacy'
import { calcularIP, LIMITES } from '../utils/regras'
import { useNotificacoesStore } from '../stores/notificacoes'

export default {
  components: { OdsIcone },
  data() {
    return {
      catalogo: useCatalogoStore(),
      legacy: useLegacyStore(),
      notificacoes: useNotificacoesStore(),
      limites: LIMITES,
      visibilidade: 'privada', // privada por defeito
      fotografia: '',
      resultado: null,
      avisoFechado: false, // o Esc fecha o aviso do botão
    }
  },
  computed: {
    // Atividade da lista escolhida no endereço (/atividades/:id/registar)
    item() {
      return this.legacy.listaAtividades.find((item) => item.id === Number(this.$route.params.id))
    },
    ods() {
      return this.catalogo.procurarODS(this.item.odsId)
    },
    // Já houve hoje as ações sem fotografia que dão IP
    limiteAtingido() {
      return this.legacy.usosHoje.acoesSemFoto >= this.limites.acoesSemFoto
    },
    // Esta ação não dá IP: não tem fotografia e o limite do dia já foi atingido
    semIP() {
      return this.fotografia === '' && this.limiteAtingido
    },
    // O custo (ou ganho) aparece antes da ação
    ipPrevisto() {
      if (this.fotografia === '') return this.ipSemFoto(this.visibilidade)
      return this.ipComFoto(this.visibilidade)
    },
  },
  methods: {
    // IP de uma ação sem fotografia: 0 quando o limite do dia já foi atingido
    ipSemFoto(visibilidade) {
      if (this.limiteAtingido) return 0
      return calcularIP(visibilidade, false)
    },
    // IP de uma ação com fotografia (valores do regras.js)
    ipComFoto(visibilidade) {
      return calcularIP(visibilidade, true)
    },
    // No protótipo guarda-se só o nome do ficheiro da fotografia
    escolherFoto(evento) {
      if (evento.target.files.length > 0) {
        this.fotografia = evento.target.files[0].name
      }
    },
    // Retira a fotografia e limpa o campo, para se poder escolher o mesmo ficheiro outra vez
    retirarFoto() {
      this.fotografia = ''
      this.$refs.campoFoto.value = ''
      this.avisoFechado = false // o aviso volta a poder aparecer
      this.$refs.campoFoto.focus() // o botão Retirar desaparece, o foco vai para o campo
    },
    // Regista a ação na store e mostra o resultado
    registar() {
      try {
        this.resultado = this.legacy.registarAcao(this.item.id, this.visibilidade, this.fotografia)
      } catch (erro) {
        this.notificacoes.erro(erro.message)
      }
    },
  },
}
</script>

<style scoped>
/* Aviso do botão: aparece ao passar o rato ou com o foco do teclado */
.botao-com-aviso {
  position: relative;
  display: inline-block;
}

.aviso-hover {
  display: none;
  position: absolute;
  bottom: 100%;
  left: 0;
  width: 320px;
  max-width: calc(100vw - 48px);
  margin-bottom: 8px;
  padding: 10px 14px;
  border-radius: var(--raio);
  background: var(--texto);
  color: var(--branco);
  font-size: 0.9rem;
  line-height: 1.4;
}

/* Ponte invisível para o rato poder passar do botão para o aviso */
.aviso-hover::after {
  content: '';
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  height: 8px;
}

.botao-com-aviso:hover .aviso-hover,
.botao-com-aviso:focus-within .aviso-hover {
  display: block;
}

.botao-com-aviso .aviso-hover.fechado {
  display: none;
}

.acende {
  margin: 16px auto;
  animation: acender 1s ease-out;
}

@keyframes acender {
  from {
    transform: scale(0.5);
    filter: grayscale(1);
  }
  to {
    transform: scale(1);
    filter: grayscale(0);
  }
}
</style>
