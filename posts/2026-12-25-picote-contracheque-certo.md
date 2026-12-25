---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: O salário da Ana no recibo do José
---

O sistema de folha gera um PDF só, com o contracheque de todo mundo. Alguém no escritório de contabilidade separa as páginas e manda uma a uma. O Picote divide o arquivo, descobre de quem é cada recibo e entrega a cada pessoa um link com apenas o dela.

O maior erro possível é mandar o salário de alguém para outra pessoa. Por isso, um recibo só fica pronto quando dois dados independentes, como CPF e nome, apontam para o mesmo funcionário. Com um só, alguém confere.

![Página de entrada do Picote com recibos em formulário contínuo, um deles bloqueado](assets/telas/picote.webp "A página de entrada do Picote. Os recibos com dono se soltam da folha. O bloqueado fica preso.")

## A regra certa no pedaço errado

Com 64 testes passando, um agente revisor desenhou um modelo de recibo em que o nome vinha acima do título. O programa cortava a página no título. Cada pedaço ficou com os valores de uma pessoa e o nome da seguinte, e o sistema aprovou o resultado, com as duas chaves batendo.

Ana e José são fictícios, e nada saiu do teste. Mas a lição ficou: uma regra certa sobre um dado errado dá um resultado errado com muita confiança. A revisão provou 13 falhas, todas corrigidas.

O detalhe técnico de que mais gosto é que, quando dois recibos dividem a página, o Picote fotografa o pedaço. Recortar um PDF só esconde o texto do vizinho, que continuaria dentro do arquivo.

## O que continua em aberto

Nenhuma folha real passou por aqui, e PDF escaneado é recusado. O envio automático pelo WhatsApp foi escrito a partir da documentação e nunca falou com a Meta. Hoje, o app abre a conversa e a pessoa envia.

## Tudo sobre o Picote

O material completo está aqui embaixo. Abra só o que interessar.

## > O problema e quem já tentou resolver

**Qual problema resolve?** Separar e entregar contracheques à mão é repetitivo, e o erro custa caro. Um recibo mostra salário, descontos, pensão, empréstimo e CPF. Mandado à pessoa errada, vira incidente de dados pessoais.

**Quem enfrenta?** O departamento pessoal de escritórios de contabilidade, que repete a tarefa para várias empresas clientes. Na outra ponta, o funcionário que quer ver o próprio recibo no celular.

**Como costuma ser resolvido?** À mão, separando páginas e mandando pelo WhatsApp, ou com produtos que já existem. A pesquisa encontrou Holeriz, Holerite Digital, Benway, Flash, OpeRH e o portal do sistema Domínio, além do italiano Gestione Paghe. O mercado está ocupado, e dividir e mandar não diferencia ninguém. A descrição do trabalho manual vem da ideia de origem e da pesquisa: nenhum escritório foi entrevistado.

**Quais limitações motivaram a solução?** Três falhas pouco tratadas nas páginas públicas dos concorrentes:

1. Recibos sem CPF. Nome sozinho não basta: há homônimos, e "José da Silva" cabe dentro de "Maria José da Silva".
2. Conteúdo escondido no PDF. Copiar uma página pode levar junto recursos ou texto de outra pessoa. Só o Benway fala disso.
3. Telefone errado. A pessoa certa, com o número antigo.

**Origem da ideia:** ideia 50 do "Mapa de startups" de Lurzzo, um levantamento de 50 ideias. A referência estrangeira é o Gestione Paghe, da Itália. A frequência do erro na vida real não está documentada.

## > Um exemplo de uso, passo a passo

Com dados inventados.

O escritório Contábil Aroeira importa a folha de novembro da Padaria Trigal: 5 páginas, 10 recibos. Oito ficam prontos na hora. O de Patrícia Gomes para em "Conferir", porque só o CPF bate e o recibo traz "Patrícia Gomes Bittencourt", um nome diferente do cadastro. Helena, do escritório, olha o recibo e confirma. O décimo é de Otávio Rangel, que não está no cadastro: fica bloqueado, e ela o segura. Helena aprova 9 recibos e envia. Adriana recebe o link, responde às duas perguntas, vê o recibo e confirma. No escritório, a tela passa a mostrar "1 de 9 abriram o recibo".

## > Tudo o que ele faz

**Público-alvo:** escritórios de contabilidade que cuidam da folha de outras empresas. O funcionário é usuário só do link.

**Casos de uso**

- Entregar os recibos do mês de uma empresa.
- Descobrir recibos de quem não está no cadastro ou de outra empresa ou mês, antes de enviar.
- Corrigir um número errado e mandar de novo.
- Recolher um recibo que saiu errado e saber se alguém chegou a abrir.
- Imprimir ou copiar um comprovante de quem recebeu, abriu e confirmou.

**Jornada principal**

1. O escritório cadastra a empresa e cola a lista de funcionários.
2. Importa o PDF da folha.
3. Resolve as páginas com dúvida: confirma, junta a uma continuação ou segura.
4. Revisa os avisos e aprova o lote.
5. Envia. Cada pessoa recebe um link.
6. O funcionário informa a data de nascimento e os 3 primeiros números do CPF, vê o recibo e confirma que recebeu.
7. O escritório acompanha quem abriu e quem precisa de atenção.

**Funcionalidades centrais**

- Divisão do PDF, inclusive com dois recibos por página.
- Regra das duas chaves: duas concordam, pronto; só CPF ou só nome, alguém confere; discordância, bloqueado sem botão para forçar.
- Aprovação que trava o arquivo (SHA-256) e o número de destino.
- Link com pergunta, trava em 5 erros e botão "Não sou essa pessoa".
- Registro encadeado de cada passo.

**Funcionalidades secundárias**

- Cadastro por lista colada, com motivo para cada linha recusada.
- Nova aprovação quando o cadastro muda, recolhimento, reenvio com outro link e descarte da folha.
- Comprovante para imprimir ou copiar como planilha.
- Tema claro e escuro, página de apresentação e demonstração que roda inteira no navegador.

**Diferenciais observáveis**

- Três furos em cada linha mostram quais dados bateram e quais não.
- Quando a página tem recibos de duas pessoas, cada uma recebe uma imagem do seu pedaço, sem o texto da outra no arquivo.
- O arquivo separado é aberto e conferido de novo antes de valer.
- A mensagem não leva valor nem documento.

A comparação com concorrentes usa só as páginas públicas deles. Não os testamos.

## > Mais telas

![Picote, no computador: só o nome bateu, então uma pessoa precisa conferir](assets/telas/picote-landing-duas-chaves-computador.webp "Só o nome bateu, então uma pessoa precisa conferir.")

![Picote, no computador: as páginas da folha, os dados que bateram e o recibo. As pessoas são fictícias](assets/telas/picote-conferir-computador.webp "As páginas da folha, os dados que bateram e o recibo. As pessoas são fictícias.")

![Picote, no computador: a aprovação de nove recibos](assets/telas/picote-aprovar-computador.webp "A aprovação de nove recibos.")

![Picote, no computador: a entrega, com os dois problemas em primeiro lugar](assets/telas/picote-entregar-computador.webp "A entrega, com os dois problemas em primeiro lugar.")

![Picote, no computador: o registro de cada passo](assets/telas/picote-registro-computador.webp "O registro de cada passo.")

![Picote, no celular: a página de entrada no celular](assets/telas/picote-landing-celular.webp "A página de entrada no celular.")

![Picote, no celular: as páginas da folha, os dados que bateram e o recibo. As pessoas são fictícias](assets/telas/picote-conferir-celular.webp "No celular: as páginas da folha, os dados que bateram e o recibo. As pessoas são fictícias.")

![Picote, no celular: o que o funcionário vê ao abrir o link](assets/telas/picote-funcionario-pergunta-celular.webp "O que o funcionário vê ao abrir o link.")

![Picote, no celular: o recibo aberto e confirmado](assets/telas/picote-funcionario-recibo-celular.webp "O recibo aberto e confirmado.")

## > Como funciona por dentro

| Item | O que usa |
| --- | --- |
| Linguagens | TypeScript, CSS e SQL |
| Frameworks | Hono 5 na API, React 19 nas telas, Vite 8 na construção |
| Bibliotecas relevantes | `pdfjs-dist` (ler e desenhar PDF), `pdf-lib` (montar PDF), `@napi-rs/canvas` (imagem no servidor), `@noble/hashes` (hashes e senha), `lucide-react` (ícones), Archivo (fonte) |
| Testes e qualidade | Vitest, Playwright, Biome, verificação de tipos do TypeScript |
| Banco de dados | SQLite: o embutido no Node (`node:sqlite`) no servidor e `sql.js` na demonstração |
| APIs e integrações | WhatsApp em três modos: manual (padrão), simulado e API oficial da Meta, esta nunca usada de verdade |
| Infraestrutura | Um processo Node 22.18 ou mais novo e um arquivo de banco. Integração contínua no GitHub Actions |
| Autenticação | E-mail e senha com scrypt, sessão em cookie, token guardado só como hash. O funcionário não tem conta: usa o link e responde à pergunta |
| Armazenamento | Recibos separados ficam no próprio SQLite. O PDF original não é guardado, só o SHA-256 dele |
| Inteligência artificial no produto | Nenhuma. A identificação é por regras. IA participou da construção |
| Distribuição | Sem deploy. O servidor roda localmente, e a demonstração é um arquivo HTML único de 4,06 MB |

**Como a arquitetura funciona.** As regras ficam em `src/dominio` e `src/pdf`, separadas das telas e da API. A API conversa com um contrato de banco, `Banco`, que tem duas implementações. Por isso a demonstração não é uma maquete: roda no navegador a mesma API, as mesmas regras e o mesmo esquema de banco do servidor.

**Em linguagem acessível.** Imagine uma folha de formulário contínuo, daquelas com furos dos lados.

1. **Ler.** O Picote lê cada palavra do PDF e a posição dela na página.
2. **Achar o picote.** Procura onde um recibo termina e outro começa.
3. **Perguntar de quem é.** Compara CPF, matrícula e nome com o cadastro. É como pedir dois documentos em vez de um.
4. **Cortar.** Se a página é de uma pessoa só, copia a página sem o que ela não mostra. Se é de duas, tira uma foto de cada pedaço, para o texto do vizinho não ir escondido.
5. **Conferir de novo.** Quando a página inteira é copiada com o texto, reabre o arquivo pronto e vê se ele ainda aponta para a mesma pessoa. Quando vira foto, a conferência usa a posição dos textos do original.
6. **Lacrar.** A aprovação grava a impressão digital do arquivo e o número de destino. Se o cadastro mudar, precisa aprovar de novo.
7. **Entregar e anotar.** Cada passo entra num registro em que uma linha carrega a impressão da anterior. Alterar uma linha antiga quebra a sequência.

## > Bastidores: bugs, desvios e decisões

### Como começou

Lurzzo propôs um experimento: usar agentes de IA para construir, com qualidade, vários projetos do seu mapa de ideias. Ele definiu as regras: escopo enxuto, boa pesquisa por projeto, integrações até onde fosse possível sem contas complicadas, liberdade criativa no design e autonomia para os agentes aprovarem specs e fazerem merge. O Picote entrou na terceira leva. Os agentes fizeram pesquisa, plano, código, revisão e merge.

O primeiro commit de conteúdo não tem tela nem divisão de PDF. Traz a pesquisa, o plano com 29 critérios, a direção visual e uma base de conta e banco adaptada do Véspera, outro app do experimento. O código de dividir a folha veio depois.

### O rumo mudou na pesquisa

A pesquisa mostrou que dividir PDF e mandar holerite já é um mercado ocupado. Em vez de competir em quantidade de funções, o projeto foi construído em torno de um erro: o recibo ir para a pessoa errada. Dali saíram estas decisões: duas chaves, link em vez de arquivo, não guardar o original e nunca repetir sozinho um envio de resultado desconhecido.

### O plano foi atacado antes do código

Um agente sem participação no plano recebeu a tarefa de quebrá-lo. Achou 2 problemas críticos e 6 altos. Um dos críticos: a opção de juntar páginas podia colar no recibo de alguém a página de uma pessoa fora do cadastro.

### Os bugs mais interessantes

Com 64 testes passando, a versão foi para outro agente revisor, que não escreveu o código. O veredito foi "não aprovar ainda", com **13 falhas provadas por experimento**. As melhores histórias:

- **O salário da Ana no recibo do José.** O corte usava o título "Recibo de pagamento" como começo. Num modelo em que o nome vem acima do título, cada pedaço levava os valores de uma pessoa e o nome da seguinte. O sistema marcou o resultado como identificado, com duas chaves batendo. A regra das duas chaves estava certa; o pedaço de papel é que estava errado.
- **A página que voltava dos mortos.** O escritório recolhia um recibo, tirava dele uma página errada e aprovava de novo. O arquivo antigo, com a página, era enviado outra vez.
- **A data que enganava o mês.** "São Paulo, 5 de março de 2026", no pé de um recibo de fevereiro, bastava para ele passar como folha de março. Pagar no começo do mês seguinte é o caso comum.
- **A mãe virou funcionária.** Numa lista com a coluna "Nome da mãe", o sistema cadastrava a pessoa com o nome da mãe.

As 13 foram corrigidas em um commit, com testes.

### O que foi descartado

- Mandar o PDF na conversa: um número errado exporia o salário.
- Guardar o token do link em claro: uma cópia do banco abriria todos os recibos.
- Uma tabela só para página e recibo: mexer na página mudaria o que já foi aprovado.
- OCR para PDF escaneado: leitura incerta é o contrário da regra das duas chaves.
- Mostrar o valor líquido em texto no celular: ele teria de ser lido do PDF, e um salário lido errado é pior que um toque para ampliar.

### Decisões que mudaram o visual

Lurzzo achou os primeiros designs do experimento "bem fracos" e aprovou um padrão único, com marca própria para cada app. No Picote, a ideia do formulário contínuo ficou e o resto foi refeito. Um agente que não desenhou as telas criticou as capturas e apontou **12 defeitos**. Onze foram corrigidos. O outro foi resolvido em parte: no celular, ainda é preciso tocar no recibo para ler os valores.

Depois, Lurzzo pediu uma página de apresentação para cada app. Outra crítica encontrou 3 defeitos. O melhor: o título dizia "Duas chaves, ou o recibo não sai", e a própria regra do produto, rodando logo ao lado, desmentia. Com uma chave só, alguém confere. O título virou "Duas chaves, ou alguém confere".

### Soluções criativas

- **A demonstração é o produto.** Servidor, banco e PDF rodam dentro da aba, num arquivo só.
- **A landing usa a regra real.** Os três furos da página chamam `decidir`, a mesma função que decide no produto.
- **A página é uma folha.** Os recibos com dono se destacam. O bloqueado continua preso ao papel, que vira o resto da página.

### Dois tropeços pequenos e reais

- A publicação da demonstração falhava por causa de **um único caractere**, o U+FFFD, que vem dentro da biblioteca de PDF. O arquivo era tratado como corrompido. A saída foi trocá-lo por um código equivalente na construção.
- Num teste em ambiente isolado, o login da demonstração não funcionava, porque o navegador bloqueava o envio de formulários. Isso foi ajustado.

### Como os agentes de IA participaram

Um agente principal conduziu o trabalho. Quatro leituras independentes foram feitas por agentes que não eram autores do que avaliavam:

| Leitura | Resultado |
| --- | --- |
| Quebra do plano | 2 problemas críticos e 6 altos |
| Revisão do código | 13 falhas provadas |
| Crítica das telas | 12 defeitos |
| Crítica da landing | 3 defeitos |

Um agente coordenador distribuiu o trabalho entre os apps do experimento e repassou os pedidos de Lurzzo. Os 13 commits comuns têm o Claude como autor.

### Aprendizados

1. **Teste verde mede o que o autor imaginou.** Os 64 testes passavam enquanto o sistema trocava salários num modelo de recibo que ninguém tinha desenhado.
2. **Regra certa sobre dado errado dá resultado errado com confiança.** Conferir a identidade não basta se o corte estiver no lugar errado.
3. **Quem critica precisa ser outro.** As quatro leituras independentes acharam defeitos que o autor não tinha visto.
4. **Mostrar o próprio limite ajuda.** Ligar a landing à regra real expôs uma frase de venda falsa.

### O que poderia ter sido diferente

- Conseguir PDFs reais e anonimizados antes de escrever o corte. Os modelos de teste são do próprio projeto, e o caso da Ana mostra o risco.
- Conversar com um escritório. A validação de mercado ficou fora do experimento por decisão.
- Definir o padrão visual antes da primeira versão. As telas foram feitas duas vezes.
- Medir a velocidade cedo. Só este material mediu, e achou uma diferença grande entre os modelos de folha.

## > Os números da construção

| Métrica | Valor |
| --- | --- |
| Commits | 16, dos quais 3 merges |
| Pull requests | 3, todos mesclados |
| Código do app | 55 arquivos, 8.205 linhas (7.841 sem as em branco) |
| Desse total, CSS | 2 arquivos, 2.195 linhas |
| Testes | 11 arquivos, 1.372 linhas (1.265 sem as em branco) |
| Dados de exemplo, fora da conta | 4 arquivos, 387 linhas |
| Testes de unidade, PDF e API | 78 de 78 passaram, em 6,9 s |
| Testes de navegador | 14 de 14 passaram, em 22,6 s |
| Lint e tipos | sem erros |
| Integração contínua | 7 execuções, 7 com sucesso, cerca de 2 minutos cada |
| Falhas provadas na revisão | 13, todas corrigidas |
| Intervalo de calendário | de 25/12/2026 01:31 a 04:04 UTC, cerca de 2h33 |

As linhas incluem comentários. Ficam fora dependências, `package-lock.json`, configuração, arquivos gerados, imagens e Markdown.

O intervalo é entre commits, não horas trabalhadas: inclui pausas, e a pesquisa começou antes do primeiro commit. O tempo efetivo não está documentado.

**Desempenho.** Medição única para este material: script descartável chamando `separar`, 100 recibos fictícios, 3 repetições, Node 22.24, máquina de 4 núcleos em nuvem.

| Modelo de folha | Tempo para dividir | Tamanho médio por recibo | Identificados |
| --- | --- | --- | --- |
| Página inteira por pessoa, com duas vias | 1,4 a 1,5 s | 3 KB | 100 de 100 |
| Duas pessoas por página | 23,3 a 23,9 s | 101 KB | 100 de 100 |

O corte em imagem custa perto de 16 vezes mais tempo e 30 vezes mais espaço. É o preço de não levar o texto do vizinho. O script não está no repositório, e os números não valem como referência para folhas reais.

**Tokens.** Lidos no registro de uso da sessão, por volta de 04:54 UTC, cobrindo construção, redesign e landing. Não incluem este material.

| Entrada sem cache | Saída | Escrita em cache | Leitura de cache | Total | Custo registrado |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 150.223 | 419.237 | 1.929.239 | 27.389.341 | 29.888.040 | US$ 32,00 |

- Quase 92% do total é leitura de cache, o mesmo contexto relido a cada passo. Para falar do que foi gerado, use a saída: cerca de 419 mil tokens.
- O valor em dólar é o que a sessão registra. **Não é fatura nem dinheiro gasto**: o trabalho rodou num plano de assinatura.
- Não está confirmado se o registro inclui todos os subagentes ou acumula depois de pausas. Não é auditoria.
- A maior parte do experimento rodou no Claude Opus 5.6. O registro não separa por modelo.

**Custos operacionais:** não documentados. Não há servidor no ar, e a API da Meta, que cobra por mensagem, nunca foi usada.

## > O que está pronto e o que falta

**Implementado e verificado** (teste executado ou conferência registrada, sempre com dados fictícios)

- Cadastro de empresas e funcionários por lista.
- Divisão do PDF, regra das duas chaves, corte sem texto do vizinho e releitura.
- Conferência, aprovação, nova aprovação, recolhimento e descarte.
- Envio simulado, link com pergunta, trava em 5 erros e "Não sou essa pessoa".
- Registro encadeado e comprovante.
- Telas em computador e celular, temas claro e escuro, contraste calculado e fluxo de aprovação só pelo teclado.
- Landing, login e demonstração no navegador.

**Implementado, mas não verificado**

- API oficial do WhatsApp: testada só contra uma resposta falsa, nunca com a Meta.
- Modo manual em uso real: a abertura da conversa se apoia em documentação de terceiros e não foi testada com um WhatsApp de verdade.
- Folhas dos sistemas usados no mercado, como Domínio, Alterdata, Questor e Senior: nenhum PDF real foi testado.
- Textos jurídicos, sobre recibo, ciência e incidente de dados: não revisados por advogado.

**Em desenvolvimento**

- Nada.

**Planejado**

- Não há roteiro documentado. O README lista faltas, não promessas.

**O que falta para uso público**

1. Testar com PDFs reais, anonimizados, de cada sistema de folha.
2. Cifrar o banco ou o disco e ter cópia de segurança.
3. Recuperação de senha e mais de um usuário por escritório.
4. Conta verificada, número e modelo de mensagem aprovados na Meta, ou assumir o envio manual.
5. Revisão jurídica dos textos e dos papéis na LGPD.
6. Escolher hospedagem, configurar o endereço público e monitorar.
7. Uma revisão de segurança dedicada. Nenhuma está documentada.

**Limitações atuais**

- Só passou por folhas fictícias, desenhadas pelo próprio projeto.
- PDF escaneado, com senha ou com recibos lado a lado é recusado ou bloqueado.
- O envio automático pela API oficial do WhatsApp foi escrito pela documentação e nunca falou com a Meta. O padrão é abrir a conversa com o texto pronto, e a pessoa aperta enviar.
- O banco não é cifrado, não há cópia de segurança, recuperação de senha nem mais de um usuário por escritório.
- Abrir ou confirmar não substitui a assinatura do recibo nem o comprovante de depósito (CLT, art. 464).
- Trocar o número no cadastro não cancela o link já enviado ao número antigo.
- O registro encadeado percebe uma linha alterada, mas não percebe se alguém apagar as últimas linhas direto no banco.
