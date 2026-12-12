import { createRouter, createWebHistory } from 'vue-router'
import InicioView from '../views/InicioView.vue'
import RegistoView from '../views/RegistoView.vue'
import LoginView from '../views/LoginView.vue'
import SeriesView from '../views/SeriesView.vue'
import SerieView from '../views/SerieView.vue'
import AdminSeriesView from '../views/AdminSeriesView.vue'
import NaoEncontradoView from '../views/NaoEncontradoView.vue'
import { obterUtilizadorSessao } from '../services/storage.js'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'inicio', component: InicioView },
    { path: '/register', name: 'registo', component: RegistoView },
    { path: '/login', name: 'login', component: LoginView },
    {
      path: '/series',
      name: 'series',
      component: SeriesView,
      meta: { requiresAuth: true },
    },
    {
      path: '/series/:id',
      name: 'serie',
      component: SerieView,
      meta: { requiresAuth: true },
    },
    {
      path: '/admin/series',
      name: 'admin-series',
      component: AdminSeriesView,
      meta: { requiresAuth: true, requiresAdmin: true },
    },
    // Página não encontrada (pública e sempre no fim)
    { path: '/:pathMatch(.*)*', name: 'nao-encontrado', component: NaoEncontradoView },
  ],
})

// Início, login, register e a página não encontrada são públicos (evita ciclos)
router.beforeEach((to) => {
  // obterUtilizadorSessao também valida se a conta da sessão ainda existe
  const utilizador = obterUtilizadorSessao()

  if (to.meta.requiresAuth && !utilizador) {
    return { name: 'login' }
  }
  if (to.meta.requiresAdmin && utilizador.perfil !== 'admin') {
    return { name: 'series', query: { erro: 'acesso' } }
  }
})

export default router
