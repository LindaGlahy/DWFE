# PROMPTS.md: registo das prompts

Prompts da Linda ao Claude (Claude Code) no projeto `legacy_test`, da mais antiga para a mais recente. Serve para a declaração do uso de IA pedida no enunciado (ferramenta, para que serviu e como foi usado o resultado).

O registo antigo do Manuel (projeto `legacy-web`) está em `original-manuel/PROMPTS.md`, só para consulta.

## Registo literal (a partir de 2026-12-14)

A partir desta data, cada prompt fica registada com o texto exatamente como foi escrito.

### 2026-12-14

```text
adicionei a pasta .claude a este projeto e deve para trabalhar assim:
- atualizar sempre o HANDOFF.md;
- correr o agente critic depois de cada alteração;
- ir registando as minhas prompts no PROMPTS.md.

Antes de alterares qualquer ficheiro:
1. Lê o .claude/CLAUDE.md, o .claude/HANDOFF.md, o .claude/CONTEXT.md e o .claude/WORKLOG.md.
2. Explica-me, em poucas linhas, as regras deste projeto, em que ponto está o trabalho e qual é a próxima tarefa.
3. Confirma que vais seguir sempre estas três regras. Se alguma delas não estiver escrita no CLAUDE.md, acrescenta-a lá.

A partir de agora, em todas as tarefas:
- regista cada prompt minha no .claude/PROMPTS.md, com a data e o texto exatamente como eu escrevi, começando por esta;
- depois de cada alteração ao código, corre o critic e corrige o que ele apontar;
- no fim de cada tarefa, atualiza o .claude/HANDOFF.md e o .claude/WORKLOG.md.

Escreve sempre em português de Portugal.
```

**O que o Claude fez:** leu os documentos da pasta `.claude`, resumiu as regras e o ponto da situação, e acrescentou ao CLAUDE.md as três regras de trabalho e a regra do pt-PT. Avisou que os documentos descrevem o `legacy-web` e não o `legacy_test`. Não alterou código.

### 2026-12-14

```text
1. Sim, podes reescrever o CLAUDE.md, o CONTEXT.md e o HANDOFF.md para o legacy_test, mantendo as três regras, o GDD como fonte de verdade e as regras do Git. Antes de reescreveres, guarda os originais do Manuel em .claude/original-manuel/, sem os alterar. Mostra-me o novo CLAUDE.md antes de avançar para outra tarefa.

2. Sim, acrescenta a .claude/ ao .gitignore da pasta DWFE, mas deixa de fora a .claude/settings.json, para continuar no Git. Cria também esse ficheiro com { "attribution": false }, se ainda não existir.
```

**O que o Claude fez:** guardou os originais do Manuel em `.claude/original-manuel/`, reescreveu o CLAUDE.md, o CONTEXT.md e o HANDOFF.md para o `legacy_test`, acrescentou a `.claude/` ao `.gitignore` do DWFE (exceto o `settings.json`) e criou o `.claude/settings.json`.

### 2026-12-14

```text
1. Segue as regras do Git: branches de funcionalidade e conventional commits daqui para a frente. Os commits antigos ficam como estão.
2. Sim, muda para a forma que funciona em todas as versões, mas com o sessionUrl também: { "attribution": { "commit": "", "pr": "", "sessionUrl": false } }
3. Sim, adapta o critic ao legacy_test. Guarda o original em .claude/original-manuel/ antes de alterar.
4. Deixa o router como questão em aberto no HANDOFF. Decido com o grupo.
```

**O que o Claude fez:** acrescentou ao CLAUDE.md a decisão sobre o Git, mudou o `settings.json` para a forma com objeto (incluindo `sessionUrl: false`), guardou o critic original em `original-manuel/critic.md` e adaptou o critic ao `legacy_test`. O router ficou como questão em aberto no HANDOFF, para decidir com o grupo.

### 2026-12-14

```text
Corre o critic sobre o código atual, sem alterar nada, e mostra-me o que ele aponta. Quero ver se as regras estão bem calibradas.
```

**O que o Claude fez:** correu o critic (só leitura) sobre todo o código do `legacy_test`. O critic apontou 44 objeções: 3 bloqueantes, 17 graves e 24 menores. As bloqueantes foram: o onboarding fica sem saída com Paz ou Parcerias e "Feitas em casa", porque só há 2 atividades; o texto branco sobre a cor do ODS no sorteio; e o `outline: none` no sorteio e no painel do ODS. Também listou as regras mal calibradas: "corrigir tudo" nunca acaba; o GDD não é legível pelo critic; o "código de iniciante" não tem lista do que é permitido; as cores e medidas, os comentários e os ficheiros de configuração gerados; e o Bash só com git e grep. O Claude confirmou no código os 3 bloqueantes e o `> 7` / `> 30`, e mostrou tudo à utilizadora. Não alterou código.

### 2026-12-14

```text
Atualiza a entrada desta prompt no PROMPTS.md com o resultado real do critic. Daqui para a frente, só regista o que fizeste depois de a tarefa terminar.
```

**O que o Claude fez:** trocou o texto antecipado da entrada anterior por "por preencher" e, quando o critic terminou, escreveu lá o resultado real. Acrescentou ao CLAUDE.md (regra 1) que a linha "O que o Claude fez" só se escreve depois de a tarefa terminar.

### 2026-12-14

```text
Aplica os seis ajustes. No ajuste 6, confirma com git status e git check-ignore -v que o PROMPTS.md e o settings.json ficam mesmo seguidos pelo Git; se a pasta .claude/ estiver ignorada inteira, muda o .gitignore para .claude/* com as exceções.

Não corrijas os bloqueantes ainda: o critic avaliou o código com o CLAUDE.md antigo, por isso podem não ser erros reais. Atualiza o HANDOFF.md com o estado atual e diz-me quando eu puder abrir uma sessão nova.
```

**O que o Claude fez:** a tarefa foi interrompida pela queda da ligação e terminou na prompt seguinte. Ver a entrada seguinte.

### 2026-12-14

```text
A ligação caiu a meio. Primeiro verifica o que já ficou feito: o registo desta prompt no PROMPTS.md (não a dupliques) e se algum dos seis ajustes já foi aplicado. Depois continua a partir daí com o pedido anterior: aplica os ajustes que faltam, confirma com git status e git check-ignore -v que o PROMPTS.md e o settings.json ficam seguidos pelo Git, não corrijas os bloqueantes ainda, atualiza o HANDOFF.md e diz-me quando posso abrir uma sessão nova.
```

**O que o Claude fez:** confirmou que a prompt anterior estava registada uma vez e que nenhum ajuste tinha sido aplicado. Extraiu o texto do GDD (PDFKit do macOS) e aplicou os seis ajustes:
- regra 2: bloqueantes sempre, os restantes corrigem-se ou justificam-se;
- tabela "Valores do jogo" no CONTEXT.md, com as secções do GDD e as "decisões nossas";
- lista "Matéria permitida (M1–M5)";
- ajustes às cores, aos ficheiros de configuração, à secção do template e ao contraste WCAG AA;
- Bash do critic só para ler;
- `!**/.claude/PROMPTS.md` no `.gitignore`.

Verificou com `git check-ignore -v`, `git status -uall` e `git add --dry-run` que só o PROMPTS.md e o settings.json ficam visíveis para o Git (ainda sem commit). Não corrigiu os bloqueantes. Atualizou o HANDOFF e o WORKLOG. O GDD mostrou que o `> 7` / `> 30` está certo (GDD 7.2) e que o GDD 10.1 fala de contraste APCA, o que ficou como questão em aberto.

### 2026-12-14

```text
Sessão nova. Lê o HANDOFF.md.

1. O git status mostra que estou na main, com o .gitignore alterado e sem commit. Verifica se a branch chore/claude-settings existe e o que tem. Depois junta nela, num commit "chore: configuração do Claude", o .gitignore, a .claude/PROMPTS.md, a .claude/settings.json e o package-lock.json do legacy_test. Confirma com git status -uall .claude que nenhum outro ficheiro da .claude vai no commit. Não faças push ainda.
2. Depois, corre o critic sobre o código todo, sem alterar nada, e mostra-me os bloqueantes. Diz-me se são os mesmos três da passagem anterior.
```

**O que o Claude fez:** viu que a branch `chore/claude-settings` não existia (nem local nem no `origin`) e criou-a a partir da `main`. Antes do commit correu o critic sobre o que ia entrar. O critic mostrou que o início do PROMPTS.md era o registo do Manuel no `legacy-web`, em inglês; a pedido da utilizadora, essa tabela passou para `original-manuel/PROMPTS.md` e o cabeçalho foi reescrito em pt-PT. Fez o commit `988f2fe` "chore: configuração do Claude" com os 4 ficheiros pedidos (`git status -uall .claude` confirmou que da `.claude` só entraram o PROMPTS.md e o settings.json), sem coautor e sem push. Depois correu o critic sobre o código todo, sem alterar nada: 2 bloqueantes, 13 graves e 22 menores. Ficam 2 dos 3 bloqueantes anteriores (o onboarding e o texto branco no sorteio). O `outline: none` deixou de ser bloqueante: no painel do ODS não é falha (`tabindex="-1"`) e no sorteio passou a grave. Não há bloqueantes novos (relatório na entrada do WORKLOG de 2026-12-14, "2.ª passagem do critic"). Esta entrada foi preenchida depois do commit, por isso a alteração fica por commitar.

### 2026-12-14

```text
Autorizo o passo 1: faz o commit da entrada que falta no PROMPTS.md, push da branch chore/claude-settings e junta à main.

Antes de corrigires os bloqueantes, ajusta o critic:
- A escala de gravidade: um comentário em falta não pode ter o mesmo peso que o GitHub Pages partido.
- A "Matéria permitida": completa a lista com base no que as fichas em ../M1_Introducao/Fichas usam. Mostra-me a lista nova antes de guardar, para eu confirmar.
- As cores dos ODS: aceita cores que vêm dos dados.

Depois explica-me em palavras simples os 2 bloqueantes, e só então corrige-os numa branch de funcionalidade, com o critic e os testes no fim.
```

**O que o Claude fez:** passou o critic pelo commit do PROMPTS.md (0 bloqueantes) e passou o ficheiro todo para finais de linha LF. Fez o commit `86f0e70` "docs: completa o registo de prompts", o push da branch `chore/claude-settings` e juntou-a à `main` por fast-forward. Ajustou o critic:
- escala de gravidade pelo efeito do problema (`critic.md`);
- exceção para as cores que vêm dos dados (`CLAUDE.md` e `critic.md`);
- proposta da lista "Matéria permitida" a partir do código das fichas, mostrada antes de guardar.

O resto desta prompt (explicar e corrigir os bloqueantes) foi feito com a prompt seguinte; ver lá.

### 2026-12-14

```text
Confirmo a lista e a proposta: mantém o for e o for...in. Se a branch chore/claude-settings ainda não foi junta à main, junta-a agora e faz push da main. Depois explica-me os 2 bloqueantes antes de os corrigires.
```

**Respostas da utilizadora às perguntas do Claude** (opções escolhidas):
- Bloqueante 1, onboarding: "Completar com outras áreas (Recomendado)". A opção dizia: "Se faltarem atividades, junto as de outras áreas que cabem no tempo e nas preferências. Se mesmo assim faltarem, junto as que cabem só no tempo. Aparece uma frase curta a explicar. Continuam a ser 3, como diz o GDD."
- Bloqueante 2, sorteio: "Cor do texto por ODS (Recomendado)".

**O que o Claude fez:** guardou a lista "Matéria permitida" no CLAUDE.md e fez o push da `main` (`fb13c97..86f0e70`). Explicou os 2 bloqueantes e, depois das respostas, corrigiu-os na branch `fix/onboarding-e-sorteio`:
- onboarding: `sugestoesIniciais(areas)` na store completa a lista até `ATIVIDADES_INICIAIS` (3), com as constantes novas `MAX_SUGESTOES_INICIAIS` e `MINUTOS_POR_TEMPO` em `regras.js`, e mostra uma frase quando a lista é completada;
- sorteio: campo `textoClaro` em cada ODS de `ods.json`, escolhido pelo contraste (os 17 ODS passam os 4,5:1), e a variável `--branco`.

Acrescentou 5 testes, entre eles um que percorre as 2048 combinações de respostas: 21/21 passam e o build funciona. O critic correu três vezes e não deu bloqueantes. Os graves e os menores foram corrigidos ou justificados (ver o WORKLOG). Fez o commit na branch, sem push.

### 2026-12-14

```text
git diff main..fix/onboarding-e-sorteio -- src/stores
```

**O que o Claude fez:** correu o comando e mostrou o diff da store (`src/stores/legacy.js`). Não alterou código.

### 2026-12-14

```text
Tinha pedido para me explicares antes de mexer nas stores e esperares pela minha autorização. Desta vez aceito as alterações, porque fazem sentido, mas:
1. Acrescenta ao CLAUDE.md a regra: alterações às stores do Pinia só depois de explicar e de eu autorizar.
2. Confirma que há testes para o cabeNoTempo, o sugestoesIniciais e o eElegivel, incluindo um caso em que as preferências deixam menos de 3 atividades. Se faltarem, acrescenta-os nesta branch.
3. Corre os testes e o critic.
Depois faz commit do PROMPTS.md, push da fix/onboarding-e-sorteio e junta-a à main.
```

**O que o Claude fez:** acrescentou a regra de trabalho 4 ao CLAUDE.md: as stores só se alteram depois de explicar e de a utilizadora autorizar, e a explicação fica no WORKLOG. Pôs a mesma verificação no critic.md. Confirmou que o `cabeNoTempo` e o `eElegivel` só tinham testes indiretos e acrescentou testes diretos:
- os limites de tempo;
- cada preferência sozinha;
- o "não é para mim";
- o caso em que as preferências deixam menos de 3 atividades, sem áreas escolhidas;
- a ordem dos passos e das ordenações do `sugestoesIniciais`.

A store não mudou. Os testes deram 26/26 e o build funcionou. O critic correu duas vezes, sem bloqueantes nem graves; os menores foram corrigidos ou justificados no WORKLOG. Ficou uma pergunta para a utilizadora: a regra 4 deve abranger o `regras.js`? Depois deste registo seguem-se o commit, o push da branch e a junção à `main`.

### 2026-12-14

```text
Faz push da main.
```

**O que o Claude fez:** fez o push da `main` (`86f0e70..d0c753a`). A `main` ficou igual à do GitHub, com a correção dos 2 bloqueantes e os testes novos. Esta entrada fica por commitar até à próxima branch.

### 2026-12-14

```text
Sim, a regra das stores abrange também o src/utils/regras.js.
```

**O que o Claude fez:** alargou a regra de trabalho 4 do CLAUDE.md ao `src/utils/regras.js` e fez o mesmo na linha do critic.md. Não alterou código. Esta entrada fica por commitar até à próxima branch.

### 2026-12-14

```text
existe algum limite de ip's que um utilizador pode obter?
```

**O que o Claude fez:** respondeu sem mexer no código. O saldo de IP não tem máximo: o GDD não define nenhum (CONTEXT.md, tabela "Valores do jogo") e o código também não (`ganharIP` só soma). O único limite é diário: só 3 ações sem fotografia dão IP por dia (`LIMITES.acoesSemFoto`). Explicou porque é que o saldo parece parado perto dos 20: os IP só se ganham ao registar atividades da lista, e acrescentar uma tarefa custa 5 IP, trocar a sugestão 3 e sortear 3. Confirmou com um teste numa cópia à parte (não entrou no projeto): 8 ações públicas com fotografia deram 80 IP; depois, 4 ações públicas sem fotografia deram mais 18 (a quarta deu 0), num total de 98.

### 2026-12-14

```text
eu não consigo obter mais de 18 ip's...
```

**O que o Claude fez:** não mexeu no código. Explicou que 18 IP correspondem a 3 ações públicas sem fotografia (3 × 6), que é o limite diário do GDD (`LIMITES.acoesSemFoto`). O contador só volta a zero num dia novo (`novoDia` → `reiniciarDia`): à meia-noite real ou com o simulador de data. Com fotografia não há limite (10 IP na pública, 7 nos amigos). Assinalou um erro pequeno na `RegistarAcaoView`: depois de "Retirar", voltar a escolher o mesmo ficheiro não dispara o `change`, por isso a fotografia não volta a contar. Perguntou se quer que o corrija, ou se quer mudar a regra (o que exige autorização, porque mexe no `regras.js`).

### 2026-12-14

```text
no gdd está que a " Privada (só tu) · 2 IP" também consta no limite?
```

**O que o Claude fez:** extraiu o texto do GDD com o PDFKit, numa pasta à parte, e confirmou que sim: a ação privada conta para o limite. A tabela da secção 11.1 (p. 26) diz, para "Manter a prova privada": "O ODS acende e o saldo sobe 2 IP (até três ações sem fotografia por dia)". A secção 7.1 (p. 11) e a 9.1 (p. 22) falam de "ações sem fotografia" sem distinguir a visibilidade. O código já faz assim. Assinalou uma dúvida: uma ação privada com fotografia não entra no limite (o texto do GDD só fala de "sem fotografia"), mas ninguém a valida, e a p. 22 justifica o limite com "registos que ninguém pode verificar". Não alterou código.

### 2026-12-15

```text
Não, segue o gdd como deve, só acho que precisa ter um aviso em hover, quando passar o rato em cima do botão "registar ação (+0 IP)". o aviso em hover deve deixar claro que não será atribuido nenhum ip por conta da fotografia. também é ideal que os botões 
- Privada (só tu) · 2 IP
- Amigos · 4 IP, ou 7 com fotografia
- Pública · 6 IP, ou 10 com fotografia

Devem ser (quando e somente nesta situação) 
- Privada (só tu) · 0 IP, 2 IP com fotografia
- Amigos · 0 IP, ou 7 com fotografia
- Pública · 0 IP, ou 10 com fotografia
```

**O que o Claude fez:** na branch `feat/aviso-sem-ip`, mudou só a `RegistarAcaoView.vue`; a store e o `regras.js` ficaram iguais.
- Com o limite das ações sem fotografia atingido, as opções passam a dizer "Privada (só tu) · 0 IP, 2 IP com fotografia", "Amigos · 0 IP, ou 7 com fotografia" e "Pública · 0 IP, ou 10 com fotografia". Os números vêm do `calcularIP`.
- O botão "Registar ação (+0 IP)" mostra um aviso ao passar o rato ou com o foco do teclado: "Esta ação não vai dar IP, porque não tem fotografia e hoje já tiveste IP por 3 ações sem fotografia. Junta uma fotografia para ganhares IP." O Esc fecha-o.
- Corrigiu o "Retirar" da fotografia: agora limpa o campo, para se poder voltar a escolher o mesmo ficheiro.

Acrescentou um teste que monta a página. Resultado no projeto: `npm run test:unit -- --run` deu 27/27 e o `npm run build` funcionou. Confirmou num Chrome sem janela que o aviso aparece com o rato e com o foco e que fecha com o Esc. O critic correu duas vezes, sem bloqueantes; o grave e os menores foram corrigidos ou justificados no WORKLOG. Não fez commit.

### 2026-12-15

```text
Vamos voltar trabalhar?
```

**O que o Claude fez:** não mexeu em ficheiros. Resumiu o ponto em que estava o trabalho: a branch `feat/aviso-sem-ip` estava pronta mas sem commit, e o PROMPTS.md tinha entradas de 14 e 15 dez por commitar. Perguntou se devia fazer o commit e juntar a branch à `main`.
