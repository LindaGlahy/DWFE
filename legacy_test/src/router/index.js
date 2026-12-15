// Rotas da aplicação (Vue Router)

import { createRouter, createWebHistory } from 'vue-router'
import OnboardingView from '../views/OnboardingView.vue'
import InicioView from '../views/InicioView.vue'
import AtividadesView from '../views/AtividadesView.vue'
import CatalogoView from '../views/CatalogoView.vue'
import RegistarAcaoView from '../views/RegistarAcaoView.vue'
import SorteioView from '../views/SorteioView.vue'
import ComunidadeView from '../views/ComunidadeView.vue'
import PerfilView from '../views/PerfilView.vue'
import OdsView from '../views/OdsView.vue'
import OdsPainel from '../views/OdsPainel.vue'
import CartaView from '../views/CartaView.vue'
import EventosView from '../views/EventosView.vue'
import EventoView from '../views/EventoView.vue'
import NaoEncontradoView from '../views/NaoEncontradoView.vue'
import EntrarView from '../views/EntrarView.vue'
import CriarContaView from '../views/CriarContaView.vue'
import { useLegacyStore } from '../stores/legacy'
import { eContaTeste, obterContaSessao } from '../services/contas'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'inicio', component: InicioView },
    // Páginas abertas a quem ainda não entrou
    { path: '/entrar', name: 'entrar', component: EntrarView, meta: { publica: true } },
    { path: '/criar-conta', name: 'criarConta', component: CriarContaView, meta: { publica: true } },
    { path: '/onboarding', name: 'onboarding', component: OnboardingView },
    { path: '/atividades', name: 'atividades', component: AtividadesView },
    { path: '/atividades/catalogo', name: 'catalogo', component: CatalogoView },
    { path: '/atividades/:id/registar', name: 'registar', component: RegistarAcaoView },
    { path: '/sorteio', name: 'sorteio', component: SorteioView },
    { path: '/comunidade', name: 'comunidade', component: ComunidadeView },
    {
      path: '/perfil',
      name: 'perfil',
      component: PerfilView,
      // Rota filha: o painel lateral do ODS abre por cima do perfil
      children: [{ path: 'ods/:id', name: 'perfilOds', component: OdsPainel }],
    },
    { path: '/ods/:id', name: 'ods', component: OdsView },
    { path: '/cartas/:id', name: 'carta', component: CartaView },
    { path: '/eventos', name: 'eventos', component: EventosView },
    { path: '/eventos/:id', name: 'evento', component: EventoView },
    { path: '/:pathMatch(.*)*', name: 'naoEncontrado', component: NaoEncontradoView },
  ],
})

router.beforeEach((to) => {
  const legacy = useLegacyStore()
  const conta = obterContaSessao()
  // Sem sessão, só se podem abrir as páginas Entrar e Criar conta
  if (conta === null && !to.meta.publica) {
    return { name: 'entrar' }
  }
  // Com a sessão iniciada, as páginas Entrar e Criar conta levam ao início
  if (conta !== null && to.meta.publica) {
    return { name: 'inicio' }
  }
  // Sem sessão (nas páginas Entrar e Criar conta), não há mais nada a verificar
  if (conta === null) return
  // Cada conta tem o seu jogo (só o da conta de teste tem o tempo simulado)
  legacy.trocarConta(conta.id, eContaTeste(conta))
  // Sem onboarding, todas as páginas levam ao onboarding
  if (!legacy.onboardingFeito && to.name !== 'onboarding') {
    return { name: 'onboarding' }
  }
  // O onboarding só se faz uma vez
  if (legacy.onboardingFeito && to.name === 'onboarding') {
    return { name: 'inicio' }
  }
})

export default router
