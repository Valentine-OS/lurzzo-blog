---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: O voto que caiu na atriz errada
---

Escolher elenco de publicidade costuma passar por um grupo de WhatsApp cheio de vídeos baixados, renomeados e reenviados. No Deixa, o ator abre um link, lê cachê e datas, autoriza o uso e manda o teste sem criar conta. Direção, agência e cliente assistem na mesma tela, comentam no segundo exato e votam.

Cada um vê só o que pode. O comentário interno da produção nem chega ao navegador do cliente, porque esconder na tela não é sigilo.

![Página de entrada do Deixa com o vídeo desenhado de uma atriz fictícia preso por fita rosa](assets/telas/deixa.webp "A página de entrada do Deixa. O elenco da demonstração foi todo desenhado por código.")

## Vinte e um segundos sem clicar

O app estava com os testes passando quando o revisor abriu a sala como cliente e simplesmente esperou. A tela mostrava o primeiro teste da lista, o de Jussara. Outro teste foi liberado, entrou na frente, e a atriz em cena trocou sozinha. O "Não" que era para Jussara foi gravado para Rita. As duas são personagens inventadas; o defeito era bem real.

A correção fixa a pessoa que apareceu primeiro. Vale para qualquer lista que se atualiza sozinha: se a tela escolhe "o primeiro", o próximo clique pode atingir outro item.

## O que continua em aberto

Alvará e idade são declarados, e nada é conferido com documento. O texto da autorização precisa de um advogado. O app nunca foi usado em uma seleção real, e o vídeo de iPhone dos testes foi imitado, não gravado em um aparelho.

## Tudo sobre o Deixa

O material completo está aqui embaixo. Abra só o que interessar.

## > O problema e quem já tentou resolver

**Qual problema resolve.** O teste chega por mensagem, com nome de arquivo que não diz nada. As opiniões se misturam em um grupo, a aprovação não fica registrada e o ator não sabe o que aconteceu.

**Quem enfrenta.** O produtor de elenco, que faz a ponte entre todos. Também a direção e o cliente, que avaliam sem contexto, e o ator, que espera.

**Como costuma ser resolvido.** Segundo a pesquisa de mesa, com WhatsApp, pasta compartilhada e um link mandado no grupo. Esse fluxo é uma **hipótese** montada a partir do mapa de ideias e de guias do setor. Nenhum produtor de elenco foi entrevistado.

**Quais limitações motivaram a solução.**

- O Elenco Digital, brasileiro, é forte em achar gente. A página dele não descreve avaliação conjunta de vídeo.
- O Altai, da Austrália e da Nova Zelândia, tem sessões de vídeo e link único para o cliente, mas cobra do artista.
- Nenhum dos dois, pelo que foi lido, trata das regras brasileiras de menores, bebida e apostas.

**Origem da ideia.** Ideia 42 do "Mapa de startups" de Lurzzo, com 50 ideias: "Seleção de elenco sem grupo de WhatsApp", inspirada no Altai. O mapa já apontava o risco: "Mercado concentrado, com hábitos antigos e dados de menores em alguns casos". A pesquisa, a nacionalização e o nome foram feitos por agentes de IA. No teatro, a deixa é a fala que avisa o ator que chegou a vez dele.

## > Um exemplo de uso, passo a passo

Com dados inventados.

Nina produz o elenco de "Domingo de sol", campanha de protetor solar. Jussara Lins, 35 anos, manda a cena e a apresentação para o papel de Mãe. O diretor Teo comenta em 0:05: "Esse silêncio antes do 'de novo' é o filme." A produtora anota, só para a equipe, que Jussara mora perto do set. A cliente Helena não vê essa anotação e vota sim. Com o sim da direção e o da cliente, o botão "Aprovar para Mãe" aparece para Nina. No papel de Filha, Lia, de 9 anos, já foi escolhida, mas a folha avisa: "Não grava: sem alvará".

## > Tudo o que ele faz

**Público-alvo.** Produtor de elenco de publicidade no Brasil. Os outros participantes entram por link.

**Casos de uso.**

- Receber testes de vários papéis de uma campanha sem baixar arquivo.
- Mostrar primeiro à direção e só depois ao cliente.
- Escolher criança ou adolescente com responsável identificado e aviso de alvará.
- Receber testes com a marca sob sigilo: o ator vê só o segmento.
- Entregar contatos e medidas à produção e ao figurino.

**Jornada principal.**

1. O produtor cria o projeto e o papel e copia o link.
2. O ator lê as condições, preenche os dados, autoriza e envia o vídeo.
3. O produtor assiste e escolhe quem vê: só ele, direção e produtora, ou toda a mesa.
4. A mesa comenta e vota.
5. O produtor aprova quando não falta nenhum sim, ou registra o motivo da exceção.
6. O produtor comunica o papel. A resposta aparece no link de cada ator, e a mensagem de WhatsApp abre pronta para ele enviar.
7. A folha de elenco sai para imprimir ou em planilha.

**Funcionalidades centrais.** Link por papel, envio de vídeo em partes que continua depois de queda, mesa com voto e comentário no instante, regra de aprovação, comunicação do resultado e folha de elenco.

**Funcionalidades secundárias.** Comparar dois testes com um controle só, comentário interno, marca d'água com o nome de quem assiste, sigilo da marca, controle do cachê teste pago, histórico do projeto, temas claro e escuro, atalhos de teclado e página inicial que leva ao login.

**Diferenciais observáveis.**

- O comentário fica preso ao segundo do vídeo e leva até ele.
- A tela diz o que falta: "Falta o sim: Cliente".
- O cliente e a agência nem recebem da API o comentário interno ou o voto da direção.
- Idade mínima de 25 anos em bebida alcoólica e 21 em apostas, contada no dia da gravação e sem exceção.
- Menor escolhido fica como "não grava" até haver alvará que cubra todas as datas.
- O ator sabe quando o vídeo será apagado, e adiar a gravação não muda essa data.

## > Mais telas

![Deixa, no computador: a sala de avaliação vista pela direção. O elenco foi todo desenhado por código](assets/telas/deixa-mesa-direcao-computador.webp "A sala de avaliação vista pela direção. O elenco foi todo desenhado por código.")

![Deixa, no computador: a mesma sala para quem produz, com o botão de aprovar](assets/telas/deixa-sala-do-produtor-computador.webp "A mesma sala para quem produz, com o botão de aprovar.")

![Deixa, no computador: dois testes lado a lado, com um controle só](assets/telas/deixa-comparar-computador.webp "Dois testes lado a lado, com um controle só.")

![Deixa, no computador: os projetos e o que falta fazer em cada papel](assets/telas/deixa-projetos-computador.webp "Os projetos e o que falta fazer em cada papel.")

![Deixa, no computador: a folha de elenco e as mensagens que faltam enviar](assets/telas/deixa-folha-de-elenco-computador.webp "A folha de elenco e as mensagens que faltam enviar.")

![Deixa, no computador: os nomes de arquivo do grupo, cobertos por fita com o nome de cada pessoa](assets/telas/deixa-landing-arquivos-computador.webp "Os nomes de arquivo do grupo, cobertos por fita com o nome de cada pessoa.")

![Deixa, no computador: o que o cliente não recebe, coberto por fita preta](assets/telas/deixa-landing-cadeiras-computador.webp "O que o cliente não recebe, coberto por fita preta.")

![Deixa, no celular: a página de entrada no celular](assets/telas/deixa-landing-celular.webp "A página de entrada no celular.")

![Deixa, no celular: a sala de avaliação vista pela direção. O elenco foi todo desenhado por código](assets/telas/deixa-mesa-direcao-celular.webp "No celular: a sala de avaliação vista pela direção. O elenco foi todo desenhado por código.")

![Deixa, no celular: o que o ator lê antes de gravar, com a marca sob sigilo](assets/telas/deixa-pedido-do-papel-celular.webp "O que o ator lê antes de gravar, com a marca sob sigilo.")

![Deixa, no celular: a resposta no link do ator, com o aviso de alvará](assets/telas/deixa-resposta-do-ator-celular.webp "A resposta no link do ator, com o aviso de alvará.")

## > Como funciona por dentro

| Item | O que é usado |
| --- | --- |
| Linguagens | TypeScript, CSS, HTML e SQL |
| Frameworks | React 19 na tela, Hono 5 na API, Vite 8 na montagem |
| Bibliotecas relevantes | `@noble/hashes` (senhas e assinaturas), `lucide-react` (ícones), Sofia Sans (fonte), `sql.js` (banco na demonstração) |
| Qualidade | Vitest, Playwright, axe, Biome e verificação de tipos do TypeScript |
| Banco de dados | SQLite, pelo módulo que já vem no Node |
| APIs e integrações | API própria em JSON. Links `wa.me` para abrir a conversa. Nenhum serviço externo com conta |
| Infraestrutura | Um processo Node 22 e o `ffmpeg` instalado. GitHub Actions para os testes automáticos |
| Autenticação | Produtor: e-mail e senha guardada com scrypt, sessão em cookie. Ator e mesa: link com código secreto de 160 bits. Mesa com menores: também um código de 6 números, com bloqueio após 5 erros |
| Armazenamento | Vídeos em pasta do servidor. Cada endereço de vídeo é assinado, vence em até duas horas e é conferido de novo a cada pedido |
| Inteligência artificial no produto | Nenhuma. A IA participou da construção, não do funcionamento |

**Como a arquitetura funciona.** As regras puras ficam em `src/dominio`: idade, alvará, aprovação e prazos. A API em `src/api` aplica essas regras e decide o que cada pessoa recebe. O banco e os arquivos ficam atrás de interfaces pequenas, então a mesma API roda no servidor e dentro de uma aba do navegador, na demonstração.

**Distribuição e deployment.** Não há deploy. O repositório é privado, e o app roda com `npm run build` e `npm start`. A demonstração é um arquivo HTML único, sem servidor, com pessoas inventadas.

**Em linguagem acessível.** Pense em um balcão com três filas. Na primeira, o ator entrega o vídeo em pedaços. Se a internet cai, ele continua do pedaço em que parou. Na segunda, uma máquina converte um vídeo por vez para um formato que os navegadores tocam e tira uma foto de capa. Na terceira, cada pessoa da mesa mostra o seu link, e o balcão entrega só o que ela pode ver. O segredo não é coberto na tela: ele nem sai do balcão. De hora em hora, uma faxina apaga o que passou do prazo prometido ao ator.

## > Bastidores: bugs, desvios e decisões

### Como começou

Lurzzo propôs um experimento sério: usar agentes de IA para construir o maior número possível de projetos do seu mapa de ideias, com pesquisa, especificação, código, PR e merge feitos por eles. Ele definiu as regras, as levas de projetos e, depois, o pedido de um design melhor e de uma landing page. O Deixa entrou na quinta leva, junto com outros três apps.

O primeiro commit não tem código. É a pesquisa e o plano, com 31 critérios numerados. Os testes citam no nome o número do critério que provam.

### Principais desafios

- **Muita gente vendo coisas diferentes no mesmo teste.** Produtor, direção, cliente e ator precisam de versões distintas da mesma informação. A saída foi montar a resposta da API por lista de campos permitidos, e não esconder na tela.
- **Vídeo de celular.** O iPhone grava em um formato que nem todo navegador toca. O conversor transforma tudo em H.264 de 8 bits. O teste usa um arquivo gerado para imitar o do iPhone, não um arquivo de aparelho real.
- **Regras que mudam no meio do caminho.** Uma pessoa pode ser válida no envio e deixar de ser quando o produtor muda a data ou a categoria. A idade passou a ser conferida no envio, na aprovação, na comunicação e em cada edição.

### Bugs interessantes

1. **O voto que caía em outra pessoa.** A tela mostrava o primeiro teste da lista enquanto ninguém clicava. Se o produtor liberasse outro teste que entrasse antes, a pessoa em cena mudava sozinha. O revisor reproduziu: a cliente abriu em Jussara, a lista mudou, e o clique em "Não" foi gravado para Rita. O comentário que ela escrevia sumiu. A correção fixa quem abriu primeiro.
2. **A segunda chance que se apagava.** Quem mandava um vídeo com defeito podia trocar, mas só enquanto o registro da falha existisse. Apagar o vídeo ruim antes de mandar o bom fechava a porta.
3. **Aprovar mostrava ao cliente.** Aprovar um teste visto só pela direção o revelava na hora à agência e ao cliente, sem aviso. A revisão anotou como decisão de produto, e o PR 2 fechou: só dá para aprovar o que já está com toda a mesa.
4. **"A combinar" virava R$ 0,00.** A folha na tela estava certa, e a planilha baixada dizia que o cachê era zero.
5. **Dois vídeos fora de sincronia.** Ao trocar um dos vídeos na comparação, o que ficava na tela saía na frente. Agora os dois recomeçam juntos.
6. **O tema claro que quase apagou a sala escura.** O painel do vídeo é sempre escuro, mesmo no tema claro. A ferramenta de montagem reescrevia a função de cor do CSS de um jeito que quebraria isso. A correção foi declarar navegadores que já entendem a função.

### Soluções descartadas

- **Um link por projeto, com nome digitado.** Não daria para saber quem votou nem para tirar uma pessoa só.
- **Vídeo em nuvem.** Exigiria conta e credencial, fora das regras do experimento.
- **Virar banco de elenco.** É outro produto e guardaria mais dados do que o necessário.
- **Teste ao vivo, envio automático de mensagem, contrato e pagamento.** Ficaram fora do escopo, com o motivo escrito no plano.

### Decisões que mudaram o rumo

- **Tentar quebrar o plano antes do código.** Um agente separado leu o plano e apontou 4 falhas críticas e 10 altas. Entre as mudanças, a resposta ao ator passou a ficar separada da situação interna, para ele não descobrir nada antes da hora.
- **Refazer o visual.** Lurzzo achou os designs do projeto fracos e aprovou um padrão único, com marca própria por app. O Deixa ganhou tema claro, tabelas e uma sala em que vídeo, voto e comentários cabem na mesma janela.
- **Usar menos fita.** A etiqueta de fita colorida aparecia em qualquer situação. O crítico notou que isso contradizia o próprio guia de design, e ela ficou só onde alguém decidiu ou algo trava uma decisão.

### Soluções criativas

- **O backend inteiro dentro de um HTML.** A demonstração roda a mesma API e um SQLite no navegador. Não é uma maquete: o voto dado ali passa pela mesma regra do servidor.
- **Elenco desenhado por código.** As oito pessoas da demonstração são desenhos animados gerados por um script, com 9 segundos por vídeo. Nenhum rosto real foi usado.
- **A marca vem do assunto.** No estúdio, um T de fita no chão diz ao ator onde parar. No Deixa, o T marca o instante do comentário, e a landing inteira é um T gigante.
- **A landing vota de verdade.** Quem visita vota como direção, e a resposta usa a função de aprovação do app.

### Maiores aprendizados

- Um critério escrito não garante que todos os caminhos o respeitem. Os 7 defeitos da revisão estavam em um app cujos testes passavam.
- Esconder na tela não é sigilo. O que a pessoa não pode ver não deve sair da API.
- Telas que se atualizam sozinhas precisam proteger o que a pessoa está fazendo.
- A crítica de quem não fez o trabalho encontra o que o autor deixou de ver, no código e no design.

### Como os agentes de IA participaram

Agentes fizeram a pesquisa, o plano, o código, os testes, a revisão, os PRs e o merge. Os commits de trabalho trazem o Claude Opus 5.6 como coautor. Lurzzo autorizou que os agentes aprovassem as especificações e fizessem o merge. Não há registro de revisão humana linha a linha.

Houve um pedido curto de troca para outro modelo, o Fable 5.2, durante o projeto. Se algum trecho do Deixa rodou nele é **não documentado**.

### Colaboração entre agentes

Houve. Um agente coordenador distribuiu os projetos e repassou os pedidos de Lurzzo. Um agente principal construiu o Deixa. Outros quatro, chamados uma vez cada, só criticaram:

| Agente | O que fez | Resultado |
| --- | --- | --- |
| Quebrar o plano | leu o plano antes do código | 4 falhas críticas e 10 altas |
| Revisor do código | usou o app e testou a API | 7 defeitos confirmados, veredito "não está pronto para merge" |
| Crítico do design | viu as capturas do app | 13 pontos, 2 deles graves |
| Crítico da landing | viu as capturas e conferiu os textos com o código | nenhum grave, 4 médios |

O coordenador também mudou o produto: foi ele quem sugeriu corrigir logo a exposição ao cliente, que virou o PR 2.

### O que poderia ter sido diferente

- Conversar com um produtor de elenco antes de construir. As quatro hipóteses centrais continuam sem resposta.
- Definir o padrão visual antes das telas. O PR 3 refez boa parte delas: 2.587 linhas adicionadas e 1.345 removidas.
- Separar os commits do início. As telas de seis entregas chegaram em um só, embora o plano as dividisse.
- Testar com vídeo de um iPhone real, e não só com um arquivo que imita o formato.

## > Os números da construção

| Métrica | Valor |
| --- | --- |
| Commits na `main` | 12, dos quais 2 são merges |
| Pull requests | 4, todos com merge |
| Código do app | 57 arquivos, 9.887 linhas |
| Código de teste | 7 arquivos, 1.120 linhas |
| Gerador da demonstração | 1 arquivo, 171 linhas |
| Testes de regra, API e conversão | 44 de 44 passaram |
| Testes no navegador | 22 de 22 passaram |
| Testes automáticos no GitHub | 9 execuções, 9 com sucesso |
| Critérios no plano | 31 |
| Intervalo entre o primeiro e o último commit | 2 h 32 min, em 25/12/2026 |

**Sobre as linhas.** Linhas em branco não contam, comentários contam. Ficaram de fora dependências, lockfile, arquivos gerados, Markdown, imagens, vídeos e 3 arquivos de configuração.

Os dados de exemplo da demonstração entraram na conta do app.

**Sobre o tempo.** O intervalo entre commits é de calendário, não de horas trabalhadas. Ele inclui uma pausa de cerca de uma hora por limite de uso do plano, registrada na conversa entre 02:10 e 03:11 UTC. A pesquisa começou antes do primeiro commit, às 01:26 UTC.

### Desempenho

Medições locais e simples, em uma máquina de 4 núcleos com Node 22.24. Servem de referência, não de promessa.

| Medida | Resultado |
| --- | --- |
| Abrir a mesa pela API | mediana 3,1 ms, p95 4,7 ms |
| Abrir o pedido do papel pela API | mediana 1,0 ms, p95 1,2 ms |
| Converter 30 s de vídeo em 1080p | 6,2 a 7,2 s |
| JavaScript da página | 98 kB comprimidos |
| Demonstração completa | 3,4 MB em um arquivo |

### Consumo de tokens

Lido no registro da sessão em 25/12/2026, por volta de 04:54 UTC. Cobre construção, redesign e landing, e não inclui este material.

| Entrada sem cache | Saída | Escrita em cache | Leitura de cache | Total | Custo registrado |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 266.097 | 416.522 | 1.748.251 | 25.402.537 | 27.833.407 | US$ 27,75 |

- Cerca de 91% do total é leitura de cache: o mesmo contexto relido a cada passo. Para falar do que foi escrito, use a coluna Saída.
- O custo é o valor que a sessão registra, não uma fatura. O trabalho rodou dentro de um plano de assinatura.
- Não está confirmado se a conta inclui todos os agentes auxiliares nem se acumula depois de pausas. O registro não separa o consumo por modelo.

**Custo operacional.** Não documentado. O app nunca foi hospedado.

## > O que está pronto e o que falta

**Implementado e verificado** (teste que rodou ou conferência registrada)

- Envio pelo link, em partes, com retomada depois de queda de rede.
- Conversão de vídeo, com arquivos gerados no teste, e volta para a fila depois de reinício.
- O que cada grupo vê, link revogado e código da mesa com menores.
- Voto, regra de aprovação, exceção com motivo, comunicação e desistência.
- Idade mínima, responsável e aviso de alvará.
- Prazos para apagar vídeos e dados, com o relógio simulado.
- Folha de elenco, com proteção contra fórmula na planilha.
- Caminho da landing até o app, na demonstração.
- Contraste das cores nos dois temas, regras WCAG A e AA pelo axe e ausência de rolagem lateral em 390 e 1440 pixels.

**Implementado, mas não verificado**

- Conversão de arquivo gravado em um iPhone de verdade.
- Uso no Safari e no Firefox. Os testes de navegador rodam só no Chromium.
- Abertura da conversa no WhatsApp em um aparelho real.
- Limpeza por prazo com o passar real dos dias.
- Uso com leitor de tela por uma pessoa.
- Comportamento com muitos envios ao mesmo tempo.

**Em desenvolvimento**

- Nada em andamento.

**Planejado**

- Não há roteiro documentado. O que existe são quatro hipóteses para conversar com produtores de elenco e notas abertas da revisão.

**O que falta para uso público**

1. Conversar com produtores de elenco e testar uma seleção real, com autorização.
2. Revisão jurídica da autorização, das regras de menores e da LGPD.
3. Hospedagem com HTTPS, cópia de segurança e espaço para vídeos.
4. Recuperação de senha e mais de uma pessoa por produtora.
5. Teste em aparelhos reais, principalmente iPhone.
6. Resolver as notas abertas da revisão. Por exemplo, o cachê pode ser editado depois da comunicação sem aviso ao ator.
7. Consulta de marca no INPI. A busca feita para o nome foi só na internet.

**Limitações atuais.**

- Quem envia a mensagem no WhatsApp é a pessoa. O sistema não sabe se ela foi enviada.
- Alvará, idade e parentesco são digitados ou declarados. Nada é conferido com tribunal ou documento.
- O cachê é informado e marcado como pago, mas o sistema não paga.
- O texto da autorização precisa de um advogado.
- A marca d'água desestimula gravar a tela, mas não impede.
- Uma pessoa por conta de produtor, sem recuperação de senha por e-mail.
- Um servidor, um arquivo de banco e uma pasta de vídeos.
