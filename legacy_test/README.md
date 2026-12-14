# Legacy

Aplicação web que transforma os 17 Objetivos de Desenvolvimento Sustentável (ODS) em ações do dia a dia. Protótipo da UC de Gamificação e Narrativas Interativas, feito em Vue 3 com Vue Router e Pinia.

## Como executar

```bash
npm install
npm run dev        # abre em http://localhost:5173
npm run build      # versão final na pasta dist
npm run test:unit  # testes com Vitest
```

## O que tem

- Onboarding: nome, tempo disponível, áreas de interesse (os 5 pilares), preferências e 3 atividades iniciais
- Sugestão do dia, que se pode trocar com IP
- Registo de ações com fotografia opcional e visibilidade (privada, amigos, pública)
- Dois cards depois de cada atividade (continuar ou explorar)
- Estados dos ODS: por descobrir, a brilhar, a esmorecer, apagado e reacendido (máximo de 5 a brilhar)
- Título do ramo, pedidos de ajuda dos ODS e sorteio de atividade (botão ou barra de espaços)
- Validação das provas pela comunidade
- Eventos com página própria (data, local, organizador), inscrição e presença confirmada com o código do organizador
- Mapa dos eventos com [Leaflet](https://leafletjs.com/) e [OpenStreetMap](https://www.openstreetmap.org/), com um pin do ODS de cada evento
- Cartas mensais do "eu de 2030", carta de dezembro com o legado e carta final

Para ver as regras que dependem do tempo (7, 14 e 30 dias e as cartas), usa o simulador de data no topo da página.

## Estrutura

```
public/data       dados em JSON (ODS, atividades, eventos, provas da comunidade)
public/ods        ícones dos ODS
public/icons      ícones da barra lateral e do botão +
src/stores        catalogo.js (lê os JSON), legacy.js (estado do jogo) e notificacoes.js
src/utils         regras.js (custos, limites, IP), textos.js e datas.js
src/views         uma página por rota
src/components    componentes reutilizados
src/__tests__     testes com Vitest
```
