---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: "O site está em dia." Só que ninguém tinha conseguido ler
---

Manutenção de site bem feita não aparece. O dono do negócio só lembra da mensalidade quando a página cai. O Tramela lê cada site por fora, uma vez por dia, confere vinte itens e prepara um boletim mensal com a marca da agência, escrito para quem tem uma floricultura e não para quem programa.

O maior risco desse produto é dizer "em dia" sobre um site que não foi verificado.

![Página do Tramela com um boletim de segurança de uma padaria fictícia](assets/telas/tramela.webp "O boletim que o cliente da agência recebe, preso pela tramela.")

## O mesmo erro, duas vezes

A primeira versão do plano caía nele, porque dava "em dia" a tudo que não tivesse problema. Um agente mostrou que um site que bloqueia a leitura sairia como saudável, e nasceu a situação "sem leitura".

O plano foi corrigido e virou código, com 73 testes passando. Aí a revisão montou um caso com uma leitura boa no começo do mês e três bloqueadas depois. O boletim saiu com "O site está em dia" e "no ar em 4 de 4 leituras".

A regra estava escrita, os testes estavam verdes e o erro voltou por outra porta. Se "não sei" não tiver um nome próprio no sistema, alguma contagem vai colocá-lo do lado bom.

## O que continua em aberto

O Tramela nunca leu um site público, só servidores montados para o teste. Os e-mails são simulados. A leitura externa não é teste de invasão, e nenhuma agência disse ainda se o boletim faria diferença.

## Tudo sobre o Tramela

O material completo está aqui embaixo. Abra só o que interessar.

## > O problema e quem já tentou resolver

**Qual problema resolve.** A agência cobra por prevenção, e prevenção que funciona não deixa rastro. Na renovação do contrato, o cliente pergunta pelo que pagou.

**Quem enfrenta.** O recorte escolhido foi a agência com 20 sites ou mais. O tamanho desse público não foi medido.

**Como se resolve hoje.** Segundo a pesquisa de mesa:

| Caminho | O que deixa aberto |
| --- | --- |
| Verificadores gratuitos de cabeçalhos | um site por vez, em siglas, para quem programa |
| Ferramentas de manutenção de WordPress com relatório de marca branca | exigem plugin e só servem para WordPress |
| Auditorias avulsas em PDF | não acompanham o site no mês seguinte |
| Produto com 48 verificações e nota | em inglês, e a nota é o produto, não a conversa com o cliente |

**Limitações que motivaram a solução.** A conclusão da pesquisa foi que verificar é mercadoria. O que falta é a tradução mensal. Dois fatos de calendário reforçam: a validade máxima de certificados cai para 100 dias em 15 de março de 2027, o que multiplica as renovações, e o PHP 8.2 sai de suporte em 31 de dezembro de 2026.

**Origem da ideia.** É a ideia 39 do "Mapa de startups" de Lurzzo, um conjunto de 50 ideias.

## > Um exemplo de uso, passo a passo

Com dados inventados.

A agência Farol Digital cuida dos dois sites da Floricultura Jasmim. Uma foto da loja virtual é carregada por conexão comum, e o navegador pode bloqueá-la. Na carteira, o motivo aparece como "Partes da página chegam sem proteção". No rascunho de novembro, a agência marca "Vamos corrigir", escreve duas frases para a cliente e publica. A dona da floricultura abre o link no celular e lê "Tudo funcionando, com 1 ponto para acompanhar". Logo abaixo está o que é, por que importa e o que será feito. Esse caminho é percorrido por um teste de navegador.

## > Tudo o que ele faz

**Público-alvo.** Quem usa todo dia é a pessoa que cuida da carteira de sites na agência. Quem recebe o resultado é o dono do negócio, que lê no celular ou no papel.

**Casos de uso**

- Saber, de manhã, em qual site mexer primeiro.
- Mostrar ao cliente, todo mês, o que foi conferido e feito.
- Registrar por escrito que uma pendência depende do cliente.
- Perceber que vários sites falham no mesmo item, porque a fila de itens tem sempre a mesma ordem.

**Jornada principal**

1. A agência cria a conta e cadastra um cliente e o site dele.
2. Comprova que cuida do site, com um registro no DNS, um arquivo ou uma marca na página inicial.
3. O Tramela faz a primeira leitura e repete a cada 24 horas.
4. Na virada do mês nasce um rascunho de boletim por cliente.
5. A agência escolhe, para cada pendência, "Vamos corrigir", "Depende de você" ou "Conviver com o risco".
6. Publica. O texto para o WhatsApp sai pronto, com o link.
7. O cliente abre sem precisar de conta, e a agência vê que foi aberto.

**Funcionalidades centrais:** leitura passiva de vinte itens, prova de controle, carteira por urgência, comparação com o mês anterior, editor de boletim com a marca da agência, link público e versão em A4.

**Funcionalidades secundárias:** equipe com três papéis (dono, editor e leitor), convites por link, arquivamento de clientes, reedição numerada de um boletim já publicado, contagem de aberturas, tema claro e escuro, página de apresentação e demonstração em um arquivo só.

**Diferenciais observáveis**

- Não há nota numérica. A situação sai em palavras: "Agir agora", "Acompanhar", "Em dia", "Sem leitura".
- "Não conferido" é um estado próprio e não conta como em dia.
- O boletim publicado fica congelado por uma regra no banco de dados. Corrigir exige retirar, e o cliente vê "2ª edição" no mesmo link.
- Cada item é uma tramela desenhada: deitada está em dia, inclinada pede atenção, em pé é "agir agora". Dá para ler sem distinguir cores.
- Na página de apresentação, o visitante digita o nome e a cor da própria agência, e o boletim de exemplo muda na hora.

## > Mais telas

![Tramela, no computador: o boletim depois que o visitante digita outro nome e troca a cor](assets/telas/tramela-landing-com-outra-marca-computador.webp "O boletim depois que o visitante digita outro nome e troca a cor.")

![Tramela, no computador: o mesmo item em três línguas: a do servidor, a da equipe e a do cliente](assets/telas/tramela-landing-vinte-itens-computador.webp "O mesmo item em três línguas: a do servidor, a da equipe e a do cliente.")

![Tramela, no computador: a carteira de sites, por ordem de urgência](assets/telas/tramela-carteira-computador.webp "A carteira de sites, por ordem de urgência.")

![Tramela, no computador: um site com o certificado para vencer e a orientação de correção](assets/telas/tramela-site-computador.webp "Um site com o certificado para vencer e a orientação de correção.")

![Tramela, no computador: o editor do boletim, com a pendência a decidir e a prévia ao lado](assets/telas/tramela-editor-computador.webp "O editor do boletim, com a pendência a decidir e a prévia ao lado.")

![Tramela, no computador: o começo do boletim publicado](assets/telas/tramela-boletim-computador.webp "O começo do boletim publicado.")

![Tramela, no celular: a página de entrada no celular](assets/telas/tramela-landing-celular.webp "A página de entrada no celular.")

![Tramela, no celular: a carteira de sites, por ordem de urgência](assets/telas/tramela-carteira-celular.webp "No celular: a carteira de sites, por ordem de urgência.")

![Tramela, no celular: o começo do boletim publicado](assets/telas/tramela-boletim-celular.webp "No celular: o começo do boletim publicado.")

## > Como funciona por dentro

| Tema | O que é usado |
| --- | --- |
| Linguagens | TypeScript 7.1, SQL, CSS |
| Frameworks | Hono 5 no servidor; React 19.3 e React Router 8.5 nas telas |
| Bibliotecas relevantes | `postgres` (acesso ao banco), Zod (validação), ipaddr.js (classificação de IP), tldts (domínios), Lucide (ícones) |
| Ferramentas | Vite 8.4, Vitest 5.1, Playwright 1.66, Biome 2.6, verificador do guia de design |
| Banco de dados | PostgreSQL 16, também usado como fila de tarefas |
| APIs e integrações | RDAP, para o vencimento do domínio; endoflife.date, pelo GitHub, para versões de WordPress e PHP. Nenhuma pede credencial |
| Infraestrutura | Um processo Node 22 e um Postgres. Integração contínua no GitHub Actions |
| Autenticação | E-mail e senha, com scrypt; sessão em cookie `HttpOnly`; limite de tentativas por e-mail e por IP |
| Armazenamento | Tudo no Postgres, inclusive os logos |
| Inteligência artificial no produto | Nenhuma. Os textos vêm de um catálogo fixo escrito para os vinte itens |

**Como o sistema funciona, em linguagem acessível.** Imagine um zelador com uma prancheta. Todo dia ele passa na frente de cada site, sem entrar, e anota o que vê: a porta abriu, a placa está na validade, a luz está acesa. Essa é a coleta. Depois, sentado, compara as anotações com uma tabela de regras e diz o que está em dia. Essa é a avaliação. As duas partes são separadas no código, e por isso toda regra pode ser testada sem internet.

No fim do mês, o sistema junta as anotações, compara com o último boletim publicado e separa o que foi resolvido, o que apareceu e o que continua. O resultado vira um rascunho. Quando a agência publica, uma cópia é guardada, e o próprio banco recusa mudanças nela.

**Dois cuidados que moldaram a arquitetura**

- *O servidor visita endereços digitados por usuários.* Sem proteção, alguém poderia usá-lo para alcançar a rede interna de quem hospeda o sistema. Um único arquivo abre essas conexões. Ele resolve o nome, recusa o que não é endereço público, conecta exatamente no IP que conferiu e repete tudo a cada redirecionamento.
- *Várias agências dividem o mesmo banco.* O isolamento é feito pelo Postgres, com Row Level Security. A conta que a aplicação usa não lê nenhuma tabela sozinha. Uma consulta que esqueça o filtro devolve só as linhas da própria agência.

**Distribuição e deployment.** Não há nada publicado na internet. O README descreve como compilar, migrar o banco e iniciar. Existe um `docker-compose.yml` só para o Postgres de desenvolvimento, e não há imagem de contêiner da aplicação. A demonstração é um arquivo HTML único com respostas gravadas.

## > Bastidores: bugs, desvios e decisões

### Quem fez o quê

Lurzzo criou o experimento, definiu as regras e as levas de projetos, liberou os agentes para aprovar specs e fazer merge, e pediu o padrão de design e a landing. Agentes de IA fizeram a pesquisa, o plano, o código, as revisões e o merge. Não há registro de revisão de código por Lurzzo antes do merge: essa etapa foi delegada aos agentes.

### Como começou

O primeiro commit não tem código. Tem pesquisa, documento de produto e plano. Antes de construir, um segundo agente recebeu a tarefa de quebrar o plano. Ele apontou 2 problemas críticos e 10 altos, todos incorporados quatro minutos depois do primeiro commit.

### A história principal: o mesmo erro, duas vezes

O maior risco do produto é dizer "em dia" sobre um site que ninguém conseguiu ler.

1. **No plano.** A primeira versão dava "em dia" a tudo que não tivesse problema. O agente que atacou o plano mostrou que um site que bloqueia a leitura sairia como saudável. Nasceu a situação "sem leitura".
2. **No código.** O plano corrigido foi implementado, com 73 testes passando. Uma revisão independente montou um caso: leitura boa no dia 2 e três leituras barradas até o dia 29. O boletim saiu "O site está em dia", "no ar em 4 de 4 leituras".
3. **Um segundo caminho.** O mesmo valia para um site cuja prova de controle sumiu, se a última leitura fosse recente.

A regra estava escrita, os testes estavam verdes e o erro existia. A causa foi olhar a data da última leitura de qualquer tipo, e não da última que de fato conferiu a página. Os dois casos foram corrigidos e viraram testes.

### Outros bugs interessantes

- **O formatador que quebrou a documentação.** O Biome reformatou os arquivos Markdown e estragou o bloco de dados do guia de design, que é a fonte das cores e medidas. Hoje o Markdown fica fora do formatador.
- **A tela que caía ao trocar de página.** Um efeito do React devolvia o retorno da função, uma Promise no navegador usado, e o React esperava uma função de limpeza. A correção foi um par de chaves.
- **O defeito que o teste não via.** Na landing, a abertura passava da margem direita em telas de 390 px. O teste de rolagem lateral passava, porque a página cortava a sobra. Um agente crítico mediu as posições e achou.
- **A página que prometia demais.** A landing dizia que o boletim publicado "não muda mais". O código permite retirar e publicar uma nova edição. O crítico conferiu a frase contra o código, e o texto mudou.
- **O exemplo que se contradizia.** A landing mostrava um domínio com DMARC `p=none` e recomendava publicar `p=none`. O exemplo foi trocado.

### Soluções descartadas

| Descartado | Motivo registrado |
| --- | --- |
| Nota numérica por site | uma nota 73 gera a pergunta "por que não 100?" |
| Redis para a fila | segundo serviço para manter, sem ganho neste volume |
| Filtrar por agência em cada consulta | uma consulta esquecida vazaria dados |
| Montar o boletim na hora da leitura | uma regra nova mudaria o passado |
| Aceitar a declaração da agência de que cuida do site | permitiria ler site alheio |
| Bloquear a conta após dez senhas erradas | qualquer um trancaria a dona; virou limite por e-mail e IP |

### Decisões que mudaram o rumo

- **O produto é a tradução, não a verificação.** Saiu da pesquisa e definiu o resto.
- **Pendência leve não exige decisão.** Mudou durante a construção, para que fechar 20 boletins em menos de uma hora seja plausível. Esse tempo é meta e não foi medido.
- **Padrão de design comum.** Lurzzo achou fracos os designs dos primeiros aplicativos e aprovou um padrão para todos. O Tramela ganhou tema escuro, nova escala de letra e ícones, com o aplicativo já funcionando.

### A solução mais criativa

A tramela como sinal. A posição da peça é decidida pela mesma função que decide a situação do site, então o desenho e a etiqueta não se contradizem. Na landing, a peça prende o boletim em uma porta azul, e a parede da tela de login é a mesma porta.

O laboratório também merece menção: o projeto sobe servidores locais com certificados vencidos, WordPress velho e páginas quebradas, e monta uma agência fictícia. As leituras de demonstração passam pelo mesmo caminho de código da leitura real.

### Como os agentes participaram

- Um agente principal pesquisou, planejou, programou e escreveu os textos.
- Quatro agentes separados tiveram papel de contestar: um atacou o plano, um revisou o código, um criticou as telas do aplicativo e um criticou a landing.
- Um agente coordenador repassou pedidos e padrões entre os projetos do experimento.
- A revisão do código e a crítica das telas rodaram em paralelo.

A maior parte do trabalho usou o Claude Opus 5.6, com um período curto de Fable 5.2 a pedido de Lurzzo. O trabalho parou por cerca de uma hora quando o limite de uso do plano foi atingido, no meio da construção das telas.

### Maiores aprendizados

- Teste escrito por quem escreveu o código confirma o que essa pessoa já pensou. Os dois erros mais graves foram achados por quem recebeu só o pedido e o plano.
- Conferir texto de marketing contra o código acha erros de verdade.
- Uma regra de design só se mantém se algo recusar o desvio. Aqui, o lint falha quando uma cor aparece fora do guia de design.

### O que poderia ter sido diferente

- **Entrevistar uma agência antes de construir.** É a maior lacuna.
- **Ler alguns sites públicos com permissão.** O leitor só conhece servidores feitos pelo próprio projeto.
- **Transformar cada risco do plano em teste antes do código.** O erro do "em dia" estava descrito e ainda assim passou.
- **Aplicar o padrão visual desde o início.** Ele chegou depois das telas prontas e gerou retrabalho.
- **Preservar os commits.** Os dois merges juntaram tudo em um commit cada, e o histórico detalhado só existe nas referências dos PRs.

## > Os números da construção

| Métrica | Valor |
| --- | --- |
| Commits na `main` | 4, nenhum de merge |
| Commits dentro dos PRs | 9 no PR 1 e 1 no PR 2, juntados por squash |
| Arquivos versionados | 123 |
| Código do aplicativo | 71 arquivos, 9.431 linhas (9.000 sem linhas em branco) |
| Testes | 12 arquivos, 1.813 linhas (1.703 sem linhas em branco) |
| Laboratório e demonstração, à parte | 8 arquivos, 794 linhas |
| Testes de regra, banco e rede | 79 de 79 passaram |
| Testes de navegador | 6 de 6 passaram |
| Integração contínua | 4 de 4 execuções com sucesso, de 98 a 126 segundos cada |
| Critérios de aceite do plano | 35 |
| Itens conferidos por site | 20 |

Ficam fora da contagem de código: dependências, lockfile, `src/web/tokens.css` (gerado), JSON, YAML, imagens e Markdown.

**Tempo.** Do primeiro commit (24/12/2026, 22h45 de Brasília) ao último medido (25/12/2026, 1h18) há 2 horas e 33 minutos de calendário. Isso inclui a parada de cerca de uma hora e outras esperas. Não são horas trabalhadas.

**Desempenho, em ambiente local**

| Medida | Valor | Condição |
| --- | --- | --- |
| Resposta da lista da carteira | mediana de 6,2 ms, máximo de 9,7 ms | 30 chamadas a `GET /api/carteira`, 16 sites e 821 leituras no banco, tudo na mesma máquina |
| JavaScript da página | 540 KB, 194 KB comprimido | saída de `vite build` |
| CSS | 38,5 KB, 7,7 KB comprimido | saída de `vite build` |

Não há medida com rede real, muitos usuários ou carteiras grandes.

**Consumo de tokens na construção, no redesign e na landing**

| Entrada sem cache | Saída | Escrita em cache | Leitura de cache | Total |
| ---: | ---: | ---: | ---: | ---: |
| 526.372 | 469.763 | 1.849.718 | 32.728.370 | 35.574.223 |

- 92% do total é leitura de cache, o mesmo contexto relido a cada passo. Para falar do que foi escrito, o número é a saída: cerca de 470 mil tokens.
- A sessão registra um custo de US$ 36,22. É um valor de referência, não uma fatura: o trabalho rodou dentro de um plano de assinatura.
- Não está confirmado se o registro inclui todos os subagentes nem se acumula depois de pausas. Este material ficou fora da conta.

**Custos operacionais.** Não documentados. Nada foi hospedado.

## > O que está pronto e o que falta

**Implementado e verificado** (por teste automático ou conferência registrada)

- Conta, entrada, equipe, convites e papéis.
- Isolamento entre agências no banco.
- Prova de controle pelos três caminhos, contra servidores locais.
- Bloqueio de endereços internos e conferência a cada redirecionamento.
- Regras dos vinte itens e ordem da carteira.
- Fila de leituras, repetição após queda e virada do mês.
- Edição, publicação, retirada e segunda edição do boletim.
- Contraste das cores por cálculo, uso por teclado e telas de 360 a 1440 px.
- Boletim em A4, com o PDF conferido visualmente.
- Página de apresentação e demonstração em um arquivo.

**Implementado, mas não verificado**

- Leitura de sites públicos reais.
- Consulta real de vencimento de domínio por RDAP.
- Atualização semanal da tabela de versões pelo próprio servidor.
- Instalação de produção com HTTPS e proxy, como descrita no README.
- Comportamento com muitos sites ou várias cópias do servidor ao mesmo tempo.

**Em desenvolvimento**

- Nada em andamento no momento desta medição.

**Planejado**

- Não há roteiro aprovado. Ficaram fora desta versão, por escrito: cobrança, envio real de e-mail, recuperação de senha por e-mail, domínio próprio no link e exclusão definitiva de clientes.

**O que falta para uso público**

1. Ler um grupo pequeno de sites reais, com permissão, e conferir os resultados à mão.
2. Ligar um provedor de e-mail e a recuperação de senha.
3. Escolher hospedagem, com HTTPS, cópia de segurança e monitoramento.
4. Tratar as notas abertas da revisão. A principal: duas agências que comprovem o mesmo site podem, cada uma, pedir leitura manual a cada dez minutos.
5. Escrever termos de uso e política de privacidade, com apoio jurídico.
6. Entrevistar agências e testar se o cliente final abre o boletim.

**Limitações atuais**

- Nenhum e-mail é enviado. Boletins, alertas e convites ficam registrados como simulados, e a tela diz isso.
- Nunca leu um site público de verdade. O ambiente de construção só alcançava servidores locais.
- Não tem cobrança, planos nem recuperação de senha por e-mail.
- Boletins são publicados um a um.
- A leitura é externa. Não é teste de invasão nem parecer de LGPD, e o boletim diz isso no pé.
