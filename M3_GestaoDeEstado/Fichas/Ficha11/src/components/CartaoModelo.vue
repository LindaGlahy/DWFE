<template>
  <div class="cartao" :class="{ limite: modelo.tokens <= modelo.threshold, esgotado: modelo.tokens === 0 }">
    <h3>{{ modelo.nome }} <small>v{{ modelo.versao }}</small></h3>
    <p>{{ modelo.descricao }}</p>
    <p>Tokens: <strong>{{ modelo.tokens }}</strong> (threshold: {{ modelo.threshold }})</p>
    <p class="estado">{{ intervalo ? 'A consumir...' : 'Parado' }}</p>

    <button :disabled="intervalo !== null || modelo.tokens === 0" @click="iniciar">Iniciar</button>
    <button :disabled="intervalo === null" @click="parar">Parar</button>
    <button @click="$emit('editar', modelo.id)">Editar</button>
    <button @click="eliminar">Eliminar</button>
  </div>
</template>

<script>
import { useModelsStore } from '@/stores/models'

export default {
  props: {
    modelo: {
      type: Object,
      required: true,
    },
  },
  emits: ['editar'],
  data() {
    return {
      store: useModelsStore(),
      // Cada cartão tem o seu próprio intervalo: o consumo é independente por modelo
      intervalo: null,
    }
  },
  methods: {
    iniciar() {
      this.intervalo = setInterval(() => {
        try {
          const restantes = this.store.consumirTokens(this.modelo.id, 5)
          if (restantes === 0) {
            this.parar()
          }
        } catch (error) {
          this.store.registarLog('erro', error.message)
          this.parar()
        }
      }, 1000)
    },
    parar() {
      clearInterval(this.intervalo)
      this.intervalo = null
    },
    eliminar() {
      try {
        this.parar()
        this.store.eliminarModelo(this.modelo.id)
      } catch (error) {
        this.store.registarLog('erro', error.message)
      }
    },
  },
  beforeUnmount() {
    // Garante que o consumo pára se o cartão deixar de existir
    this.parar()
  },
}
</script>

<style>
.cartao {
  width: 240px;
  border: 1px solid #ddd;
  border-left: 6px solid #27ae60;
  border-radius: 8px;
  padding: 10px;
}
.cartao.limite {
  border-left-color: #f39c12;
}
.cartao.esgotado {
  border-left-color: #c0392b;
}
.cartao h3 {
  margin: 0 0 6px;
}
.cartao .estado {
  font-size: 0.85em;
  color: #666;
}
</style>
