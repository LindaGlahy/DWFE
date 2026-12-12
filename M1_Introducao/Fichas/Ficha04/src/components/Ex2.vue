<template>
  <p v-if="estado === 'preparada'" class="preparada">A sua encomenda está a ser preparada.</p>
  <p v-else-if="estado === 'enviada'" class="enviada">A sua encomenda já foi enviada.</p>
  <p v-else-if="estado === 'entregue'" class="entregue">A sua encomenda foi entregue.</p>
  <p v-else-if="estado === 'cancelada'" class="cancelada">A sua encomenda foi cancelada.</p>
</template>

<script>
export default {
  data() {
    return {
      // valores possíveis: 'preparada', 'enviada', 'entregue', 'cancelada'
      estado: 'preparada',
    }
  },
}
</script>

<style>
.preparada {
  color: orange;
}
.enviada {
  color: royalblue;
}
.entregue {
  color: green;
}
.cancelada {
  color: red;
}
</style>
