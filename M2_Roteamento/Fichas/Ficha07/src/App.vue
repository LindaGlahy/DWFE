<template>
  <header>
    <nav>
      <RouterLink to="/">Início</RouterLink>
      <RouterLink to="/workshops">Workshops</RouterLink>
      <RouterLink to="/contactos">Contactos</RouterLink>
      <RouterLink to="/painel">Painel</RouterLink>
      <RouterLink to="/inscricao">Inscrição</RouterLink>
      <RouterLink to="/administracao">Administração</RouterLink>
    </nav>
  </header>

  <div class="layout">
    <main>
      <RouterView />
    </main>
    <aside>
      <RouterView name="lateral" />
    </aside>
  </div>
</template>

<script>
import { RouterLink, RouterView } from 'vue-router'

export default {
  components: { RouterLink, RouterView },
}
</script>

<style>
nav {
  display: flex;
  gap: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid #ccc;
}
nav a.router-link-active {
  font-weight: bold;
}
.layout {
  display: flex;
  gap: 24px;
}
.layout main {
  flex: 1;
}
</style>
