# DWFE - Desenvolvimento Web Front-End

Materiais e resoluções das fichas da unidade curricular de Desenvolvimento Web Front-End (Vue.js 3).

## Estrutura

O repositório está dividido em 5 módulos. Cada módulo tem os slides com o conteúdo teórico e uma pasta `Fichas` com os enunciados e as resoluções.

| Pasta | Conteúdo | Fichas |
|---|---|---|
| `M1_Introducao` | Introdução ao Vue.js: básico, templates, eventos, formulários e componentes | F01 a F06 |
| `M2_Roteamento` | Vue Router | F07 e F08 |
| `M3_GestaoDeEstado` | Pinia | F09 a F11 |
| `M4_AcessoAPIs` | Consumo de APIs | F12 |
| `M5_Testes` | Vitest | — |

Dentro de cada pasta `Fichas`:

- `FNN.pdf` é o enunciado da ficha.
- `FichaNN/` é a resolução, um projeto Vue independente.

Cada ficha é resolvida apenas com a matéria do seu módulo (e dos módulos anteriores).

## Como executar uma ficha

É preciso ter o [Node.js](https://nodejs.org) instalado.

```bash
cd M1_Introducao/Fichas/Ficha01
npm install
npm run dev
```

Depois abrir o endereço indicado no terminal (normalmente http://localhost:5173).
