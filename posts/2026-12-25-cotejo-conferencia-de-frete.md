---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: O programa achou que Porto Seguro era uma taxa
---

A transportadora cobrou o frete combinado? Para responder, alguém precisa achar a rota e a faixa de peso na tabela, comparar o peso real com o cubado, somar taxas e embutir o ICMS. O Cotejo refaz essa conta para cada documento de transporte e põe o cobrado ao lado do combinado, parcela por parcela. Depois escreve a contestação.

Tudo roda no navegador, porque tabela de frete é informação sigilosa.

![Página de entrada do Cotejo dividida entre o valor cobrado, em rosa, e o combinado, em amarelo](assets/telas/cotejo.webp "A página de entrada do Cotejo. Em rosa, o cobrado. Em amarelo, o combinado. No meio, a diferença.")

## Planilha feita por gente

O documento fiscal tem formato padronizado. A planilha de preços, não. E foi ali que o programa mais tropeçou. O leitor confundiu Porto Seguro, a cidade baiana, com a taxa de seguro e a tirou da grade. Um frete certo de R$ 150,00 passou a aparecer com R$ 50,00 cobrados a mais.

Também houve o caso dos 20%, que o Excel guarda como 0,2 e o programa leu como vinte centavos. A revisão encontrou 11 falhas, oito delas nesse leitor, e todas foram corrigidas antes de o código entrar.

O cuidado virou parte do produto. Quando os documentos não provam o erro, o Cotejo pergunta em vez de acusar, e o valor em dúvida fica fora da carta.

## O que continua em aberto

Nenhum documento real foi testado, só exemplos fictícios. O programa não confere tabela por quilômetro ou por veículo e não envia o e-mail. O tamanho do problema também segue sem confirmação de quem trabalha com isso.

## Tudo sobre o Cotejo

O material completo está aqui embaixo. Abra só o que interessar.

## > O problema e quem já tentou resolver

**Qual problema resolve.** Pagar frete acima do combinado sem perceber, porque comparar cada CT-e com a tabela é trabalhoso.

**Quem enfrenta.** O recorte escolhido é o analista de transporte ou do financeiro de uma indústria média, que trabalha com várias transportadoras. É uma hipótese de produto vinda da pesquisa em fontes públicas. Ninguém do setor foi entrevistado.

**Como costuma ser resolvido.** A pesquisa encontrou sistemas completos de gestão e auditoria de frete, ferramentas que juntam CT-e e exportam para Excel, e a planilha própria, que confere por amostra.

**Limitações que motivaram a solução.**

- O sistema completo exige implantação.
- A planilha própria quebra a cada tabela nova.
- O nome de cada parcela no CT-e é texto livre de até 15 caracteres. "FRETE VALOR", "AD VALOREM" e "FRT VLR" podem ser a mesma coisa.
- O ICMS "por dentro" faz o mesmo preço aparecer de dois jeitos.

**Origem da ideia.** É a ideia 27 do "Mapa de startups" de Lurzzo, uma lista de 50 ideias. A referência americana registrada na pesquisa é a Lighthouz AI, que confere faturas para intermediários de frete. A adaptação ao Brasil mudou o problema: lá a dificuldade é ler a fatura em PDF; aqui o CT-e já é XML padronizado, e o difícil passa a ser ler a tabela.

## > Um exemplo de uso, passo a passo

Com dados inventados.

O CT-e 48225 cobra R$ 595,80 por um frete de Joinville a Campinas. A carga pesa 180 kg e ocupa 0,7 m³, o que dá 210 kg cubados, e vale o maior. A transportadora calculou com 460 kg. Pela tabela, o frete peso seria R$ 249,09, e não R$ 524,66. O peso errado também aumentou o pedágio, de R$ 17,39 para R$ 28,98. Frete valor e GRIS estão certos. O Cotejo aponta R$ 287,16 a mais e escreve o pedido de crédito com essas duas parcelas.

## > Tudo o que ele faz

**Público-alvo.** Empresas que contratam frete rodoviário de carga fracionada de várias transportadoras.

**Casos de uso.**

- Conferir os CT-e do mês antes de pagar a fatura.
- Descobrir por que um frete veio mais caro.
- Montar a contestação de uma transportadora com vários CT-e.
- Acompanhar o que foi devolvido e o que foi recusado.
- Simular quanto custaria um frete em uma tabela.

**Jornada principal.**

1. A pessoa abre a página e solta os XML ou um ZIP.
2. Confirma qual das empresas é a sua.
3. Traz a planilha da transportadora e confere o que o programa entendeu.
4. Vê a lista, da maior diferença para a menor, e abre o cotejo de um CT-e.
5. Responde às perguntas, contesta ou aceita.
6. Gera a contestação, copia o e-mail, baixa a planilha ou imprime a carta.
7. Anota a resposta da transportadora.

**Funcionalidades centrais.**

- Leitura de CT-e 4.00 rodoviário, NF-e e eventos, soltos ou em ZIP.
- Leitura da planilha em XLSX, CSV ou células coladas, com revisão antes de salvar.
- Cálculo por faixa de peso, excedente, cubagem, taxas, mínimos e ICMS por dentro.
- Cotejo parcela por parcela, com a conta por extenso.
- Perguntas sobre o que o documento não prova.
- Contestação em texto, planilha e carta.

**Funcionalidades secundárias.** Mês de exemplo fictício, simulador de preço, tolerância ajustável, contagem dos 45 dias para o desacordo, registro de crédito ou recusa, cópia de segurança, tema claro e escuro.

**Diferenciais observáveis.**

- As duas vias coloridas: rosa é o cobrado, amarelo é o combinado, e a diferença fica no meio.
- A conta de cada valor aparece em palavras.
- Valor em dúvida não entra na contestação.
- O navegador recusa qualquer requisição que o app tente fazer. Um teste confere isso.

## > Mais telas

![Cotejo, no computador: em rosa, o cobrado. Em amarelo, o combinado. No meio, a diferença](assets/telas/cotejo-conferencia-computador.webp "Em rosa, o cobrado. Em amarelo, o combinado. No meio, a diferença.")

![Cotejo, no computador: quando o papel não prova, o programa pergunta](assets/telas/cotejo-pergunta-computador.webp "Quando o papel não prova, o programa pergunta.")

![Cotejo, no computador: o que o programa entendeu da planilha, com uma linha a corrigir](assets/telas/cotejo-leitura-planilha-computador.webp "O que o programa entendeu da planilha, com uma linha a corrigir.")

![Cotejo, no computador: uma contestação pronta, com três cobranças](assets/telas/cotejo-contestacao-computador.webp "Uma contestação pronta, com três cobranças.")

![Cotejo, no computador: a dúvida sobre uma entrega repetida, na página de entrada](assets/telas/cotejo-landing-duvida-computador.webp "A dúvida sobre uma entrega repetida, na página de entrada.")

![Cotejo, no computador: o fim da página, onde o visitante escreve a própria fatura](assets/telas/cotejo-landing-fecho-computador.webp "O fim da página, onde o visitante escreve a própria fatura.")

![Cotejo, no celular: a página de entrada no celular](assets/telas/cotejo-landing-celular.webp "A página de entrada no celular.")

![Cotejo, no celular: em rosa, o cobrado. Em amarelo, o combinado. No meio, a diferença](assets/telas/cotejo-conferencia-celular.webp "No celular: em rosa, o cobrado. Em amarelo, o combinado. No meio, a diferença.")

![Cotejo, no celular: um conhecimento de transporte aberto no celular, com a conta por extenso](assets/telas/cotejo-cotejo-celular.webp "Um conhecimento de transporte aberto no celular, com a conta por extenso.")

## > Como funciona por dentro

| Item | O que o projeto usa |
| --- | --- |
| Linguagens | TypeScript 7.1 em modo estrito, CSS e HTML |
| Framework | React 19.3, com Vite 8.4 na montagem |
| Bibliotecas relevantes | `fast-xml-parser` (XML), `fflate` (ZIP), `read-excel-file` e `write-excel-file` (XLSX), `idb` (IndexedDB), Lucide (ícones), Golos Text e Familjen Grotesk (fontes no próprio pacote) |
| Testes e qualidade | Vitest, Playwright e Biome |
| Banco de dados | IndexedDB, dentro do navegador |
| APIs e integrações | Nenhuma. A entrada e a saída são arquivos |
| Infraestrutura | Nenhum servidor. O resultado da montagem são arquivos estáticos |
| Autenticação | Não há login |
| Armazenamento | No navegador da pessoa, com cópia de segurança em JSON |
| Inteligência artificial no produto | Nenhuma. A leitura e o cálculo seguem regras |
| Distribuição | Sem deploy. Existe uma demonstração privada em um único arquivo HTML |

**Funcionamento da arquitetura.** Toda regra que muda resultado fica em `src/motor`, sem depender do navegador, e é testada diretamente. `src/dados` grava no IndexedDB. `src/ui` são as telas do app, em `/app/`. `src/pagina` é a landing page, em `/`, montada em HTML no build, sem carregar o app.

Três decisões sustentam o conjunto:

- Dinheiro em centavos inteiros, peso em gramas e percentual em partes por milhão, para soma e comparação exatas.
- O resultado é sempre recalculado, nunca gravado. Só a contestação guarda uma cópia congelada, para que mudar a tabela não mude o que já foi enviado.
- A página publicada leva a política `connect-src 'none'`, que manda o navegador bloquear requisições de rede do app.

**Em linguagem acessível.** Pense em uma pessoa conferindo papéis em uma mesa. Primeiro ela abre os envelopes e separa os documentos (leitura). Depois passa a limpo a tabela da transportadora e pergunta sobre o que não entendeu (planilha). Para cada frete, acha a linha certa da tabela, refaz a conta e anota ao lado do valor cobrado (motor). Se falta uma informação, deixa um bilhete com a pergunta. No fim, escreve a carta e guarda uma cópia do que mandou. Tudo isso acontece no computador de quem usa, e nada vai pela internet.

## > Bastidores: bugs, desvios e decisões

**Como começou.** Lurzzo propôs um experimento: agentes de IA construindo, do discovery ao merge, projetos tirados do seu mapa de 50 ideias. Ele definiu as regras: escopo enxuto, boa pesquisa por projeto, integrações só até onde não exigissem credenciais complicadas, design caprichado, e liberdade para os agentes aprovarem a especificação e fazerem o merge. O Cotejo entrou na quarta leva. O primeiro commit de conteúdo já traz a pesquisa e o plano, antes de qualquer código.

**Principais desafios.**

- Ler planilha feita por gente. O leitor de planilha foi a parte com mais erros confirmados na revisão.
- Não acusar injustamente. O plano abre com uma lista do que nunca pode acontecer, e a primeira linha é acusar cobrança a mais quando a tabela não prova.
- ICMS por dentro. O mesmo preço pode vir com o imposto destacado ou embutido, e os dois precisam dar o mesmo combinado.

**Bugs interessantes.** Todos vieram da revisão independente e foram corrigidos, com testes.

- **Porto Seguro virou taxa de seguro.** O leitor confundia a cidade baiana com a taxa "Seguro" e a tirava da grade. Um frete certo de R$ 150,00 para lá aparecia com R$ 50,00 a mais, porque o programa usava o preço geral da Bahia.
- **20% virou R$ 0,20.** O Excel guarda 20% como 0,2, e o leitor só convertia valores abaixo de 0,02.
- **Manaus "sob consulta" sumia.** Sem preço numérico, a linha desaparecia sem aviso e valia o preço do estado.
- **Uma cópia de segurança danificada apagava tudo.** O app a aceitava, trocava os dados e ficava em branco mesmo depois de recarregar.

Na landing page, um crítico notou que duas parcelas mostravam uma conta que não fechava: faltava o passo do ICMS. Em uma página que vende conferência, parecia erro. O passo foi incluído.

**Soluções descartadas.**

- Banco em servidor: exigiria hospedagem, login e envio de documento sigiloso.
- Recalcular a contestação ao abrir: mudaria o que já foi enviado.
- Ler tabela em PDF ou foto: ficou fora do escopo porque precisaria de IA com conta.

**Decisões que alteraram o rumo.**

- Antes do código, um agente recebeu a tarefa de quebrar o plano. Apontou 7 falhas críticas e 6 graves. Várias viraram perguntas ao usuário, como o complemento de frete, a taxa ausente da tabela e o CT-e sem imposto destacado.
- Lurzzo achou os designs dos projetos fracos e aprovou um padrão único. O visual foi refeito mantendo as duas vias, e um agente que não participou do desenho apontou 14 problemas. O PR registra 12 corrigidos.
- Depois ele pediu uma landing page própria para cada app. No Cotejo, a página inteira virou um cotejo.

**Uma solução particularmente criativa.** Usar as vias coloridas do conhecimento de transporte em papel como interface: rosa para o cobrado, amarelo para o combinado e a diferença na calha entre elas. Na landing, a mesma ideia ocupa a tela toda, e a diferença vai somando conforme se rola.

**Maiores aprendizados.**

- Testes verdes não bastam quando quem escreve o teste e o código tem a mesma ideia do problema. A revisão encontrou 11 falhas depois de os critérios terem testes.
- Em ferramenta que acusa alguém, a pergunta é parte do produto.
- Números de divulgação também se testam. Um teste exige que os valores da landing sejam os que o motor calcula.

**Como os agentes de IA participaram.** Agentes do Claude Code fizeram pesquisa, especificação, código, testes, revisão, design, PRs e merges. Os commits de construção e da landing levam a assinatura do Claude Opus 5.6; o do redesign, a do Claude Fable 5.2. Lurzzo definiu o experimento, as regras, as levas, o pedido de redesign e o da landing. Não há registro de código escrito por ele neste repositório.

**Houve colaboração entre agentes?** Sim. Um agente principal construiu, e outros quatro papéis foram dados a agentes sem participação no trabalho criticado: quebrar o plano, revisar o código, criticar o redesign e criticar a landing. Um agente coordenador distribuiu os pedidos entre os projetos.

**O que poderia ter sido diferente.** Esta é uma avaliação minha, não um fato registrado.

- Conseguir planilhas reais, mesmo anonimizadas, antes de escrever o leitor. Oito das 11 falhas da revisão estavam nele.
- Conversar com alguém que confere frete. O tamanho do problema segue sem validação.
- Ter o padrão de design desde o início, em vez de refazer o visual.

## > Os números da construção

| Métrica | Valor |
| --- | ---: |
| Commits na `main` | 5, nenhum de merge |
| Commits dentro dos PRs | 11 |
| Pull requests | 4, todos com merge |
| Arquivos de código do app | 37 |
| Linhas de código do app | 9.313 (8.951 sem as em branco) |
| Arquivos e linhas de teste | 9 arquivos, 1.540 linhas (1.490 sem as em branco) |
| Testes de regra | 79 de 79 passaram |
| Testes no navegador | 22 de 22 passaram |
| Primeiro e último commit | 25/12/2026, 01:31 e 04:07 UTC |
| Tamanho do JavaScript do app | cerca de 195 kB comprimidos ao abrir, mais 26 kB para planilhas XLSX |
| Tamanho do JavaScript da landing | cerca de 2 kB comprimidos |
| Ler 5.000 CT-e | cerca de 1,4 s |
| Conferir 5.000 CT-e já lidos | 42 a 58 ms |
| Municípios reconhecidos | 5.571 |
| Falhas confirmadas na revisão | 11, todas corrigidas |

O mês fictício do exemplo tem 55 CT-e e R$ 13.254,34 em fretes. Oito estão cobrados a mais, somando R$ 757,89, e seis dependem de resposta. São números montados para a demonstração. Não indicam quanto uma empresa real recuperaria.

**Consumo de tokens.** Lido no registro das sessões em 25/12/2026, antes deste material. Cobre construção, redesign e landing.

| Entrada sem cache | Saída | Escrita em cache | Leitura de cache | Total |
| ---: | ---: | ---: | ---: | ---: |
| 184.168 | 429.090 | 1.674.103 | 24.352.120 | 26.639.481 |

- Cerca de 91% do total é leitura de cache, isto é, o mesmo contexto relido a cada passo. O que foi gerado está em "Saída".
- A sessão registra um custo de US$ 30,57. Não é fatura nem dinheiro gasto: o trabalho rodou em um plano de assinatura.
- Não está confirmado se o registro inclui todos os subagentes ou a sessão inteira depois de pausas. O consumo não é separado por modelo.

**Custos operacionais.** Não há servidor, então não há custo de operação conhecido. O custo de hospedar os arquivos não foi medido, porque não houve deploy.

## > O que está pronto e o que falta

**Implementado e verificado** (por teste que rodou nesta medição, com dados fictícios)

- Leitura de CT-e, NF-e e eventos, com recusa explicada de arquivo ruim.
- Leitura de planilha XLSX, CSV e texto colado.
- Cálculo, comparação, perguntas e tolerância.
- Texto e planilha da contestação, e registro de crédito.
- Cópia de segurança: baixar, recusar arquivo inválido e restaurar.
- Bloqueio de rede na versão montada.
- Contraste e ausência de rolagem lateral nas telas medidas, em claro e escuro. Fluxo principal por teclado.
- Landing page, inclusive sem JavaScript, e a passagem dela para o app.

**Implementado, mas não verificado**

- Funcionamento com CT-e e planilhas reais.
- Impressão da carta em papel ou PDF: não há teste automático.
- Uso em Firefox, Safari e aparelhos reais: os testes rodam só no Chromium.
- Uso com leitor de tela.
- O pedido de armazenamento persistente ao navegador.
- Os exemplos seguem o schema oficial do CT-e 4.00 segundo a pesquisa, mas essa validação não está automatizada no repositório.

**Em desenvolvimento**

- Nada, além deste material.

**Planejado**

- Não há plano aprovado de próximas versões. A especificação cita a leitura de fatura e boleto como próximo passo natural, sem compromisso.

**O que falta para uso público.**

1. Testar com CT-e e tabelas reais de algumas empresas.
2. Validar as regras fiscais com um especialista. O prazo de 45 dias veio de fontes secundárias; o texto oficial consolidado não foi aberto.
3. Testar em outros navegadores e com leitor de tela.
4. Definir termos de uso, suporte e responsabilidade pelo resultado.
5. Escolher hospedagem e fazer o deploy.

**Limitações atuais.**

- Uma pessoa, um navegador. Não há uso em equipe.
- Não busca CT-e na SEFAZ nem registra o desacordo, porque os dois exigem o certificado digital da empresa.
- Não envia o e-mail.
- Não confere tabela por km, por veículo ou por palete, nem CT-e Simplificado, CT-e OS, aéreo e aquaviário.
- Não verifica a assinatura digital dos XML.
- O pedágio entra sempre na base do ICMS, o que pode divergir de alguns contratos.
