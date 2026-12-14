<template>
  <aside class="barra-lateral">
    <!-- Logo: leva à página principal -->
    <RouterLink to="/" class="logo">
      <img :src="base + 'logo.svg'" alt="Legacy" />
    </RouterLink>
    <!-- Ligações para as páginas -->
    <nav>
      <RouterLink to="/">
        <img :src="base + 'icons/home.svg'" alt="" />
        Início
      </RouterLink>
      <RouterLink :to="{ name: 'atividades' }">
        <img :src="base + 'icons/activities.svg'" alt="" />
        Atividades
      </RouterLink>
      <RouterLink :to="{ name: 'comunidade' }">
        <img :src="base + 'icons/community.svg'" alt="" />
        Comunidade
      </RouterLink>
      <RouterLink :to="{ name: 'perfil' }">
        <img :src="base + 'icons/user.svg'" alt="" />
        Perfil
        <span v-if="legacy.cartasPorLer > 0" class="ponto" :title="legacy.cartasPorLer + ' carta(s) por ler'"></span>
      </RouterLink>
    </nav>
  </aside>
</template>

<script>
// Barra lateral: logo e ligações para as páginas principais
import { useLegacyStore } from '../stores/legacy'

export default {
  data() {
    return {
      legacy: useLegacyStore(),
      // Início do caminho das imagens da pasta public
      base: import.meta.env.BASE_URL,
    }
  },
}
</script>

<style scoped>
.barra-lateral {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: 240px;
  background: var(--superficie);
  border-right: 1px solid var(--contorno);
  padding: 24px 16px;
  z-index: 10;
}

.logo img {
  width: 160px;
  display: block;
  margin: 0 0 32px 8px;
}

nav {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

nav a {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 16px;
  border-radius: var(--raio);
  color: var(--texto-secundario);
  font-weight: 600;
  font-size: 1.05rem;
  text-decoration: none;
  position: relative;
}

nav a img {
  width: 24px;
  height: 24px;
}

nav a:hover {
  background: var(--subtil);
}

/* Página atual (inclui as rotas filhas, como /perfil/ods/1) */
nav a.router-link-active {
  background: var(--marca-subtil);
  color: var(--marca-hover);
}

.ponto {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--ip);
}

/* Em ecrãs estreitos a barra passa para o topo */
@media (max-width: 760px) {
  .barra-lateral {
    position: static;
    width: auto;
    border-right: none;
    border-bottom: 1px solid var(--contorno);
    padding: 12px;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
  }

  .logo img {
    width: 100px;
    margin: 0;
  }

  nav {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 4px;
  }

  nav a {
    padding: 8px 10px;
    font-size: 0.9rem;
    gap: 6px;
  }
}
</style>
