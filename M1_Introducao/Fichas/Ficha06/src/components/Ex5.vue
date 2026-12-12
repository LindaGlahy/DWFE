<template>
  <p>Workshops: {{ workshops.length }} | Favoritos: {{ favoritos.length }}</p>
  <ListaWorkshops
    :workshops="workshops"
    :favoritos="favoritos"
    @alternar-favorito="alternarFavorito"
    @remover-workshop="removerWorkshop"
  />
</template>

<script>
import ListaWorkshops from './ListaWorkshops.vue'

export default {
  components: { ListaWorkshops },
  data() {
    return {
      workshops: [
        { id: 1, titulo: 'Introdução ao Vue', preco: 25 },
        { id: 2, titulo: 'Eventos e formulários', preco: 30 },
        { id: 3, titulo: 'Interfaces com Vue', preco: 40 },
      ],
      favoritos: [],
    }
  },
  methods: {
    alternarFavorito(id) {
      if (this.favoritos.includes(id)) {
        this.favoritos = this.favoritos.filter((favorito) => favorito !== id)
      } else {
        this.favoritos.push(id)
      }
    },
    removerWorkshop(id) {
      this.workshops = this.workshops.filter((workshop) => workshop.id !== id)
      this.favoritos = this.favoritos.filter((favorito) => favorito !== id)
    },
  },
}
</script>
