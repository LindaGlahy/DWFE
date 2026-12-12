<template>
  <h3>Menu lateral</h3>
  <ul>
    <li><RouterLink to="/workshops">Catálogo</RouterLink></li>
    <li><RouterLink to="/contactos">Contactos</RouterLink></li>
  </ul>
</template>

<!--
  Vistas com nome vs rotas aninhadas:
  - Com components, a mesma rota apresenta vários componentes ao mesmo tempo, lado a lado,
    cada um no RouterView com o nome correspondente (default e lateral).
  - Com children, os componentes ficam uns dentro dos outros: o filho aparece num RouterView
    que está dentro do componente pai, e depende de uma parte do URL.
  Em /contactos a rota só define o componente default, por isso o RouterView "lateral" fica vazio.
-->
