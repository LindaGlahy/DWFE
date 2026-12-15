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
- Cartas mensais do "eu de 2030", carta de dezembro (parabéns com as atividades do ano, os ODS mais praticados e o legado) e carta final

## Contas e conta de teste

- Para usar a app, cria uma conta (email e palavra-passe) ou entra com uma que já tenhas.
- A palavra-passe precisa de pelo menos 8 caracteres, uma letra maiúscula, uma minúscula, um número e um carácter especial.
- No protótipo, as contas ficam guardadas no próprio navegador (`localStorage`), sem servidor. Não uses uma palavra-passe verdadeira.
- A sessão dura enquanto o separador estiver aberto (`sessionStorage`). O email da conta e o botão "Terminar sessão" estão no Perfil (durante o onboarding ainda não há este botão).
- Para ver as regras que dependem do tempo (os prazos dos ODS e as cartas), entra com a **conta de teste**:
  - email: `test@email.com`
  - palavra-passe: `Test@123`

  No menu do botão +, aparece "Avançar 30 dias", e o topo mostra a data em que o jogo está. A data da conta de teste só muda com este botão (ou quando a data real a ultrapassa).
- Cada conta tem o seu jogo, guardado no navegador (`localStorage['legacy-jogo-<id>']`). As outras contas não têm o botão e seguem a data real.
- Um jogo feito antes de haver contas fica com a primeira conta normal que entrar. Se a primeira a entrar for a conta de teste, ou se a data desse jogo estiver no futuro, esse jogo é apagado.
- Usa cada conta num só separador de cada vez: com a mesma conta aberta em dois separadores, o último a mudar alguma coisa grava por cima do outro.

## Aparência

Escolhe o modo de cores no primeiro passo do onboarding, e muda-o quando quiseres no Perfil: claro, escuro ou automático (segue a definição do dispositivo). Até escolheres, é o claro. O modo fica guardado com o jogo de cada conta, por isso uma conta nova começa sempre no claro, e o "Recomeçar do zero" também volta ao claro (escolhe-se outra vez no onboarding). As páginas Entrar e Criar conta ficam no claro.

## Estrutura

```
public/data       dados em JSON (ODS, atividades, eventos, provas da comunidade)
public/ods        ícones dos ODS
public/icons      ícones da barra lateral e do botão +
src/stores        catalogo.js (lê os JSON), legacy.js (estado do jogo) e notificacoes.js
src/utils         regras.js (custos, limites, IP), textos.js e datas.js
src/services      contas.js (contas, sessão e regras da palavra-passe)
src/views         uma página por rota
src/components    componentes reutilizados
src/__tests__     testes com Vitest
```
