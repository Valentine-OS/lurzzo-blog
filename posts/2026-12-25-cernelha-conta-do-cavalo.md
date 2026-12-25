---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: Um cavalo, três donos e um milissegundo
---

Zéfiro é um cavalo fictício com três sócios. Quando ele é ferrado por R$ 240,00, a conta precisa virar três, e os centavos têm de fechar. A Cernelha faz isso para haras e hípicas que hospedam cavalos de outras pessoas. O serviço é registrado uma vez no corredor, a cobrança nasce dali e cada dono abre um link para ver de onde veio cada valor.

O nome é o do ponto mais alto do dorso, de onde se mede a altura do cavalo.

![Página da Cernelha com dez cavalos em baias numeradas](assets/telas/cernelha.webp "Cada cavalo na sua baia, com o que está para vencer.")

## O aviso que dependia do relógio

Quando alguém registra um serviço sem preço, o sistema deve avisar. Para isso, o código gravava o cuidado com a hora exata e depois procurava por essa mesma hora, lendo o relógio de novo. Se o milissegundo virasse entre uma leitura e outra, o serviço ficava sem preço e sem aviso.

Os testes de regra usavam um relógio parado e nunca veriam isso. Quem pegou foi um teste no navegador, com o relógio de verdade, que falhou duas vezes seguidas. A correção parou de perguntar as horas: a função que cobra agora diz se faltou preço. Também nasceu um teste em que o relógio anda a cada leitura.

## O que continua em aberto

O Pix é estático e a baixa é manual. Não há boleto nem nota fiscal. A pesquisa foi toda feita em fontes escritas, sem conversar com quem administra um haras.

## Tudo sobre a Cernelha

O material completo está aqui embaixo. Abra só o que interessar.

## > O problema e quem já tentou resolver

- **Qual problema resolve?** O serviço prestado ao cavalo e a cobrança dele vivem em lugares diferentes. O que se perde no caminho não é cobrado, e o dono recebe um total sem explicação.
- **Quem enfrenta esse problema?** Gestores de haras e hípicas que hospedam cavalos de terceiros, a equipe da cocheira e os donos, sobretudo quando o cavalo tem sócios.
- **Como costuma ser resolvido hoje?** O plano do projeto descreve quadro, caderno, conversa e memória. Essa descrição parte do mapa de startups e da apresentação da Canterly, que se vende como substituta de quadro branco e planilha. Nenhum haras foi entrevistado.
- **Quais limitações motivaram a solução?** Na pesquisa, os produtos brasileiros encontrados atendiam outros públicos: o EquinoGestor, o criador; o iCavalo, o dono. A lacuna de quem hospeda e precisa fechar a conta de cada dono é uma leitura do agente. O tamanho do problema não está documentado.
- **Qual é a origem da ideia?** É a ideia 43 do "Mapa de startups" de Lurzzo, que reúne 50 ideias. A referência estrangeira no mapa é a Canterly. A versão brasileira acrescentou Pix, cotas entre sócios, exame de anemia infecciosa equina (AIE) e a autorização do dono para usar o cavalo em aula.

## > Um exemplo de uso, passo a passo

Zéfiro, da baia 7, é um cavalo fictício com três sócios: 33,34%, 33,33% e 33,33%. Em 19 de novembro ele foi ferrado, a R$ 240,00. O registro vira três cobranças: R$ 80,02, R$ 79,99 e R$ 79,99, que somam R$ 240,00. No começo de dezembro, a gestão abre as contas de novembro, vê os itens de cada sócio e fecha. Cada um recebe o próprio link e enxerga só a sua parte. Se um deles não autorizar aulas para outras pessoas, a agenda não marca Zéfiro com um aluno que não seja dono.

## > Tudo o que ele faz

**Público-alvo.** Haras e hípicas que hospedam cavalos de terceiros. Há três papéis: gestão, cocheira e dono do cavalo.

**Casos de uso**

- Ver, por cavalo, quantos dias faltam para cada cuidado.
- Registrar a visita do ferrador ou do veterinário para vários cavalos.
- Marcar aulas sem pôr cavalo ou instrutor em dois lugares.
- Conferir e fechar o mês, receber em partes, cancelar e refazer uma conta.
- Como dono, entender a conta, pagar por Pix e autorizar ou não o uso do cavalo em aula.

**Jornada principal**

1. A gestão cadastra cavalos, donos com cotas, planos de hospedagem e preços.
2. A cocheira ou a gestão registra os cuidados no celular, no corredor.
3. Cada registro vira cobrança, dividida pelas cotas do dia em que o serviço foi feito.
4. No mês seguinte, a gestão confere a prévia, resolve o que falta e fecha.
5. Cada dono recebe o link pelo WhatsApp, enviado pela gestão, e paga por Pix.
6. A gestão confirma o pagamento à mão.

**Funcionalidades centrais**

- Quadro de cuidados com prazo por cavalo.
- Registro em lote.
- Conta mensal com hospedagem por dia, planos com serviços inclusos e divisão por cota.
- Link do dono, com Pix e histórico.

**Funcionalidades secundárias**

- Agenda de aulas com autorização dos donos.
- Valores avulsos e descontos, pagamento parcial e pagamento desfeito.
- Acesso da cocheira, sem nenhum valor.
- Tema claro e escuro, busca com muitos cavalos, impressão da conta.
- Página de entrada em que se experimenta a divisão da conta.

**Diferenciais observáveis**

- A divisão entre sócios soma sempre o preço exato, sem perder nem criar centavo.
- A agenda recusa cavalo de terceiro em aula de outra pessoa enquanto faltar o sim de algum dono. Se o dono retira a autorização, as aulas futuras que dependiam dela são canceladas.
- O dinheiro não chega ao aparelho da cocheira: a API não envia valores a esse papel.
- Cada cavalo é reconhecido pela pelagem e pela marca da cabeça, os mesmos dados da resenha dele.

## > Mais telas

![Cernelha, no computador: o quadro da cocheira, com o prazo de cada cuidado por cavalo](assets/telas/cernelha-quadro-computador.webp "O quadro da cocheira, com o prazo de cada cuidado por cavalo.")

![Cernelha, no computador: um cuidado registrado de uma vez para vários cavalos](assets/telas/cernelha-registrar-computador.webp "Um cuidado registrado de uma vez para vários cavalos.")

![Cernelha, no computador: a ficha do Trovão, com cuidados, dono e hospedagem](assets/telas/cernelha-ficha-computador.webp "A ficha do Trovão, com cuidados, dono e hospedagem.")

![Cernelha, no computador: as aulas da semana](assets/telas/cernelha-aulas-computador.webp "As aulas da semana.")

![Cernelha, no computador: as contas do mês, abertas antes do fechamento](assets/telas/cernelha-contas-computador.webp "As contas do mês, abertas antes do fechamento.")

![Cernelha, no computador: o que o dono recebe: a conta, o Pix e os cuidados do cavalo dele](assets/telas/cernelha-link-do-dono-computador.webp "O que o dono recebe: a conta, o Pix e os cuidados do cavalo dele.")

![Cernelha, no celular: a página de entrada no celular](assets/telas/cernelha-landing-celular.webp "A página de entrada no celular.")

![Cernelha, no celular: o quadro da cocheira, com o prazo de cada cuidado por cavalo](assets/telas/cernelha-quadro-celular.webp "No celular: o quadro da cocheira, com o prazo de cada cuidado por cavalo.")

![Cernelha, no celular: um cuidado registrado de uma vez para vários cavalos](assets/telas/cernelha-registrar-celular.webp "No celular: um cuidado registrado de uma vez para vários cavalos.")

![Cernelha, no celular: a ficha do Trovão, com cuidados, dono e hospedagem](assets/telas/cernelha-ficha-celular.webp "No celular: a ficha do Trovão, com cuidados, dono e hospedagem.")

![Cernelha, no celular: as aulas da semana](assets/telas/cernelha-aulas-celular.webp "No celular: as aulas da semana.")

![Cernelha, no celular: as contas do mês, abertas antes do fechamento](assets/telas/cernelha-contas-celular.webp "No celular: as contas do mês, abertas antes do fechamento.")

![Cernelha, no celular: o que o dono recebe: a conta, o Pix e os cuidados do cavalo dele](assets/telas/cernelha-link-do-dono-celular.webp "No celular: o que o dono recebe: a conta, o Pix e os cuidados do cavalo dele.")

## > Como funciona por dentro

- **Linguagens:** TypeScript, CSS e SQL.
- **Frameworks:** Hono 5 na API, React 19 nas telas e Vite 8 na montagem.
- **Bibliotecas relevantes:** `@noble/hashes` (senha e sessão), `qrcode-generator` (QR do Pix), `lucide-react` (ícones) e Sofia Sans (fonte). Em desenvolvimento, Vitest, Playwright, Biome e sql.js.
- **Banco de dados:** SQLite, pelo módulo `node:sqlite` do Node 22, com 19 tabelas. Esse módulo ainda é marcado como experimental na versão usada (22.24.0).
- **APIs e integrações:** nenhuma chamada externa. O código Pix é calculado no próprio sistema, conforme o manual do Banco Central, e o WhatsApp é um link `wa.me`.
- **Infraestrutura:** um processo Node e um arquivo de banco. Integração contínua no GitHub Actions.
- **Autenticação:** e-mail e senha para a equipe, com scrypt, sessão de 30 dias em cookie `HttpOnly` e bloqueio por 15 minutos depois de 10 tentativas erradas. O dono entra por um link com 32 caracteres aleatórios, que a gestão pode trocar.
- **Armazenamento:** só o arquivo SQLite. Não há envio de fotos nem de laudos.
- **Inteligência artificial:** nenhuma dentro do produto. A IA foi usada para construí-lo.
- **Distribuição e deployment:** não houve deploy. O sistema roda com `npm start`, e a demonstração é um único arquivo HTML que abre sem servidor.

**Funcionamento da arquitetura.** São três camadas: `src/dominio` tem as regras puras (rateio, hospedagem, prazos, Pix), `src/api` tem as rotas e `src/web` tem as telas. A API fala com o banco por uma interface de quatro operações. No servidor, atrás dela está o SQLite do Node. Na demonstração, está um SQLite que roda dentro da aba.

**Em linguagem acessível.** Pense em um caderno com regras. Quando alguém anota "Trovão foi ferrado hoje", o sistema procura quem são os donos naquele dia, qual plano o cavalo tinha e se o plano já incluía o serviço. Com isso, escreve em outra página quanto cada dono deve. Essa página fica em aberto até o fim do mês. No fechamento, tudo o que está em aberto vira conta, e a conta não muda mais. Se algo estava errado, a gestão cancela a conta, e as anotações voltam a ficar em aberto. Nada é sobrescrito: mudar o preço hoje não altera o que aconteceu ontem.

## > Bastidores: bugs, desvios e decisões

Os horários abaixo estão em UTC, em 25 de dezembro de 2026. No Brasil, o trabalho começou às 22h26 da véspera de Natal.

### Como o desenvolvimento começou?

Lurzzo propôs um experimento: usar agentes de IA para construir, com qualidade, o maior número possível de projetos do mapa de startups. Definiu as regras (pesquisa individual, escopo enxuto, integrações sem credenciais complicadas), escolheu quantas ideias entravam em cada leva e deixou os agentes aprovarem as próprias specs e fazerem o merge. A Cernelha veio na quinta leva.

O trabalho no app começou às 01:26. Às 01:29 já havia pesquisa e plano, e às 02:00 a primeira versão completa entrou na `main`. Depois vieram três pedidos: visual refeito no padrão comum aos apps, telas com dados extremos e página de entrada, que entrou às 04:06.

### Quais foram os principais desafios?

- **O tempo dentro da cobrança.** Donos, planos e preços mudam no meio do mês, e um serviço pode ser lançado depois do fechamento. A resposta foi dar vigência a tudo.
- **O centavo.** Dividir R$ 100,00 por três donos não dá conta redonda. O dinheiro é guardado em centavos inteiros, e as cotas, em centésimos de 1%.
- **Um público de mão suja.** A primeira versão do celular não seguia a urgência. A crítica de design apontou, e o quadro virou uma lista que começa pelo que venceu.

### Quais bugs interessantes apareceram?

1. **O milissegundo que escondia um aviso.** Um serviço sem preço deveria gerar um aviso. O código gravava o cuidado com a hora do instante e depois o procurava por essa mesma hora, lendo o relógio de novo. Se o milissegundo virava no meio, o aviso não aparecia. Nos testes de regra o relógio era parado, então tudo dava certo.
2. **A cobrança que sumia.** Um ferrageamento de R$ 250,00 já feito desaparecia da prévia se o plano passasse a incluir o serviço e, depois, os donos fossem trocados. A prévia caía de R$ 1.150,00 para R$ 900,00 sem aviso. Um agente revisor provou o erro com uma sonda.
3. **O centavo a mais.** Um cavalo que saía num dia e voltava no outro pagava R$ 900,02 em um plano de R$ 900,01.
4. **226 cuidados de uma vez.** Com um haras de teste de 60 cavalos, o quadro no celular listava 226 cuidados sem registro. Passou a mostrar 8 e abrir o resto a pedido.
5. **O botão "Sair" que não saía do lugar.** Na página de entrada, a tela voltava ao quadro antes de a sessão terminar. O teste de navegador pegou antes do commit, e continua lá.

### Quais soluções foram descartadas?

- Calcular a conta ao abrir a tela. Uma mudança de preço alteraria uma conta já enviada.
- Senha para o dono do cavalo. Seria mais um cadastro para quem só quer ver a conta.
- Só mostrar na agenda a aula que perdeu a autorização. O plano inicial previa isso; a rodada de crítica mudou para cancelar a aula, com o motivo.
- Boleto, baixa automática do Pix, nota fiscal e guia de trânsito, por exigirem contas ou credenciais. Reprodução e genealogia, por já haver produto brasileiro.

### Quais decisões alteraram o rumo do projeto?

- **Mirar em quem hospeda, não em quem cria.** Saiu da pesquisa e definiu que o centro do produto seria a conta.
- **Quebrar o plano antes do código.** Um agente que não escreveu o plano achou 5 problemas críticos e 6 altos. O caso de hospedagem que deixaria de ser cobrada em silêncio virou o critério 35.
- **O pedido de Lurzzo por designs melhores.** Ele achou os visuais do projeto fracos e aprovou um padrão comum. Isso levou a tema escuro, contraste conferido por teste e celular refeito.

### Houve alguma solução particularmente criativa?

A demonstração não imita o sistema: ela é o sistema. O mesmo código da API roda dentro da aba do navegador, sobre um SQLite em memória. E o haras de exemplo não é gravado direto no banco. Ele é construído pela própria API, com o relógio recuado, em 87 pedidos, para nunca ficar em um estado que as regras não permitiriam.

No visual, cada cavalo aparece como no programa de uma prova, com a manta numerada e a cabeça desenhada com a pelagem dele.

### Quais foram os maiores aprendizados?

- Relógio parado em teste esconde erro de relógio.
- Todos os 44 testes da época passavam quando o revisor achou quatro erros, dois deles com cobrança que sumia. Teste verde prova o que foi perguntado.
- A crítica de um agente que não participou da construção encontrou problemas em todas as etapas em que foi usada: plano, código, telas e página de entrada.
- Texto de venda também precisa de revisão. A primeira versão da página prometia mostrar, em cada valor, quem fez o serviço e o lote da vacina. O app mostra isso em outro lugar, e só quando alguém preenche. A frase foi corrigida.

### Como os agentes de IA participaram?

Agentes fizeram a pesquisa, a spec, o design, o código, os testes, as revisões, os pull requests e os merges. Lurzzo definiu o experimento, as regras, as levas, o pedido de redesign e o da página de entrada. Ele não escreveu código da Cernelha nem aprovou a spec linha a linha: delegou essas decisões. Os commits de merge saem no nome da conta dele no GitHub, mas foram feitos por agentes.

A maior parte rodou no Claude Opus 5.6. Houve um pedido de troca para o Fable 5.2 durante o redesign, revertido pouco depois. Quanto do trabalho rodou em cada modelo não está documentado. Às 03:29, o trabalho parou por limite de uso e voltou cerca de um minuto depois.

### Houve colaboração entre múltiplos agentes?

Sim. Um agente coordenador conversava com Lurzzo e distribuía os pedidos entre os 22 apps. Um agente principal construiu a Cernelha. Outros quatro trabalhos foram entregues a agentes que não tinham construído aquilo que avaliavam:

| Papel | Resultado |
| --- | --- |
| Quebrar o plano | 5 problemas críticos e 6 altos |
| Revisar o código | 4 erros confirmados por sonda |
| Criticar as telas | 15 pontos |
| Criticar a página de entrada | 11 pontos |

A base técnica (sessão, banco, Pix, datas) foi reaproveitada da Véspera, outro app do mesmo experimento.

### O que poderia ter sido feito de outra maneira?

- Falar com um gestor de haras antes de escrever a spec. A pesquisa foi toda feita em fontes escritas.
- Rodar os testes de navegador durante a revisão. O registro diz que o revisor não os executou.
- Fazer testes com o relógio andando desde o início.
- Conferir listas longas e telas vazias já na primeira versão, e não no terceiro PR.
- Começar pelo celular, que é o aparelho da cocheira.

## > Os números da construção

| Métrica | Valor |
| --- | ---: |
| Commits | 16, dos quais 4 merges |
| Pull requests | 4, todos com merge |
| Arquivos de código do app | 59 |
| Linhas de código do app | 11.627 (11.299 sem linhas em branco) |
| Arquivos de teste | 13 |
| Linhas de teste | 1.368 (1.294 sem linhas em branco) |
| Testes de regra, API e design | 52 de 52 passaram, em 3,2 s |
| Testes de navegador | 14 de 14 passaram, em 13,6 s: 7 roteiros em 2 tamanhos de tela |
| Critérios de aceite na spec | 37 |
| Rotas da API | 44 |
| Intervalo entre o primeiro e o último commit | 2 h 36 min |
| Execuções do CI | 11: 8 passaram e 3 falharam |

As linhas de código incluem comentários. Ficaram fora dependências, lockfile, configurações, Markdown, imagens, o CSS gerado e os dados de exemplo.

O intervalo entre commits é tempo de calendário e inclui uma pausa de mais de uma hora entre o PR 1 e o redesign. Não são horas trabalhadas. As horas efetivas não estão documentadas.

**As três falhas do CI.** A primeira foi na `main`, quando só havia documentos e faltava o `package-lock.json`. As outras duas foram o mesmo erro real, o do milissegundo.

**Desempenho.** Medido em um contêiner de nuvem, com Chromium sem janela. Serve como ordem de grandeza, não como promessa.

- A demonstração, com 2,6 MB (1,2 MB comprimida), leva de 1,2 a 1,8 s até mostrar a página de entrada, em 5 aberturas. Nesse tempo ela cria o banco e o haras de exemplo.
- O JavaScript do app tem 340 kB (106 kB comprimido) e o CSS, 66 kB (20 kB comprimido), segundo o `npm run build`.
- Tempo de resposta sob carga: não documentado.

**Consumo de tokens.** Lido no registro da sessão em 25 de dezembro de 2026, por volta de 04:54 UTC. Cobre construção, redesign e página de entrada, sem este material.

| Entrada sem cache | Saída | Escrita em cache | Leitura de cache | Total |
| ---: | ---: | ---: | ---: | ---: |
| 269.730 | 460.811 | 1.962.148 | 31.020.713 | 33.713.402 |

- Cerca de 92% do total é leitura de cache, isto é, o mesmo contexto relido a cada passo. Para falar do que foi gerado, use a coluna Saída.
- A sessão registra US$ 32,83. **Isso não é uma fatura.** O trabalho rodou dentro de um plano de assinatura.
- Não está confirmado se o registro inclui todos os subagentes, nem se acumula a sessão inteira depois de pausas.

**Custos operacionais.** Não há, porque nada está no ar. O custo de hospedagem não foi estimado.

**Outros números.** O haras de exemplo tem 10 cavalos, 8 clientes, 59 cuidados, 17 aulas, 82 cobranças e 7 contas. São dados fictícios, não uso real.

## > O que está pronto e o que falta

**Implementado e verificado**, por teste que rodou nesta medição

- Cadastro de cavalos, donos, cotas e planos, e separação entre haras.
- Prazos de cuidado, registro em lote, recusa de repetido e cuidado sem preço.
- Agenda com conflito de horário e autorização de todos os donos.
- Hospedagem por dia, divisão por cota, fechamento, reajuste, cancelamento e pagamento parcial.
- Papel cocheira sem acesso a valores.
- Link do dono, autorização por ele e troca do link.
- Código Pix igual ao exemplo do manual do Banco Central, com o valor do saldo.
- Link do WhatsApp com o telefone e o valor certos.
- Página de entrada, demonstração, navegação por teclado, contraste nos dois temas e telas cheias sem rolagem lateral.

**Implementado, mas não verificado**

- Pagamento de um código Pix gerado, em banco de verdade.
- Funcionamento no Safari, no Firefox e em aparelhos físicos.
- Leitor de tela.
- Uso atrás de proxy, com HTTPS, e a troca de senha por comando.
- Comportamento com muitos acessos ao mesmo tempo.
- Impressão da conta em papel.

**Em desenvolvimento**

- Nada, na data desta medição.

**Planejado**

- Não há roteiro aprovado. As pendências registradas são corrigir a data de entrada, apagar valor avulso pela tela, avisar quando um cavalo ganha dono e fica sem plano, mostrar o próximo cuidado na lista de cavalos e diferenciar os tons de tordilho.

**O que falta para uso público**

1. Validar com haras de verdade as regras de cobrança e o vocabulário.
2. Hospedar com HTTPS, cópia de segurança do banco e monitoramento.
3. Criar um caminho para atualizar o esquema do banco, que hoje só sabe criar tabelas do zero.
4. Recuperar senha por e-mail. Hoje isso exige um comando no servidor.
5. Escrever termos de uso e política de privacidade, e oferecer exportação e exclusão de dados pessoais.
6. Testar o Pix em bancos reais e decidir se a baixa manual basta.
7. Resolver as correções pendentes da lista acima.

**Limitações atuais**

- O Pix é um código estático. O sistema não fica sabendo do pagamento, e a baixa é manual.
- O WhatsApp só abre com o texto pronto. Quem envia é a pessoa.
- Não emite boleto, nota fiscal nem guia de trânsito animal, e não calcula multa ou juros.
- Os intervalos de cuidado são sugestões editáveis. Não garantem que o cavalo esteja regular para viajar.
- A autorização pelo link registra data e origem, mas não prova quem clicou.
- Não há como corrigir a data de entrada errada de um cavalo, nem apagar um valor avulso pela tela.
- Um cavalo da casa que ganha dono fica sem plano, e o fechamento não avisa.
