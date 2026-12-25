---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: O papel vale hoje. Vale no dia da licitação?
---

Para vender ao governo, a empresa entrega uma pilha de certidões, e cada edital pede a sua. O detalhe que elimina gente é a data: o certificado que vale nesta semana pode vencer quatro dias antes da sessão. O Almaço lê o PDF do edital, monta a lista de documentos exigidos e compara cada um com o dia da disputa, não com hoje.

A leitura é feita por regras de texto, sem IA. Para testá-la, os agentes usaram 11 editais públicos de verdade. Cinco serviram para ajustar as regras e seis ficaram guardados até o fim.

![Página do Almaço com barras de validade e uma linha vermelha no dia da sessão](assets/telas/almaco.webp "A linha vermelha é o dia da sessão. O certificado do FGTS termina antes dela.")

## O rodapé que engolia certidões

Um dos editais tinha um rodapé de cinco linhas em letras maiúsculas. O leitor achou que era o título de um novo capítulo e encerrou a lista ali. Sumiram o FGTS, a certidão trabalhista e a municipal, sem nenhum aviso.

Dos três erros que escondiam documentos, dois só apareceram nos editais guardados. Se todos tivessem entrado no ajuste, a conta pareceria melhor do que era. Depois disso, um agente que não escreveu o código ainda achou 14 falhas, com 83 testes passando.

## O que continua em aberto

O Almaço só diz que a documentação está completa depois que uma pessoa confere tudo. Ele não lê PDF digitalizado, nenhum advogado revisou as regras e nenhuma empresa o usou em uma disputa.

## Tudo sobre o Almaço

O material completo está aqui embaixo. Abra só o que interessar.

## > O problema e quem já tentou resolver

**Qual problema resolve.** Conferir, a cada edital, se a empresa tem todos os documentos pedidos e se eles valem no dia da disputa. Os prazos mudam entre editais. Na pesquisa, a certidão sem validade escrita valia 90 dias em um edital e 6 meses em outro.

**Quem enfrenta.** O público escolhido é a pequena empresa que já disputa licitação e controla certidões em pasta e planilha. Essa descrição é uma hipótese do projeto: nenhuma entrevista foi feita.

**Como costuma ser resolvido hoje.** O plano supõe conferência manual, com pasta e planilha. Também há produtos no mercado. A pesquisa olhou Effecti, LicitaCerto IA e Licitus, a partir das páginas públicas de cada um.

**Limitações que motivaram a solução.** Nas páginas consultadas, a pesquisa não encontrou o cruzamento da validade com a data de cada sessão (Effecti), nem o que acontece com o trecho que a leitura não entendeu (LicitaCerto IA). Isso descreve o que as páginas mostravam, não tudo o que os produtos fazem.

**Origem da ideia.** É a ideia 28 do "Mapa de startups" de Lurzzo, que reúne 50 ideias. O mapa já avisava do risco: "um erro tira o cliente da disputa". O projeto transformou esse risco no próprio produto.

## > Um exemplo de uso, passo a passo

A Clima Bom Refrigeração, empresa fictícia, quer disputar um pregão de manutenção de ar-condicionado com sessão em 19 dias. O certificado do FGTS ainda vale hoje, mas vence 4 dias antes da sessão. A certidão de falência também cai, porque o edital aceita no máximo 60 dias de emissão. E falta o registro no conselho profissional. O Almaço abre com "3 exigências eliminam sua empresa hoje". Ao clicar em "Resolver a primeira", a pessoa vê o item 9.3, alínea "e", com o texto do edital e um botão que leva à página da Caixa.

## > Tudo o que ele faz

**Público-alvo.** Pequena empresa que participa de pregões de compra e de serviço comum, e quem cuida dos documentos dentro dela.

**Casos de uso**

- Decidir se dá tempo de participar de uma licitação.
- Descobrir qual certidão renovar primeiro.
- Reler a lista quando chega o Termo de Referência ou outro anexo.
- Montar o pacote de envio na ordem do edital.
- Dividir a conferência com a equipe, com papéis diferentes.

**Jornada principal**

1. A pessoa cria a conta e a empresa.
2. Guarda os documentos. O sistema sugere tipo, emissão, validade e CNPJ, e ela confirma.
3. Envia um ou mais PDFs do edital, ou cola o texto.
4. Confere data da sessão, valor e regra de validade.
5. Vê o veredito e a régua, e abre a primeira exigência que elimina.
6. Renova ou guarda o que falta, confirma as exigências e lê os trechos que sobraram.
7. Baixa o pacote.

**Funcionalidades centrais**

- Leitura do edital por regras, com trecho, item e página.
- Avaliação de cada exigência contra o dia da sessão.
- Veredito, que só fica "completa" depois da conferência humana.
- Régua: cada documento é uma barra, e a linha vermelha é a sessão.
- Pacote ZIP numerado, com índice do que ficou de fora.

**Funcionalidades secundárias**

- Biblioteca de documentos, do que vence primeiro ao que não vence.
- Link para a página oficial do emissor, nas certidões nacionais.
- Índices contábeis e patrimônio mínimo comparados com os balanços informados.
- Regras para MEI, ME, EPP, limitada, cooperativa e outras naturezas.
- Equipe com dono, analista e leitor, convite por link e histórico.
- Tema claro e escuro, uso no celular e pelo teclado.
- Página inicial em que a régua e a leitura funcionam sem conta.

**Diferenciais observáveis**

- A data que vale é a da sessão.
- O que a leitura não reconhece aparece para a pessoa resolver.
- Trocar o arquivo, a data ou a regra derruba a conferência anterior.
- A tela diz que a leitura é por regras, e não por IA.

## > Mais telas

![Almaço, no computador: os documentos guardados, do que vence primeiro ao que não vence](assets/telas/almaco-documentos-computador.webp "Os documentos guardados, do que vence primeiro ao que não vence.")

![Almaço, no computador: uma exigência aberta, com o trecho do edital e o botão que leva ao emissor](assets/telas/almaco-exigencia-computador.webp "Uma exigência aberta, com o trecho do edital e o botão que leva ao emissor.")

![Almaço, no computador: o visitante cola um trecho de edital e a lista de exigências aparece ao lado](assets/telas/almaco-landing-leitor-computador.webp "O visitante cola um trecho de edital e a lista de exigências aparece ao lado.")

![Almaço, no computador: o veredito, os dados do edital e a régua de cada documento](assets/telas/almaco-licitacao-computador.webp "O veredito, os dados do edital e a régua de cada documento.")

![Almaço, no computador: as próximas sessões e a situação de cada uma](assets/telas/almaco-licitacoes-computador.webp "As próximas sessões e a situação de cada uma.")

![Almaço, no celular: a página de entrada no celular](assets/telas/almaco-landing-celular.webp "A página de entrada no celular.")

![Almaço, no celular: o veredito, os dados do edital e a régua de cada documento](assets/telas/almaco-licitacao-celular.webp "No celular: o veredito, os dados do edital e a régua de cada documento.")

## > Como funciona por dentro

| Tema | O que é usado |
| --- | --- |
| Linguagens | TypeScript 7, CSS e SQL |
| Frameworks | React 19 na interface, Hono 5 no servidor, Vite 8 na construção; Node 22.13 ou mais novo |
| Bibliotecas relevantes | pdfjs-dist (texto do PDF), fflate (ZIP), wouter (rotas), lucide-react (ícones), Vitest, Playwright, oxlint e `@google/design.md` |
| Banco de dados | Postgres. Por padrão, embutido com PGlite; com `DATABASE_URL`, um servidor externo |
| APIs e integrações | API HTTP própria. Nenhum serviço externo é chamado; os sites dos emissores são apenas links |
| Infraestrutura | Um processo Node que serve a API e a interface. Não há ambiente de produção |
| Autenticação | E-mail e senha, com PBKDF2 de 600 mil iterações. Sessão de 30 dias em cookie `HttpOnly`. Dez senhas erradas em 15 minutos travam aquela origem |
| Armazenamento | Os arquivos ficam no próprio banco, até 25 MB cada |
| Inteligência artificial | Nenhuma no produto. Agentes de IA o construíram |

**Como a arquitetura funciona.** As regras que mudam o resultado ficam em `src/dominio`, em funções que não conhecem servidor, banco nem tela. Por isso o mesmo código roda no servidor, nos testes, na página inicial e na demonstração. O servidor cuida de contas, permissões e gravação. O isolamento entre empresas é feito pelo próprio Postgres, com políticas por linha (RLS): uma consulta que esqueça o filtro ainda recebe só os dados da empresa ativa. A situação de cada documento é calculada na hora da leitura e nunca é gravada, porque papel vence sem que ninguém mexa no sistema.

**Em linguagem acessível.** Imagine uma pessoa com o edital, uma régua e a pasta da empresa. Primeiro ela acha o capítulo que lista os documentos e marca cada pedido. O Almaço faz isso procurando padrões de texto, como "FGTS" ou "débitos trabalhistas", e guarda a página. Depois ela pega cada papel da pasta e vê se ele chega até o dia da sessão. Se o papel não diz a validade, ela procura a regra no edital. Se o edital também não diz, ela não inventa: separa para perguntar. O que não entendeu vai para uma pilha à parte. Só quando a pilha acaba e tudo foi conferido ela diz que está completo.

**Distribuição e deployment.** Não houve deploy, por decisão de Lurzzo. O sistema é instalado com `npm ci`, `npm run build` e `npm start`. Existe uma demonstração privada em que o servidor e o Postgres rodam dentro do navegador.

## > Bastidores: bugs, desvios e decisões

**Como começou.** Lurzzo propôs um experimento: usar um grupo de agentes de IA para construir vários projetos do seu mapa de startups, da pesquisa ao merge. O Almaço entrou na sexta leva, com um pedido que marcou o projeto: "seja criterioso com eles imagine SAAS reais... e faça o design.md verdadeiro". O primeiro commit não tem código do produto. Tem a pesquisa e o plano.

**Principais desafios**

- *Ler um texto que não tem padrão.* Cada órgão numera e formata de um jeito. O edital do INSS perdia as letras "fi" quando o texto era extraído do PDF, e "econômico-financeira" virava "econômico-nanceira".
- *Não esconder o próprio erro.* Uma exigência perdida em silêncio é pior do que uma lista longa. O plano proíbe "engolir um item da seção de habilitação".
- *Medir sem se enganar.* Dos 11 editais reais, 5 serviram para ajustar as regras e 6 ficaram guardados até o fim dos ajustes. Dois dos três erros que escondiam documentos só apareceram nos guardados.

**Bugs interessantes**

- *O rodapé que apagava certidões.* Um rodapé de cinco linhas em maiúsculas era lido como título e encerrava a seção. FGTS, certidão trabalhista e certidão municipal sumiam.
- *A quebra de linha que mudava de capítulo.* "O prazo do item", quebra de linha, "7.2 deste edital" era lido como o começo do item 7.2, e o resto da habilitação desaparecia.
- *Descartar tudo dava "completa".* Se a pessoa descartasse todas as exigências, o sistema dizia que tudo tinha sido conferido.
- *A linha vermelha fora do lugar.* Na primeira versão da página inicial, no celular, a linha da sessão e as barras usavam larguras diferentes. O desenho mostrava como vencido um documento que o texto dizia valer. Um agente que não tinha feito a página percebeu ao comparar as posições. O teste de navegador agora confere isso.
- *O teste que dependia da ordem.* A primeira execução das checagens no GitHub falhou porque o teste de teclado rodava depois de outro que já tinha resolvido a licitação do exemplo.

**Soluções descartadas**

- *Leitura por IA.* Ficou fora por exigir chave. O código tem uma interface para trocar o leitor no futuro.
- *Filtro por empresa em cada consulta.* Foi trocado por isolamento no banco, porque "um esquecimento vaza dado".
- *Arquivos em disco.* Foram para o banco, para o isolamento e a cópia de segurança ficarem em um lugar só.
- *Leitura de PDF digitalizado.* Ficou fora por peso e taxa de erro. A tela aceita texto colado.

**Decisões que alteraram o rumo**

- Antes de o código existir, um agente recebeu a tarefa de quebrar o plano. Ele apontou 5 problemas críticos e 6 altos. Vieram daí a confirmação obrigatória da data da sessão, a comparação do CNPJ do documento e a lista de pendências que segura o veredito.
- Os 11 editais reais mudaram a leitura, com 10 tipos de erro corrigidos e transformados em teste.
- Lurzzo achou os designs do experimento fracos, e um padrão único passou a valer para todos os apps. No Almaço ele trouxe tema escuro, nova escala de letra e contraste calculado.

**Solução particularmente criativa.** A demonstração não imita o servidor. O servidor de verdade e um Postgres completo rodam dentro do navegador, e os pedidos que iriam para a rede são entregues a eles ali mesmo. No desenho, a margem vermelha do papel almaço virou informação: ela é o dia da sessão, do logotipo à página inicial.

**Maiores aprendizados**

- Testar só com exemplos próprios dá confiança falsa. Os testes com editais fictícios passavam, e os reais ainda escondiam certidões.
- Separar uma parte dos dados reais até o fim mostrou erros que o ajuste não mostraria.
- Quem não escreveu o código achou o que o autor não viu: 14 falhas, depois de 83 testes passarem.

**Como os agentes de IA participaram.** Lurzzo definiu o experimento, as regras, as levas, o pedido de redesign e o da página inicial, e autorizou os agentes a aprovar planos e fazer merge. Pesquisa, plano, código, testes, revisão, design e merge foram feitos por agentes. Lurzzo não leu o plano deste app antes da construção, e o próprio plano registra isso.

**Colaboração entre agentes.** Sim, com funções separadas:

- um agente principal pesquisou, planejou, construiu e corrigiu;
- um agente tentou quebrar o plano;
- um agente revisou o código sem tê-lo escrito, com sondas próprias;
- um agente criticou as telas do sistema, e outro, a página inicial;
- um agente coordenador distribuiu as levas e o padrão de design entre os apps.

Segundo o registro da conversa de trabalho, as primeiras tentativas de revisão pararam no limite de uso do plano e foram refeitas.

**O que poderia ter sido diferente**

- Ler editais reais antes de escrever as regras. A pesquisa inicial usou resumos de quatro editais, e o teste com os 11 veio depois das telas.
- Conversar com quem disputa licitação. A aposta mais frágil, que a pessoa aceite gastar tempo conferindo, só se responde assim.
- Definir o padrão visual antes das telas, que foram refeitas.
- Manter os testes de navegador independentes entre si. Eles dividem o mesmo banco.

## > Os números da construção

| Métrica | Valor |
| --- | --- |
| Commits na `main` | 4, nenhum deles de merge |
| Commits dentro dos PRs | 12 no PR 1 e 1 no PR 2, reunidos por squash |
| Código do app | 40 arquivos, 4.176 linhas, 3.925 sem as vazias |
| Código de teste | 6 arquivos, 1.028 linhas, 983 sem as vazias |
| Testes de regra, servidor e design | 99 de 99 passaram em 3,9 s |
| Testes de servidor em Postgres 16 externo | 15 de 15 passaram |
| Testes no navegador | 5 de 5 passaram em 20,7 s |
| Checagens no GitHub | 5 execuções, 4 com sucesso e 1 com falha corrigida |
| Intervalo entre o primeiro e o último commit | 2 h 21 min, de 01:44 a 04:05 UTC de 25/12/2026 |
| Leitura do edital fictício municipal | mediana de 2,6 ms em 200 leituras, com 43 linhas e 19 exigências |
| Interface enviada ao navegador | 111 kB de JavaScript e 6,8 kB de CSS, compactados |
| Tipos de documento e exigência reconhecidos | 53 |
| Editais reais lidos | 11, de 34 a 99 páginas |
| Falhas achadas na revisão | 14, todas corrigidas |
| Custo operacional | não documentado, porque não há produção |

Notas sobre a contagem:

- Comentários contam como linha. Ficaram fora dependências, lockfile, o `tokens.css` gerado, a pasta `src/exemplo`, textos de edital, imagens, HTML, arquivos de configuração e Markdown.
- Os 99 testes se dividem em 36 de avaliação, 31 de leitura do edital, 15 de servidor, 12 de design e 5 de leitura de documento.
- O intervalo entre commits é tempo de calendário, não horas trabalhadas. A pesquisa anterior ao primeiro commit não aparece nele.

**Consumo de tokens**

| Medida | Tokens |
| --- | ---: |
| Saída, ou seja, texto e código gerados | 476.784 |
| Entrada sem cache | 412.154 |
| Escrita em cache | 2.065.728 |
| Leitura de cache | 39.443.075 |
| Total | 42.397.741 |

Os números vêm do registro de uso da sessão, lido em 25/12/2026, antes deste material. Cerca de 93% do total é leitura de cache, o mesmo contexto relido a cada passo. Para falar do que foi escrito, o número certo é a saída. O registro também traz um valor de US$ 36,48. Ele não é uma fatura: o trabalho rodou dentro de um plano de assinatura. Não foi confirmado se o registro inclui todos os subagentes.

## > O que está pronto e o que falta

**Implementado e verificado** (por teste executado ou conferência registrada)

- Leitura por regras, com dois editais fictícios nos testes e 11 reais conferidos com os limites descritos em leitura.
- Avaliação de validade, CNPJ, resultado da certidão, balanço e natureza jurídica.
- Veredito que depende de conferência, e queda da conferência quando algo muda.
- Contas, papéis, convites e isolamento entre empresas, no banco embutido e em um Postgres 16 externo.
- Biblioteca, sugestão de campos, exclusão e pacote ZIP.
- Uso pelo teclado no caminho principal, contraste nos dois temas e página inicial sem rolagem lateral em 390 px.
- Demonstração no navegador, percorrida da página inicial ao sistema e de volta em um Chromium local.

**Implementado, mas não verificado**

- Leitura de certidões reais. Os testes usam documentos fictícios.
- Edital federal real com Termo de Referência em arquivo separado.
- Comando de redefinir senha e uso atrás de proxy, sem teste automático.
- Download do pacote dentro do visualizador da demonstração privada.
- Regras jurídicas, que nenhum advogado revisou.

**Em desenvolvimento**

- Nada em andamento no código.

**Planejado**

- Nenhuma próxima versão está documentada. Leitura por IA, PDF digitalizado, e-mail e cobrança aparecem no plano como itens fora do escopo, sem data.

**O que falta para uso público**

1. Testar com empresas que disputam licitação e com os editais delas.
2. Revisão das regras por alguém do direito de licitações.
3. Hospedagem com HTTPS, cópia de segurança e monitoramento.
4. Envio de e-mail para convite, senha e alerta de vencimento.
5. Termos de uso, política de privacidade e regra de guarda dos documentos.
6. Verificação de e-mail no cadastro e uma revisão de segurança dedicada.

**Limitações atuais**

- Não lê PDF digitalizado, que é só imagem.
- Não emite certidão nem consulta órgão público.
- Não envia e-mail. O convite é um link copiado, e não há alerta de vencimento fora da tela.
- Não julga se um atestado basta.
- Deixa de 4 a 33 trechos por edital para uma pessoa ler, nos 11 editais testados. O tempo estimado é de dez a vinte minutos, sem medição com usuários.
