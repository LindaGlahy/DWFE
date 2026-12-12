import { createRouter, createWebHistory } from 'vue-router'
import InicioView from '../views/InicioView.vue'
import WorkshopsView from '../views/WorkshopsView.vue'
import ContactosView from '../views/ContactosView.vue'
import WorkshopView from '../views/WorkshopView.vue'
import ResumoWorkshop from '../views/ResumoWorkshop.vue'
import ProgramaWorkshop from '../views/ProgramaWorkshop.vue'
import FormadoresWorkshop from '../views/FormadoresWorkshop.vue'
import EdicaoView from '../views/EdicaoView.vue'
import PesquisaView from '../views/PesquisaView.vue'
import CategoriasView from '../views/CategoriasView.vue'
import PainelView from '../views/PainelView.vue'
import MenuPainel from '../views/MenuPainel.vue'
import NaoEncontradoView from '../views/NaoEncontradoView.vue'
import LoginView from '../views/LoginView.vue'
import InscricaoView from '../views/InscricaoView.vue'
import AdministracaoView from '../views/AdministracaoView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // Exercício 1
    {
      path: '/',
      name: 'inicio',
      component: InicioView,
      meta: { title: 'Início' },
    },
    {
      path: '/workshops',
      name: 'workshops',
      component: WorkshopsView,
      // Exercício 7: /oferta mostra a mesma página e mantém o URL
      alias: '/oferta',
      meta: { title: 'Workshops' },
    },
    {
      path: '/contactos',
      name: 'contactos',
      component: ContactosView,
      meta: { title: 'Contactos' },
    },

    // Exercícios 2, 4 e 5: rota dinâmica com rotas aninhadas
    {
      path: '/workshops/:id',
      component: WorkshopView,
      meta: { title: 'Workshop' },
      children: [
        { path: '', name: 'workshop-resumo', component: ResumoWorkshop },
        { path: 'programa', name: 'workshop-programa', component: ProgramaWorkshop },
        { path: 'formadores', name: 'workshop-formadores', component: FormadoresWorkshop },
      ],
    },

    // Exercício 3: sintaxe de correspondência
    { path: '/edicoes/:ano(\\d+)', component: EdicaoView },
    { path: '/pesquisa/:termo?', component: PesquisaView },
    { path: '/categorias/:segmentos+', component: CategoriasView },

    // Exercício 6: vistas com nome
    {
      path: '/painel',
      components: { default: PainelView, lateral: MenuPainel },
      meta: { title: 'Painel' },
    },

    // Exercício 7: redirecionamento
    { path: '/catalogo', redirect: { name: 'workshops' } },

    // Exercício 8: guardas de navegação
    {
      path: '/login',
      name: 'login',
      component: LoginView,
      meta: { title: 'Login' },
    },
    {
      path: '/inscricao',
      name: 'inscricao',
      component: InscricaoView,
      meta: { requiresAuth: true, title: 'Inscrição' },
    },
    {
      path: '/administracao',
      component: AdministracaoView,
      meta: { title: 'Administração' },
      beforeEnter: () => {
        if (sessionStorage.getItem('perfil') !== 'admin') {
          return false
        }
      },
    },

    // Exercício 7: página não encontrada (tem de ficar no fim)
    {
      path: '/:pathMatch(.*)*',
      name: 'nao-encontrado',
      component: NaoEncontradoView,
      meta: { title: 'Página não encontrada' },
    },
  ],
})

/*
  Exercício 3 - resultados dos testes:
  - /edicoes/2026      -> corresponde; params: { ano: '2026' }
  - /edicoes/abc       -> não corresponde à rota de edições (o regex \d+ só aceita dígitos);
                          depois do exercício 7 é apresentada a página não encontrada
  - /pesquisa          -> corresponde; params: { termo: '' } (parâmetro opcional em falta)
  - /pesquisa/vue      -> corresponde; params: { termo: 'vue' }
  - /categorias/web/vue -> corresponde; params: { segmentos: ['web', 'vue'] }

  Exercício 7 - endereço final de cada navegação:
  - /catalogo     -> o URL muda para /workshops (redirect)
  - /oferta       -> o URL mantém-se /oferta, mas é apresentado WorkshopsView (alias)
  - /nao-existe   -> o URL mantém-se e aparece a página não encontrada
  - /zona/pagina  -> o URL mantém-se e aparece a página não encontrada
  - /workshops/99 corresponde a uma rota válida (/workshops/:id), mas o workshop não existe,
    por isso é a própria página de detalhe que mostra "Workshop não encontrado".
    /nao-existe não corresponde a nenhuma rota, por isso abre a página não encontrada.
*/

// Exercício 8: guarda global
router.beforeEach((to) => {
  const autenticado = sessionStorage.getItem('autenticado') === 'true'
  if (to.meta.requiresAuth && !autenticado) {
    return { name: 'login' }
  }
  // nos restantes casos a navegação é permitida (/login é pública, por isso não há ciclo)
})

router.afterEach((to) => {
  document.title = to.meta.title || 'Ficha07'
})

export default router
