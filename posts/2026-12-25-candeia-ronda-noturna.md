---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: A noite que sumiu do relatório
---

De manhã, o cliente da empresa de vigilância quer saber o que aconteceu à noite. No Candeia, o vigilante lê um código QR em cada ponto da ronda e registra o que encontrou com foto, áudio ou texto, mesmo sem sinal. Quando o turno acaba, o relatório está montado, e o supervisor confere antes de publicar.

A parte mais delicada é mostrar o que faltou. O supervisor não pode esconder uma ronda sem registro. Pode explicar, e só então publica. O texto diz "sem registro", porque é isso que o sistema sabe. "Não foi feita" já seria uma acusação.

![Página de entrada do Candeia com luzes acesas ao longo de uma noite e um contorno vazio às 03:00](assets/telas/candeia.webp "A página de entrada do Candeia. Cada luz é uma ronda, e às 03:00 falta uma.")

## Uma hora mais cedo, uma noite a menos

Na revisão, um agente antecipou os turnos em uma hora, e a noite daquele dia deixou de existir. Não apareceu falta, alerta nem relatório. O turno antigo caía na regra nova, o novo caía na antiga, e o sistema descartava os dois.

Logo atrás veio outro erro silencioso. Se o servidor recusava uma foto, ela saía da fila e o celular dizia que tudo tinha sido enviado. Os 78 testes daquele momento passavam. Os dois casos foram corrigidos.

## O que continua em aberto

O áudio não vira texto sozinho, e o código QR impresso pode ser copiado. Os testes usaram câmera e microfone simulados, e nenhuma empresa de vigilância experimentou o app.

## Tudo sobre o Candeia

O material completo está aqui embaixo. Abra só o que interessar.

## > O problema e quem já tentou resolver

**Qual problema resolve?** A empresa de vigilância tem dificuldade para mostrar ao cliente que o serviço da noite foi feito. A ronda que faltou só aparece quando algo dá errado.

**Quem enfrenta?** O vigilante, que escreve; o supervisor, que junta tudo; e o cliente, que paga por algo que não vê.

**Como costuma ser resolvido?** Com livro de ocorrências, fotos soltas e registro de ronda, reunidos pelo supervisor. Também existem aplicativos brasileiros de ronda. A pesquisa leu as páginas de seis e encontrou preço a partir de R$ 19,90 por aparelho.

**Quais limitações motivaram a criação?**

- Os apps encontrados mostram ao cliente listas de leituras, planilhas ou PDFs. Nenhuma das páginas lidas mostra um texto revisado pela empresa, com o que faltou explicado. Os agentes leram as páginas e não usaram os produtos.
- A referência estrangeira, a Patrol 6, vende câmera corporal com IA. A pesquisa concluiu que trazer o equipamento seria o entrave no Brasil, enquanto o celular já tem câmera e microfone.

**Origem da ideia.** É a ideia 33 do "Mapa de startups" de Lurzzo, uma lista de 50. A Patrol 6 é a empresa de referência.

**Ressalva.** A pesquisa usou só fontes abertas. Ninguém do setor foi entrevistado.

## > Um exemplo de uso, passo a passo

Com dados inventados.

No Galpão Norte, o turno vai das 18:00 às 06:00, com seis rondas de seis pontos. Davi faz a das 21:00 e encontra a porta da Doca 2 sem cadeado. Fotografa e registra às 21:09. À 01:12, acha um vazamento na casa de bombas e grava um áudio. A ronda das 03:00 fica sem registro. De manhã, Helena abre o turno e o botão de publicar está travado, com dois avisos: explicar a ronda das 03:00 e descrever a ocorrência da 01:12. Ela escreve as duas coisas, publica e manda o link. O cliente lê que, das 6 rondas previstas, 5 têm registro, e por que falta uma.

## > Tudo o que ele faz

**Público-alvo.** Empresas regionais de vigilância patrimonial. São três usuários: vigilante, supervisor e o cliente que contrata a empresa.

**Casos de uso.**

- Fazer a ronda e provar a passagem por cada ponto.
- Registrar uma ocorrência na hora, com foto ou áudio.
- Conferir de manhã os turnos de todos os postos.
- Explicar uma ronda sem registro antes que o cliente pergunte.
- Mandar o relatório por WhatsApp, por link ou em papel.

**Jornada principal.**

1. O supervisor cadastra o posto, os pontos e os horários, e imprime os códigos.
2. O vigilante entra com código e PIN, começa a ronda e lê cada ponto.
3. Se algo está errado, registra uma ocorrência.
4. O celular envia os registros quando há rede.
5. O supervisor abre o turno, escreve o que o áudio conta e explica as faltas.
6. O cliente abre o link.

**Funcionalidades centrais.**

- Leitura de QR pela câmera, com hora corrigida pelo relógio do servidor.
- Ronda inteira sem sinal, com fila de envio.
- Ocorrência com até 4 fotos e um áudio de até 2 minutos.
- Texto do relatório montado por regras fixas.
- Publicação bloqueada enquanto houver ronda sem explicação ou ocorrência sem texto.
- Relatório público por link, com versões.

**Funcionalidades secundárias.**

- Alertas ao supervisor: leitura longe do ponto, rápida demais ou com o relógio mexido.
- Passagem sem leitura, só com motivo e foto.
- Vários vigilantes no mesmo celular, cada um com seus registros.
- Troca de link, que invalida o anterior.
- Folha de códigos para impressão, tema claro e escuro, instalação como app.

**Diferenciais observáveis.**

- A falta é escrita como "sem registro", nunca como "não foi feita".
- O supervisor não consegue tirar uma ronda do relatório.
- O áudio nunca vai para o cliente nem para terceiros.
- A noite inteira aparece em uma faixa só, igual no celular, no painel e no relatório.

## > Mais telas

![Candeia, no computador: às 19:00 da página, o visitante lê os pontos em um celular de mentira](assets/telas/candeia-landing-leitura-computador.webp "Às 19:00 da página, o visitante lê os pontos em um celular de mentira.")

![Candeia, no computador: às 03:00, a luz que falta entre duas rondas](assets/telas/candeia-landing-sem-registro-computador.webp "Às 03:00, a luz que falta entre duas rondas.")

![Candeia, no computador: às 06:00, a noite vira relatório](assets/telas/candeia-landing-relatorio-computador.webp "Às 06:00, a noite vira relatório.")

![Candeia, no computador: os turnos do dia, com uma luz acesa para cada ronda registrada](assets/telas/candeia-turnos-computador.webp "Os turnos do dia, com uma luz acesa para cada ronda registrada.")

![Candeia, no computador: a revisão antes de publicar: o que falta explicar, à esquerda, e o relatório, à direita](assets/telas/candeia-revisao-computador.webp "A revisão antes de publicar: o que falta explicar, à esquerda, e o relatório, à direita.")

![Candeia, no computador: o relatório publicado, como o cliente vê](assets/telas/candeia-relatorio-cliente-computador.webp "O relatório publicado, como o cliente vê.")

![Candeia, no celular: a página de entrada no celular](assets/telas/candeia-landing-capa-celular.webp "A página de entrada no celular.")

![Candeia, no celular: às 23:00, as leituras ficam guardadas até o sinal voltar](assets/telas/candeia-landing-sem-sinal-celular.webp "Às 23:00, as leituras ficam guardadas até o sinal voltar.")

![Candeia, no celular: os turnos do dia, com uma luz acesa para cada ronda registrada](assets/telas/candeia-turnos-celular.webp "No celular: os turnos do dia, com uma luz acesa para cada ronda registrada.")

![Candeia, no celular: o relatório publicado, como o cliente vê](assets/telas/candeia-relatorio-cliente-celular.webp "No celular: o relatório publicado, como o cliente vê.")

![Candeia, no celular: o começo do turno no celular do vigilante](assets/telas/candeia-vigilante-inicio-celular.webp "O começo do turno no celular do vigilante.")

![Candeia, no celular: um ponto lido](assets/telas/candeia-vigilante-ponto-lido-celular.webp "Um ponto lido.")

![Candeia, no celular: outro ponto lido, agora sem sinal e com um registro à espera de envio](assets/telas/candeia-vigilante-sem-sinal-celular.webp "Outro ponto lido, agora sem sinal e com um registro à espera de envio.")

![Candeia, no celular: o registro de uma ocorrência. O app lembra que não chama ninguém sozinho](assets/telas/candeia-vigilante-ocorrencia-celular.webp "O registro de uma ocorrência. O app lembra que não chama ninguém sozinho.")

## > Como funciona por dentro

| Tema | O que usa |
| --- | --- |
| Linguagens | TypeScript, CSS e HTML |
| Frameworks | React 19 nas telas, Hono 5 no servidor, Vite 8 na montagem |
| Bibliotecas relevantes | zod (valida dados), idb (banco do navegador), jsQR (lê QR onde o navegador não lê), qrcode (gera QR), vite-plugin-pwa (instalação e uso sem rede) |
| Banco de dados | SQLite embutido no Node (`node:sqlite`) |
| Armazenamento | Fotos e áudios no mesmo arquivo do banco. No celular, IndexedDB |
| APIs e integrações | API própria. Nenhum serviço de terceiros e nenhuma credencial. O envio por WhatsApp é um link que o supervisor abre |
| Infraestrutura | Um processo Node serve a API e o app. Não há deploy |
| Autenticação | Código e PIN de 6 números, com limite de tentativas. O PIN é guardado como hash PBKDF2. O cliente entra por um link com token aleatório de 32 bytes |
| Inteligência artificial no produto | Nenhuma. O texto do relatório sai de regras fixas |
| Inteligência artificial no desenvolvimento | Claude, pelo Claude Code. Mais em Bastidores |
| Testes | Vitest e Playwright |

**Funcionamento da arquitetura.** As regras que mudam o resultado ficam em `src/dominio`, sem depender de tela nem de banco. O app, o servidor e a demonstração usam esse mesmo código. Quatro escolhas sustentam o resto:

- **Registro não se edita.** Cada leitura ou ocorrência é um evento com identificador criado no celular. Se o mesmo evento chega duas vezes, o servidor responde "duplicado" e não grava de novo.
- **Posto tem versões.** Mudar um horário hoje não reescreve a noite de ontem.
- **Relatório publicado não muda.** Corrigir é publicar outra versão, e o cliente vê que houve revisão.
- **O conteúdo público é uma lista do que entra.** Áudio, posição e alertas internos não estão nela.

**Distribuição e deployment.** O app foi feito para rodar como um único processo e ser instalado pelo navegador, sem loja. Fora do computador local, a câmera e o uso sem sinal exigem HTTPS. Existe ainda uma demonstração em um arquivo HTML só. Não houve deploy, por pedido de Lurzzo; a demonstração está em uma página privada.

**Como funciona, em linguagem simples.** Pense no celular como um caderno com carbono. O vigilante registra, e a página fica guardada no aparelho antes de a tela dizer "salvo". Quando há rede, o celular manda uma cópia para a empresa. Se a rede cai no meio, ele manda de novo, e a empresa reconhece as páginas repetidas pelo número. O servidor compara os horários combinados com o que chegou e marca cada um como registrado ou sem registro. Com isso, monta frases prontas, como "Das 6 rondas previstas, 5 têm registro". O supervisor completa o que só uma pessoa sabe. Ao publicar, o sistema tira uma fotografia do relatório, e é ela que o cliente vê.

## > Bastidores: bugs, desvios e decisões

### Como começou?

Lurzzo propôs um experimento: agentes de IA construiriam o máximo de projetos do Mapa de startups, da pesquisa ao merge. Os agentes poderiam aprovar as próprias specs. O Candeia entrou na terceira leva. O primeiro commit traz só o README inicial. O segundo, dois segundos depois, já traz a pesquisa e o plano com 25 critérios.

### Principais desafios

- **Não perder registro sem sinal.** O plano começa por uma lista do que nunca pode acontecer, e perder um registro é o primeiro item. Mesmo assim, a revisão achou dois jeitos de perder áudio ou foto.
- **Confiar na hora de um celular.** O relógio pode estar errado, ser corrigido antes do envio ou ser adiantado de propósito. A solução guarda em cada registro a diferença conhecida para o relógio do servidor.
- **Mudar horários sem reescrever o passado.** Foi a origem dos dois primeiros achados graves da revisão.

### Bugs interessantes

Os oito achados da revisão foram corrigidos. Os melhores para contar:

1. **A noite que sumiu.** O supervisor antecipava os turnos em uma hora, e a noite daquele dia deixava de existir no painel. Sem falta, sem alerta e sem relatório. O turno antigo caía na regra nova, o novo caía na antiga, e o sistema descartava os dois.
2. **"Tudo enviado", sem a foto.** Se o servidor recusava uma foto, ela saía da fila e o celular dizia que tudo tinha chegado. Nada tentava de novo.
3. **A ronda do futuro.** Às 20:20, dava para enviar a ronda das 22:00 com o relógio adiantado, e o painel a mostrava como feita, sem alerta.
4. **O áudio descartado.** Salvar a ocorrência com a gravação ainda aberta jogava o áudio fora, sem aviso.

Dois apareceram no trabalho visual:

5. **O atalho que desalinhava as horas.** O guia de design dizia que os horários alinhavam em coluna. Não alinhavam: a propriedade CSS `font`, em forma abreviada, desligava o ajuste dos algarismos. Uma crítica das capturas mostrou o problema, e ele foi corrigido.
6. **Quem saía caía na propaganda.** Ao sair do app, a pessoa ia para a landing page em vez do login. Um teste novo pegou o erro antes de entrar no código.

### Soluções descartadas

| Descartado | Por quê |
| --- | --- |
| IA para escrever o relatório | Exige credencial e pode afirmar o que ninguém registrou |
| Transcrição do áudio em servidor | Exige conta e tira o áudio da empresa |
| Etiqueta NFC no lugar do QR | Na web, na prática, só funciona no Chrome para Android |
| Conta para o cliente | "Ninguém cria senha para ler um relatório" |
| Botão de pânico | Sem sinal, seria uma promessa falsa |
| Tema fixo por usuário (escuro no celular, claro no painel) | Trocado por claro e escuro em todas as telas |

### Decisões que mudaram o rumo

- **Vender o relatório, não a ronda.** A pesquisa confirmou que registrar ponto de ronda já é barato e comum. O produto passou a apostar no texto que o cliente lê.
- **Revisar o plano antes de programar.** Um agente separado atacou o plano e apontou 4 problemas críticos e 6 altos. Dali veio o posto em versões, que não existia no desenho.
- **O pedido de redesign.** Lurzzo achou os designs da leva fracos e aprovou um padrão comum. O Candeia manteve a ideia central, mas trocou de fonte, ganhou dois temas e passou a gerar o CSS a partir do guia de design.

### Soluções criativas

- **A linha da noite.** O turno vira uma faixa de céu. Cada ronda acende uma luz, e a falta é um contorno vazio. A regra "chama é registro" reserva o amarelo para ronda registrada, botão principal e marca.
- **A landing page é um turno.** Rolar a página faz a noite passar, das 18:00 ao relatório das 06:00.
- **O servidor dentro da página.** A demonstração roda o mesmo código do servidor no navegador, com um SQLite compilado para a web. Um botão corta o sinal só do celular.
- **O guia de design é código.** As tabelas do guia de design geram as cores do app, e um teste falha se os dois se separarem.

### Maiores aprendizados

- **Teste verde não bastou.** A revisão começou com 78 testes passando e saiu com 8 achados confirmados. Ela usou o app e montou casos que os testes não previam.
- **Quem fez não enxerga.** O guia afirmava que as horas alinhavam, e só alguém de fora, olhando capturas, viu que não.
- **Sistema de registro deve dizer o que sabe.** "Sem registro" é verdade. "Não foi feita" seria acusação.

### Como os agentes de IA participaram? Houve colaboração?

Sim. Um agente principal conduziu este projeto. Outros quatro, que não tinham feito o trabalho avaliado, criticaram em momentos diferentes:

| Agente | Papel | Resultado registrado |
| --- | --- | --- |
| Principal | Pesquisa, plano, código, design, correções, PRs e merges | Os 16 commits que não são merge |
| Crítico do plano | Tentar quebrar o plano antes do código | 4 problemas críticos e 6 altos |
| Revisor do código | Usar o app e procurar comportamento errado | 8 achados, 6 graves |
| Crítico do redesign | Avaliar 80 capturas de tela | 15 achados, 14 corrigidos ou esclarecidos; o player de áudio ficou como o do navegador |
| Crítico da landing | Avaliar as capturas da página | 10 apontamentos, 9 corrigidos; o décimo só existia na captura |

Um agente coordenador distribuiu as tarefas e o padrão de design entre os 22 apps do experimento. A maior parte rodou no Claude Opus 5.6. Houve um período curto em que o modelo pedido foi o Fable 5.2, e não há registro que separe o trabalho por modelo.

A participação de Lurzzo neste app foi definir o experimento e as regras, pedir o redesign e pedir a landing. A avaliação dele sobre o resultado final do Candeia não está documentada.

### O que poderia ter sido diferente?

- **Conversar com alguém do setor.** O risco do produto é de mercado, e nenhuma pessoa foi ouvida.
- **Testar em celular real desde o começo.** Os testes usam câmera e microfone simulados.
- **Rodar todos os testes antes de cada commit.** Um commit criou o teste que proíbe cor solta no código e entrou com ele falhando. O conserto veio 13 segundos depois.
- **Definir o padrão visual antes das telas.** Elas foram construídas e depois refeitas: o PR 2 mexeu em 39 arquivos.

## > Os números da construção

| Métrica | Valor |
| --- | --- |
| Commits | 19, dos quais 3 são merges |
| Pull requests | 3, todos com merge |
| Código do app | 51 arquivos, 4.314 linhas |
| Código de testes | 10 arquivos, 950 linhas |
| Ferramentas, configuração e HTML | 10 arquivos, 248 linhas |
| Testes de regra, servidor e design | 140, todos passaram |
| Testes em navegador | 10, todos passaram |
| Checagem de tipos | Sem erros |
| Primeiro commit | 25/12/2026, 01:31:19 |
| Último commit | 25/12/2026, 04:06:50 |
| Intervalo de calendário | 2 h 35 min 31 s |
| JavaScript inicial | 414,70 kB, ou 127,70 kB com gzip |
| JavaScript da landing, carregado à parte | 14,19 kB, ou 4,85 kB com gzip |
| Demonstração em um arquivo | 1,92 MB, ou 819 kB com gzip |
| Métricas de desempenho em uso | Não documentado |
| Custo operacional | Não documentado |

**Sobre as linhas.** Linhas em branco e comentários contam. Sem as em branco, são 3.984 no app e 885 nos testes. Ficaram fora: dependências, `package-lock.json`, `src/app/tokens.css` (gerado), os três arquivos de dados de exemplo, imagens e Markdown.

**Sobre os testes.** Dos 140, 80 são de design: contraste de cores nos dois temas, cor solta no código e guia igual ao CSS. Os outros 60 cobrem turnos e horários (23), servidor (26), relatório (10) e fala (1). Citar só o total daria a impressão errada.

**Sobre o tempo.** O intervalo entre commits não mede horas trabalhadas. Inclui pausas entre os pedidos e não inclui a pesquisa e o plano, anteriores ao primeiro commit.

| Entrega | Tamanho | Merge |
| --- | --- | --- |
| PR 1, o app | 79 arquivos, +12.922 e −1 linhas, 13 commits | 02:05 |
| PR 2, o redesign | 39 arquivos, +1.089 e −622 linhas | 03:48 |
| PR 3, a landing | 29 arquivos, +755 e −28 linhas | 04:06 |

O total de linhas dos PRs inclui documentação e `package-lock.json`. Por isso é maior que o código do app.

### Consumo de tokens

Lido no registro da sessão do Claude Code em 25/12/2026, por volta das 04:54. Cobre construção, redesign e landing.

| Tipo | Tokens |
| --- | ---: |
| Entrada sem cache | 322.202 |
| Saída | 472.027 |
| Escrita em cache | 1.964.353 |
| Leitura de cache | 28.432.741 |
| **Total** | **31.191.323** |
| Custo registrado pela sessão | US$ 32,63 |

- **O total engana sozinho.** Cerca de 91% é leitura de cache, o mesmo contexto relido a cada passo. Para falar do que foi gerado, use a saída: 472 mil tokens.
- **O custo não é dinheiro gasto.** É um valor calculado pela sessão, sem fatura. O trabalho rodou dentro de um plano de assinatura.
- **Não confirmado:** se o registro inclui todos os subagentes e se acumula depois de pausas.
- **Fora da conta:** a sessão que criou os repositórios e tudo depois da leitura, incluindo este material.

**Outros números interessantes.**

- 25 critérios de aceite no plano e 15 decisões registradas.
- 28 achados confirmados ou apontados por agentes que não fizeram o trabalho: 10 no plano, 8 no código e 10 na landing. Com os 15 do redesign, são 43.

## > O que está pronto e o que falta

### Implementado e verificado

Cada item tem teste automatizado que passou na execução de 25/12/2026.

- Ronda inteira sem sinal, com foto, áudio e o app reaberto no meio.
- Dois vigilantes no mesmo celular sem sinal, cada registro com o dono certo.
- Passagem sem leitura, com motivo e foto obrigatórios.
- Reenvio sem duplicar, recusa que não trava os outros e arquivo recusado que volta a subir.
- Correção de hora e alertas de relógio, distância e rapidez.
- Revisão, publicação, segunda versão e troca de link.
- Conteúdo público sem áudio, posição nem registro interno, e foto sem dados de localização.
- Cadastro de posto e vigilante, e abertura da folha de códigos.
- Landing page que leva ao login e não aparece em aparelho já usado.
- Contraste de cores nos dois temas.

Também houve conferência manual registrada nos PRs: telas em 1440 e 390 px sem rolagem lateral, revisão e publicação só pelo teclado.

### Implementado, mas não verificado

- Câmera, microfone e posição em celular real. Os testes usam câmera e microfone simulados, e o pedido de posição não tem teste em navegador.
- Qualquer uso no iPhone.
- Leitura de um QR impresso em papel, no escuro ou danificado.
- Conversão de fala em texto no aparelho. Existe no código, mas a pesquisa não achou navegador de celular que a ofereça. Só a junção das frases tem teste.
- Envio por WhatsApp até o destinatário. O teste confere só o link.
- Comportamento com muitos postos, muitos acessos ou meses de dados.

### Em desenvolvimento

Nada registrado.

### Planejado

Não há roteiro documentado. O plano lista o que ficou fora do escopo, sem compromisso de fazer: transcrição em servidor, NFC, envio automático de mensagens, várias empresas por instalação e exclusão de dados por prazo.

### O que falta para uso público

1. Um piloto com vigilantes, supervisores e celulares de verdade.
2. Hospedagem com HTTPS, cópia de segurança e monitoramento.
3. Prazo de guarda e exclusão de dados pessoais, com revisão jurídica da LGPD. A lei foi lida por agentes, sem advogado.
4. Tratar as observações menores da revisão que ficaram sem correção. Uma delas: "Sair" no painel não encerra o acesso no servidor, que vale por até 30 dias.
5. Decidir sobre transcrição de áudio, que hoje é trabalho manual do supervisor.
6. Mover fotos e áudios para fora do banco, se passar de um piloto.

**Limitações atuais.**

- O áudio não vira texto sozinho. O supervisor ouve e escreve.
- O código impresso pode ser copiado, e a posição do celular pode ser falsificada. Os alertas ajudam, mas não provam fraude.
- No iPhone, o envio só acontece com o app aberto.
- O app não chama socorro. Ele mostra o 190 e o telefone da central.
- Uma empresa por instalação, sem exclusão automática de dados antigos.
- Fotos e áudios ficam no arquivo do banco. Isso atende a um piloto, não a centenas de postos.
