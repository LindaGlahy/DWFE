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
import { useLegacyStore } from '../stores/legacy'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'inicio', component: InicioView },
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
