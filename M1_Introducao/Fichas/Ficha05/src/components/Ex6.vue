<template>
  <p>
    <select v-model="workshopSelecionado">
      <option disabled :value="null">Selecione um workshop</option>
      <option v-for="workshop in workshops" :key="workshop.id" :value="workshop">
        {{ workshop.titulo }}
      </option>
    </select>
  </p>
  <div v-if="workshopSelecionado">
    <p>Identificador: {{ workshopSelecionado.id }}</p>
    <p>Título: {{ workshopSelecionado.titulo }}</p>
    <p>Preço: {{ workshopSelecionado.preco }} €</p>
  </div>

  <p>
    Horários (Ctrl para selecionar vários):<br />
    <select v-model="horarios" multiple>
      <option>09:00</option>
      <option>14:00</option>
      <option>18:00</option>
    </select>
  </p>
  <p v-if="horarios.length > 0">Horários selecionados: {{ horarios.join(', ') }}</p>
  <p v-else>Sem horários selecionados</p>

  <p>
    <input
      id="material"
      type="checkbox"
      v-model="material"
      true-value="incluído"
      false-value="não incluído"
    />
    <label for="material">Material incluído</label>
  </p>
  <p>Material: {{ material }}</p>
</template>

<script>
export default {
  data() {
    return {
      workshops: [
        { id: 1, titulo: 'Introdução ao Vue', preco: 25 },
        { id: 2, titulo: 'Eventos e formulários', preco: 30 },
        { id: 3, titulo: 'Interfaces com Vue', preco: 40 },
      ],
      workshopSelecionado: null,
      horarios: [],
      material: 'não incluído',
    }
  },
}
</script>
