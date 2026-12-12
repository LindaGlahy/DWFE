import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import CatalogoView from '../views/CatalogoView.vue'
import JogoView from '../views/JogoView.vue'
import AdminView from '../views/AdminView.vue'
import { useUsersStore } from '../stores/users'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: { name: 'catalogo' } },
    { path: '/login', name: 'login', component: LoginView },
    {
      path: '/games',
      name: 'catalogo',
      component: CatalogoView,
      meta: { requiresAuth: true },
    },
    {
      path: '/games/:id',
      name: 'jogo',
      component: JogoView,
      meta: { requiresAuth: true },
    },
    {
      path: '/admin',
      name: 'admin',
      component: AdminView,
      meta: { requiresAuth: true, requiresAdmin: true },
    },
    { path: '/:pathMatch(.*)*', redirect: { name: 'catalogo' } },
  ],
})

router.beforeEach((to) => {
  const users = useUsersStore()
  if (to.meta.requiresAuth && !users.autenticado) {
    return { name: 'login' }
  }
  // Também protege a administração quando o endereço é escrito diretamente
  if (to.meta.requiresAdmin && !users.eAdmin) {
    return { name: 'catalogo' }
  }
})

export default router
