import { defineStore } from 'pinia'

export const useShoppingCartStore = defineStore('shoppingCart', {
  state: () => ({
    cartItems: [],
    nextId: 1,
  }),
  getters: {
    total: (state) => {
      let soma = 0
      for (const item of state.cartItems) {
        soma = soma + item.price
      }
      return soma
    },
  },
  actions: {
    addItem(name, price) {
      this.cartItems.push({ id: this.nextId, name: name, price: price })
      this.nextId++
    },
    removeItem(id) {
      this.cartItems = this.cartItems.filter((item) => item.id !== id)
    },
  },
})
