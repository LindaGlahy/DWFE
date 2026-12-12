<template>
  <ProdutoValidado nome="Teclado" :preco="35" />
  <ProdutoValidado nome="Rato" :preco="18" moeda="USD" />

  <!--
    Testes realizados (um de cada vez) e avisos observados na consola:
    1. <ProdutoValidado :preco="10" />
       -> [Vue warn]: Missing required prop: "nome"
          Causa: a prop nome é obrigatória (required: true) e não foi fornecida.
    2. <ProdutoValidado nome="Teste" :preco="-5" />
       -> [Vue warn]: Invalid prop: custom validator check failed for prop "preco".
          Causa: o validator só aceita valores superiores a zero.
    3. <ProdutoValidado nome="Teste" preco="20" />
       -> [Vue warn]: Invalid prop: type check failed for prop "preco".
          Expected Number with value 20, got String with value "20".
          Causa: sem v-bind (:) o valor é passado como texto e a prop exige Number.

    A validação de props apenas produz avisos na consola (em desenvolvimento): o componente
    continua a ser apresentado com o valor errado. Serve para ajudar o programador a usar
    bem o componente e não substitui a validação dos dados da aplicação (por exemplo, dos
    valores introduzidos pelo utilizador num formulário).
  -->
</template>

<script>
import ProdutoValidado from './ProdutoValidado.vue'

export default {
  components: { ProdutoValidado },
}
</script>
