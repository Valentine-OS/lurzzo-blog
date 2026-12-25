---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: O melhor cliente dava prejuízo
---

Uma fábrica fictícia vende R$ 13.957,20 em 90 dias para uma rede de supermercados também fictícia. É o maior cliente. Depois de custo, imposto, acordo comercial, encarte, frete e troca, faltam R$ 2,48 a cada R$ 100 vendidos. O Gamela mostra essa conta para pequenas fábricas de alimentos, junto com o custo de cada lote e para quem ele ainda pode ser entregue.

A tela principal é uma nota de cem reais cortada na ordem em que o dinheiro sai. Quando há prejuízo, a faixa passa da linha.

![Página de entrada do Gamela com uma faixa colorida que divide cada R$ 100 vendidos](assets/telas/gamela.webp "A página de entrada do Gamela. A faixa mostra para onde vai cada R$ 100 vendidos.")

## A regra que falhou duas vezes

Se um lote precisa ser recolhido, a lista de quem recebeu não pode esquecer ninguém. Isso estava escrito como algo que nunca poderia acontecer. O primeiro agente a atacar o plano mostrou que o próprio plano esquecia clientes. Ele foi corrigido.

Depois veio o código, com os testes passando, e a revisão mostrou que ele ainda esquecia. Potes entregues como troca não contavam como entrega, e nove deles sumiam da lista no próprio exemplo.

Hoje o app prefere listar gente demais. Quem comprou o produto em uma nota sem lote aparece como "pode ter recebido".

## O que continua em aberto

O app lê notas fiscais em XML, mas nenhum arquivo real de um emissor foi testado. As regras de imposto não passaram por contador, e nenhuma fábrica usou o Gamela.

## Tudo sobre o Gamela

O material completo está aqui embaixo. Abra só o que interessar.

## > O problema e quem já tentou resolver

**Qual problema resolve?** A marca sabe por quanto vende, mas não quanto sobra. O contrato está em papel, a ficha técnica em planilha e o lote na etiqueta. O dono pode renovar um contrato que dá prejuízo, ou descobrir que o lote está curto quando a rede recusa a entrega. Essa descrição é a hipótese do plano, sem evidência medida.

**Quem enfrenta?** Segundo a ideia original, uma marca pequena de alimentos que vende para supermercados.

**Como se resolve hoje?** O plano supõe uma mistura de ERP, planilha e papel. Na documentação lida na época, o Omie custeia pelo cadastro e o Bling trata lote como estoque, sem ligar custo, validade e cliente. Nenhum fabricante foi entrevistado, então o hábito real é **não documentado**.

**Que limitações motivaram a solução?** A falta dessa ligação entre custo, lote e cliente. O mapa também avisava do risco contrário: o produto crescer demais e virar mais um ERP. Por isso, emitir nota, pedidos e financeiro ficaram fora.

**Origem da ideia.** Ideia 14 do "Mapa de startups" de Lurzzo, que reúne 50 ideias. O título é "Custo, lote e margem para pequena indústria de alimentos", e a referência citada é a empresa europeia Pesto. Lurzzo definiu o experimento, as regras e as levas de projetos; esta ideia entrou na segunda leva. O nome Gamela, o caminho pelo XML e o desenho foram escolhas dos agentes.

## > Um exemplo de uso, passo a passo

Com os dados fictícios que acompanham o app, a fábrica inventada Quintal da Serra vende R$ 13.957,20 em 90 dias para a rede inventada Hiper Caravela. Parece o melhor cliente, porque é o maior. O Gamela mostra que, de cada R$ 100, **faltam R$ 2,48**: o custo do produto leva R$ 66,28, e acordo e verbas levam R$ 22,74.

A mesma tela diz o que fazer. O pote de pesto é vendido a R$ 17,20, com perda de R$ 1,44 em cada um. Para sobrar 15%, precisaria custar R$ 24,80 para a rede, ainda sem contar verbas e trocas. A pessoa pode negociar o preço, rever o acordo ou tirar o pesto daquele cliente.

## > Tudo o que ele faz

**Público-alvo:** dona ou gerente de uma pequena fábrica de alimentos que vende para redes, mercados e empórios. O uso previsto é no computador do escritório, uma ou duas vezes por semana, e no celular para consultar um lote na expedição.

**Casos de uso**

- Descobrir quais clientes dão prejuízo e que preço resolveria.
- Escolher para onde mandar um lote antes que o prazo de um cliente acabe.
- Ver o quanto um aumento de ingrediente mexeu no custo de cada pote.
- Listar quem recebeu um lote com problema.

**Jornada principal**

1. Entra pela landing page e cadastra a empresa, ou abre os dados fictícios.
2. Solta os XMLs ou um ZIP em Notas.
3. Diz o que é cada item e quanto vale a embalagem. A resposta vale para as próximas notas iguais.
4. Monta a ficha técnica e registra as produções. O app sugere os insumos que vencem primeiro.
5. Cadastra o acordo de cada cliente.
6. Lê em Início quanto sobra, quais lotes despachar e quais clientes rever.

**Funcionalidades centrais:** leitura de NF-e e de eventos de cancelamento; custo real por lote; sobra por cliente e preço mínimo; régua de validade por cliente; rastreio nos dois sentidos, com lista em CSV.

**Funcionalidades secundárias:** compra sem nota, saldo inicial, baixas por perda, troca ou amostra, correção de itens reconhecidos, desfazer lançamentos, histórico das alterações, regras de imposto e acordos com data de início, tema escuro e exemplo de seis meses.

**Diferenciais observáveis**

- Não pede conta, certificado nem chave de API.
- A parcela das vendas com custo estimado fica à vista, com a porcentagem.
- No recolhimento, "recebeu" e "pode ter recebido" são listas separadas.
- Produto, impostos, acordo, trocas e comissão aparecem em uma faixa só: a dos R$ 100.

## > Mais telas

![Gamela, no computador: quanto sobra, quais lotes despachar e quais clientes rever](assets/telas/gamela-inicio-computador.webp "Quanto sobra, quais lotes despachar e quais clientes rever.")

![Gamela, no computador: os clientes comparados pela faixa dos R$ 100](assets/telas/gamela-clientes-computador.webp "Os clientes comparados pela faixa dos R$ 100.")

![Gamela, no computador: o maior cliente do exemplo, com a faixa passando dos R$ 100](assets/telas/gamela-cliente-computador.webp "O maior cliente do exemplo, com a faixa passando dos R$ 100.")

![Gamela, no computador: a régua de validade de cada lote, com o prazo de cada cliente](assets/telas/gamela-lotes-computador.webp "A régua de validade de cada lote, com o prazo de cada cliente.")

![Gamela, no computador: o caminho de um lote, dos insumos aos clientes](assets/telas/gamela-rastreio-computador.webp "O caminho de um lote, dos insumos aos clientes.")

![Gamela, no computador: a importação das notas e os itens que faltam reconhecer](assets/telas/gamela-notas-computador.webp "A importação das notas e os itens que faltam reconhecer.")

![Gamela, no celular: a página de entrada no celular](assets/telas/gamela-landing-celular.webp "A página de entrada no celular.")

![Gamela, no celular: quanto sobra, quais lotes despachar e quais clientes rever](assets/telas/gamela-inicio-celular.webp "No celular: quanto sobra, quais lotes despachar e quais clientes rever.")

![Gamela, no celular: o maior cliente do exemplo, com a faixa passando dos R$ 100](assets/telas/gamela-cliente-celular.webp "No celular: o maior cliente do exemplo, com a faixa passando dos R$ 100.")

![Gamela, no celular: a régua de validade de cada lote, com o prazo de cada cliente](assets/telas/gamela-lotes-celular.webp "No celular: a régua de validade de cada lote, com o prazo de cada cliente.")

![Gamela, no celular: o caminho de um lote, dos insumos aos clientes](assets/telas/gamela-rastreio-celular.webp "No celular: o caminho de um lote, dos insumos aos clientes.")

## > Como funciona por dentro

| Item | O que é usado |
| --- | --- |
| Linguagens | TypeScript, CSS e HTML |
| Frameworks | React 19 na tela, Hono 5 no servidor |
| Bibliotecas relevantes | fast-xml-parser (XML), fflate (ZIP), lucide-react (ícones), Archivo variável (fonte, carregada do projeto) |
| Ferramentas | Vite 8, Vitest 5, oxlint, tsx |
| Banco de dados | SQLite, pelo módulo `node:sqlite` do Node 22.13 ou mais novo |
| APIs e integrações | Nenhuma API externa. A integração é o arquivo XML da NF-e, no leiaute 4.00 |
| Infraestrutura | Um processo Node. CI no GitHub Actions com lint, tipos, testes e build |
| Autenticação | Senha única opcional, conferida com scrypt; cookie de sessão HttpOnly de 12 horas; bloqueio após 5 erros em 15 minutos. Sem senha, só a própria máquina abre |
| Armazenamento | Um arquivo SQLite com os registros, os XMLs originais e um histórico só de inserção |
| Inteligência artificial | **Nenhuma dentro do produto.** A IA participou da construção |
| Distribuição | `npm run build` e `npm start` num servidor próprio. Uma demonstração sai em um único arquivo HTML. **Não há deploy** |

**Funcionamento da arquitetura.** As regras ficam em `src/dominio`, sem rede, banco ou tela. Cada ação é um comando que recebe os dados e devolve o que muda. O servidor grava essas mudanças numa transação, e a tela aplica as mesmas mudanças à sua cópia. A demonstração roda as mesmas regras em memória, no navegador.

**Em linguagem acessível.** Pense num caderno em que só se anotam fatos: "chegou esta nota", "fiz este lote", "a rede cobra 15%". O Gamela não anota resultados. Cada vez que você olha, ele refaz a conta a partir dos fatos. Por isso, se um item foi reconhecido errado, corrigir uma linha conserta todas as contas antigas. O dinheiro é guardado em centavos inteiros, para não aparecer diferença de arredondamento.

Para saber de qual lote saiu uma venda, ele primeiro acredita no lote escrito na nota. Se não houver, supõe que saiu o que vencia antes e marca a venda como estimada.

## > Bastidores: bugs, desvios e decisões

### Como começou

Lurzzo queria testar se agentes de IA conseguiriam pesquisar, especificar, desenhar, programar, revisar e publicar código de várias ideias em paralelo. Deu autonomia para aprovarem as próprias especificações e fazerem o merge, com três limites: escopo enxuto, integrações sem credenciais complicadas e cuidado com o design.

O primeiro commit não tem código: é o plano. Logo depois, outro agente recebeu a tarefa de quebrar esse plano e apontou 3 falhas críticas e 10 altas. O plano foi refeito, ainda sem código.

### Principais desafios

- **Integrar sem integrar.** Bling e Omie exigem conta e credencial. A saída foi trocar a API pelo arquivo que todo emissor brasileiro produz no mesmo formato.
- **Não mentir com precisão.** Muita venda não traz o lote. O app precisa supor, e a tela precisa dizer que supôs.
- **Não esquecer ninguém num recolhimento.** Foi a regra que mais falhou: o plano errou nela e o código também.

### Bugs interessantes

1. **O recolhimento que esquecia clientes.** A primeira versão só olhava notas de venda. Um pote entregue como troca não aparecia na lista de quem recebeu o lote. No próprio exemplo, 9 potes trocados de um cliente sumiam sem aviso. Remessas em consignação também. Achado pela revisão, corrigido e coberto por teste.
2. **O meio quilo que virava 500 quilos.** `0.500` era lido como milhar. A compra ficava mil vezes maior, e o app informava que o preço tinha caído 99,9%.
3. **A fonte que sumia no build.** O minificador juntava uma largura em porcentagem num atalho de CSS que não a aceita, e a tela caía para a fonte padrão.
4. **O caractere que parecia corrupção.** O leitor de XML traz um caractere U+FFFD, que a publicação da demonstração interpretava como arquivo corrompido. Um pequeno plugin o escapa.
5. **A fatia que não encolhia.** Na landing, o espaço interno impunha uma largura mínima às fatias da nota, então 0,5% aparecia maior do que devia. O erro foi notado numa captura, durante o trabalho.

### Soluções descartadas

- API do Bling ou do Omie, por exigir conta e um conector para cada ERP.
- Uma tabela por entidade no banco, porque seria uma segunda cópia do modelo.
- Identificar um item só pelo código do produto, porque dois fornecedores podem usar o mesmo código.
- Lucro Real, porque o crédito de PIS e Cofins não sai do XML do fornecedor.
- No redesign, amarelo e vermelho nas fatias de custo: disputavam com as cores de alerta e prejuízo.

### Decisões que mudaram o rumo

- **XML em vez de API** definiu o produto inteiro.
- **Nada calculado é gravado** permitiu corrigir o passado sem reprocessar.
- **O redesign.** Lurzzo achou fracos os designs dos apps e aprovou um padrão único, com marca própria em cada um. Gerou o PR 2. A landing page, também pedida por Lurzzo, veio no PR 3.

### Uma solução criativa

A faixa dos R$ 100. Em vez de um painel com vários gráficos, o app desenha uma nota de cem reais cortada na ordem em que o dinheiro sai. Quando há prejuízo, a faixa ultrapassa a linha dos R$ 100. Na landing page, ela vai de uma borda à outra da tela e funciona: quem visita mexe nos valores, e o título da página é o resultado.

### Maiores aprendizados

- Uma regra importante merece ser atacada duas vezes, no plano e no código. A do recolhimento foi reprovada nas duas.
- Quem constrói não vê o próprio erro. Cada olhar novo achou problemas que o autor não tinha apontado.
- Teste verde não basta. Os achados da revisão existiam com a suíte passando.
- Conferir a tela em imagem encontra o que o teste não mede, como fonte trocada e número cortado.

### Como os agentes participaram

Agentes de IA fizeram pesquisa, especificação, código, testes, design, revisão, PRs e merges. Lurzzo escolheu o experimento e as regras, autorizou a autonomia, pediu o redesign e a landing e aprovou o padrão visual. Nenhuma revisão humana do código está documentada.

Houve colaboração entre agentes. Um agente principal construiu o app. Agentes novos, sem participação na construção, fizeram quatro leituras críticas:

| Leitura | O que apontou |
| --- | --- |
| Quebra do plano | 3 falhas críticas e 10 altas |
| Revisão do código | 7 problemas, 4 deles graves |
| Crítica do redesign | 25 pontos |
| Crítica da landing | 15 pontos |

Outro agente coordenou os projetos e levou os pedidos de Lurzzo a cada um. A maior parte do trabalho rodou no Claude Opus 5.6; um commit registra o Claude Fable 5.2.

### O que poderia ter sido diferente

- Conseguir um XML real antes de escrever o leitor. É o maior risco técnico em aberto.
- Conversar com pelo menos um fabricante antes de decidir as telas.
- Ter o padrão de design desde o início. O visual foi refeito cerca de duas horas depois do primeiro merge.
- Fazer commits menores. Dois commits concentram a primeira versão, com 2.412 e 1.837 linhas adicionadas, e dificultam contar a história passo a passo.

## > Os números da construção

| Métrica | Valor |
| --- | --- |
| Commits | 13, sendo 3 merges |
| Pull requests | 3, todos com merge |
| Código do app | 38 arquivos, 3.696 linhas (3.410 sem as em branco) |
| Regras de negócio | 11 arquivos, 1.481 linhas |
| Servidor | 3 arquivos, 205 linhas |
| Telas e landing | 21 arquivos, 1.948 linhas |
| Código de teste | 9 arquivos, 873 linhas (836 sem as em branco) |
| Testes | 205 passaram, nenhum falhou |
| CI | 6 execuções, 6 com sucesso |
| Intervalo de calendário | 25/12/2026, de 01:04 a 04:05 (UTC) |

**Contagem de linhas.** Comentários contam. Ficaram de fora dependências, `package-lock.json`, `src/web/tokens.css` (gerado), `src/exemplo` (dados fictícios e seu gerador, 288 linhas), JSON, YAML, SVG, imagens e Markdown. O código usa linhas longas em alguns arquivos de tela, então o total não serve para comparar esforço entre projetos.

**Testes por tipo.** 102 de regras de negócio e revisão, 14 de servidor, 4 da landing e 85 de design. Quase todos os de design conferem o contraste de um par de cores, então 205 não significa 205 comportamentos do produto.

**Tempo.** O intervalo entre commits não é tempo trabalhado: inclui pausas e não inclui a pesquisa anterior ao repositório. Horas efetivas: não documentado.

**Desempenho.** Medições locais, em uma máquina virtual com 4 núcleos Xeon de 2,8 GHz, mediana de 40 execuções sobre os dados de exemplo (77 notas, 24 produções):

- Refazer toda a apuração: 0,81 ms.
- Calcular a margem de todos os clientes: 0,28 ms.
- Montar um recolhimento: 0,25 ms.
- JavaScript principal da página: 439,87 kB, ou 140,62 kB comprimido (saída do `vite build`).

O volume é pequeno. O comportamento com milhares de notas não foi medido.

**Custos operacionais.** Não documentados, porque não há deploy. O app não chama serviços pagos.

**Tokens.** Registro das sessões do Claude Code, lido em 25/12/2026 por volta de 04:54 UTC, cobrindo construção, redesign e landing:

| Entrada sem cache | Saída | Escrita em cache | Leitura de cache | Total | Custo registrado |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 331.738 | 438.119 | 1.976.069 | 26.192.102 | 28.938.028 | US$ 32,35 |

Cerca de 90% do total é leitura de cache, ou seja, o mesmo contexto relido a cada passo. Para falar do que foi gerado, use a saída: 438 mil tokens. O custo é o valor registrado pela sessão, não uma fatura; o trabalho rodou dentro de um plano de assinatura. Não está confirmado se o registro inclui todos os subagentes ou todo o período depois de pausas. Este material ficou fora da conta.

**Outros números**

- 7 problemas na revisão do código, todos corrigidos e com teste.
- 50 critérios de aceitação no plano.
- 37 segundos entre abrir e fazer o merge do PR 3, depois do CI verde, sem leitura humana documentada.

## > O que está pronto e o que falta

### Implementado e verificado

- Leitura de NF-e, cancelamento, reimportação sem duplicar e recusa de notas inválidas.
- Importação de um ZIP pela tela, com 3 notas: duas entraram, a de outra empresa foi recusada, e repetir o envio não duplicou nada. Conferido no navegador para este material.
- Custo de ficha e de lote, consumo, saldos e validade por cliente.
- Sobra, impostos do Simples e do Lucro Presumido conforme as regras do plano, e preço mínimo.
- Recolhimento com trocas, amostras e remessas.
- Senha, bloqueio por tentativas, recusa de outra origem e gravação no SQLite.
- Landing, login, entrada no app e botão voltar, conferidos no navegador.
- Temas claro e escuro sem rolagem lateral em 1440 e 390 px, com contraste calculado.

### Implementado, mas não verificado

- Leitura de XML real emitido pelo Bling ou pelo Omie.
- Correção fiscal das contas, que depende de um contador.
- Soma de CBS e IBS no custo de compra a partir de 2027, com documentos reais.
- Uso com leitor de tela e em navegadores além do Chromium.
- Uso com grande volume de notas ou várias pessoas ao mesmo tempo.

### Em desenvolvimento

Nada. O último trabalho de produto foi a landing page.

### Planejado

Não há um plano de próximas versões documentado. O cálculo de CBS e IBS na venda está anotado como ponto aberto.

### O que falta para uso público

1. Testar com XMLs reais, com autorização, de mais de um ERP.
2. Pedir a um contador para conferir as regras de imposto.
3. Validar o problema e as telas com fabricantes.
4. Definir hospedagem, HTTPS, backup automático e recuperação de senha.
5. Separar empresas e usuários, se for oferecido como serviço.
6. Escrever termos de uso e política de privacidade, porque as notas trazem dados de clientes e fornecedores.
7. Resolver as observações menores da revisão.

**Limitações atuais**

- Nenhum XML real do Bling ou do Omie foi testado. Os testes usam notas geradas pelo próprio projeto.
- As regras de imposto não passaram por um contador. Lucro Real ficou fora.
- CBS e IBS ainda não são calculados na venda.
- Percentuais, verbas e validade mínima de cada rede são digitados.
- Há uma senha única, sem usuários nem permissões.
- A lista de recolhimento depende do lote escrito na nota.
- A revisão deixou observações menores em aberto: um arquivo acima de 8 MB trava o reenvio dos seguintes, e repetir uma verba depois de uma queda de conexão pode duplicá-la.
