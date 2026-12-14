<template>
  <div ref="mapa" class="mapa-eventos"></div>
</template>

<script>
// Mapa dos eventos (Leaflet + OpenStreetMap), com um pin do ODS de cada evento
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { useCatalogoStore } from '../stores/catalogo'

export default {
  props: {
    eventos: { type: Array, required: true },
  },
  emits: ['escolher'],
  data() {
    return {
      catalogo: useCatalogoStore(),
    }
  },
  mounted() {
    // O mapa do Leaflet não fica no data() porque não precisa de ser reativo
    this.mapa = L.map(this.$refs.mapa)

    // Imagens do mapa do OpenStreetMap
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(this.mapa)

    // Um pin por evento, com o ODS do evento
    const pontos = []
    for (const evento of this.eventos) {
      const pin = L.marker([evento.lat, evento.lng], { icon: this.criarPin(evento.odsId), title: evento.titulo })
      pin.addTo(this.mapa)
      pin.on('click', () => {
        this.$emit('escolher', evento.id)
      })
      pontos.push([evento.lat, evento.lng])
    }

    if (pontos.length === 1) {
      this.mapa.setView(pontos[0], 16)
    } else if (pontos.length > 1) {
      this.mapa.fitBounds(pontos, { padding: [40, 40] })
    } else {
      // Sem eventos, mostra o Porto
      this.mapa.setView([41.1579, -8.6291], 12)
    }
  },
  unmounted() {
    this.mapa.remove()
  },
  methods: {
    // Pin em forma de gota com a cor e o ícone do ODS
    criarPin(odsId) {
      const ods = this.catalogo.procurarODS(odsId)
      let numero = String(odsId)
      if (numero.length === 1) numero = '0' + numero
      const imagem = import.meta.env.BASE_URL + 'ods/ods-' + numero + '.svg'
      return L.divIcon({
        className: 'pin-ods',
        html: '<div class="pin" style="background:' + ods.cor + '"><img src="' + imagem + '" alt="ODS ' + odsId + '" /></div>',
        iconSize: [44, 44],
        iconAnchor: [22, 52],
      })
    },
  },
}
</script>

<style>
/* Sem "scoped": os pins são criados pelo Leaflet, fora do template */
.mapa-eventos {
  height: 300px;
  border-radius: var(--raio);
  border: 1px solid var(--contorno);
  margin-bottom: 16px;
  /* Mantém os controlos do mapa por baixo da barra de navegação e das janelas */
  position: relative;
  z-index: 0;
}

.pin-ods {
  background: none;
  border: none;
}

.pin {
  width: 44px;
  height: 44px;
  border-radius: 50% 50% 50% 0;
  transform: rotate(-45deg);
  border: 3px solid var(--branco);
  box-shadow: 0 2px 6px rgba(15, 24, 43, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.pin img {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  transform: rotate(45deg);
}
</style>
