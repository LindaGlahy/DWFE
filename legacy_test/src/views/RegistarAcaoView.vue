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
    <form v-else-if="item.estado === 'por_fazer'" class="cartao" @submit.prevent="registar">
      <h1>Registar ação</h1>
      <p><strong>{{ item.titulo }}</strong> · ODS {{ item.odsId }}</p>

      <h3>Fotografia (opcional)</h3>
      <input type="file" accept="image/*" @change="escolherFoto($event)" />
      <p v-if="fotografia !== ''" class="secundario-texto">
        Fotografia: {{ fotografia }}
        <button type="button" class="secundario" @click="fotografia = ''">Retirar</button>
      </p>

      <h3>Quem pode ver?</h3>
      <label class="opcao">
        <input v-model="visibilidade" type="radio" value="privada" /> Privada (só tu) · <strong>2 IP</strong>
      </label>
      <label class="opcao">
        <input v-model="visibilidade" type="radio" value="amigos" /> Amigos · <strong>4 IP</strong>, ou 7 com fotografia
      </label>
      <label class="opcao">
        <input v-model="visibilidade" type="radio" value="publica" /> Pública · <strong>6 IP</strong>, ou 10 com fotografia
      </label>

      <p class="secundario-texto">
        Ações sem fotografia com IP hoje: {{ legacy.usosHoje.acoesSemFoto }} de {{ limites.acoesSemFoto }}.
        Só a fotografia partilhada vai a validação e pode receber o bónus de 5 IP.
      </p>

      <button type="submit">Registar ação (+{{ ipPrevisto }} IP)</button>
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
    // O custo (ou ganho) aparece antes da ação
    ipPrevisto() {
      if (this.fotografia === '' && this.legacy.usosHoje.acoesSemFoto >= LIMITES.acoesSemFoto) return 0
      return calcularIP(this.visibilidade, this.fotografia !== '')
    },
  },
  methods: {
    // No protótipo guarda-se só o nome do ficheiro da fotografia
    escolherFoto(evento) {
      if (evento.target.files.length > 0) {
        this.fotografia = evento.target.files[0].name
      }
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
