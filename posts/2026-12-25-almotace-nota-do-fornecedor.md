---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: O preço era o mesmo. A caixa é que encolheu
---

A caixa de óleo custava R$ 178,00 na nota passada e custa R$ 178,00 nesta. Só que os 20 frascos de 900 ml viraram 20 de 800 ml. O Almotacé existe para achar esse tipo de coisa. Ele põe cada nota de compra de um restaurante ao lado das anteriores do mesmo fornecedor e mostra só o que mudou: preço, desconto, frete, embalagem ou cobrança repetida.

Cada aviso vem com a conta em reais e uma mensagem pronta para o fornecedor. O nome é o do fiscal que conferia pesos, medidas e preços nas vilas do Brasil colonial.

![Página de entrada do Almotacé com duas notas do mesmo fornecedor lado a lado](assets/telas/almotace.webp "A página de entrada do Almotacé. O visitante procura o que mudou entre as duas notas.")

## A conta errada na vitrine

A melhor descoberta veio de quem não estava procurando por ela. Um agente foi chamado para criticar o visual da página de entrada e resolveu refazer a conta do óleo. A mensagem citava números que davam R$ 44,50, mas o valor cobrado era R$ 39,56.

O valor estava certo. A frase ao lado usava outra base de comparação, e estava assim desde a primeira versão. Havia teste para o número e nenhum para o texto. Agora a conta dentro da mensagem também é testada.

## O que continua em aberto

As notas usadas até aqui são inventadas. O app lê o XML, mas não busca nada na Sefaz e não lê foto nem PDF. Nenhum restaurante o usou, e os limites que separam um aumento normal de um aviso são palpite nosso.

## Tudo sobre o Almotacé

O material completo está aqui embaixo. Abra só o que interessar.

## > O problema e quem já tentou resolver

**Qual problema resolve.** O fornecedor muda preço, desconto, embalagem ou taxa dentro da nota, e não na conversa. A mercadoria chega, alguém assina o canhoto, o boleto segue para o financeiro e a nota de hoje nunca encontra a de duas semanas atrás.

**Quem enfrenta.** O dono ou a pessoa de compras de uma rede de duas a dez casas. É o público definido no guia de design. Nenhuma pessoa desse público foi entrevistada.

**Como costuma ser resolvido hoje.** A pesquisa encontrou produtos de fora do Brasil que comparam preços de compra (InvoiceWatch, xtraCHEF, MarginEdge, entre outros) e sistemas de gestão brasileiros que tratam de custo e estoque. Não encontrou um produto brasileiro cujo centro fosse a cobrança do fornecedor. A busca foi curta e não prova que não exista. Como os restaurantes brasileiros fazem no dia a dia: não documentado por entrevista.

**Quais limitações motivaram a solução.** As que a pesquisa anotou: configurar um limite por item é trabalho que o cliente não faz; comparar só com a última nota não pega o aumento aos poucos; ninguém quer mais um painel. E há uma vantagem local: a NF-e já é um arquivo com código, unidade, quantidade e valor, então não é preciso interpretar foto.

**Contexto de mercado, com fonte.** A Abrasel registrou em janeiro de 2026 que 31% dos bares e restaurantes não conseguiram reajustar o cardápio em 12 meses (Giro News). Quanto um restaurante perde por mês com diferenças em nota no Brasil: não documentado.

**Origem da ideia.** É a ideia 5, "Alerta de aumento de preço do fornecedor", do "Mapa de startups" de Lurzzo, que reúne 50 ideias. A frase que orientou o produto: avisar quando subiu o preço, criou taxa ou cobrou duas vezes, mostrando só o que mudou.

## > Um exemplo de uso, passo a passo

É o da página de entrada, com dados inventados e contas feitas pela mesma regra do app. A Cantina Bela Vista recebe, em 05/11 e em 19/11, duas notas da Distribuidora Boa Mesa. Na segunda, o quilo da muçarela foi de R$ 34,90 para R$ 38,40 (R$ 42,00 a mais em 12 kg). O óleo custa os mesmos R$ 178,00, mas a caixa passou de 20 frascos de 900 ml para 20 de 800 ml (R$ 39,56 em 2 caixas). O café aparece em duas linhas iguais (R$ 107,40). E surgiu um frete de R$ 38,00. São R$ 226,96. O total da nota subiu só R$ 193,90, então olhar o total não bastaria.

## > Tudo o que ele faz

**Público-alvo.** Redes pequenas de restaurantes, com mais de um CNPJ e compras semanais.

**Casos de uso**

- Descobrir que um item subiu, inclusive em parcelas pequenas que somadas passam do limite.
- Perceber que a caixa trouxe menos produto pelo mesmo preço.
- Achar nota, linha ou parcela cobrada a mais.
- Saber que uma unidade paga mais que a outra pelo mesmo item.
- Cobrar o fornecedor com número, data e conta, e acompanhar o que voltou.

**Jornada principal**

1. Criar a conta e enviar XML, ZIP ou o e-mail do fornecedor salvo em `.eml`.
2. Dizer quais CNPJs são unidades da empresa.
3. Ver os avisos, agrupados por fornecedor e com o valor em reais.
4. Escolher o que cobrar, revisar a mensagem e enviar pelo próprio aplicativo.
5. Marcar como enviado e, depois, registrar quanto voltou, aceitar o preço novo ou dizer que não é problema.

**Funcionalidades centrais**

- Leitura da NF-e 4.00, com cancelamento, devolução, nota de crédito e complemento.
- Oito tipos de aviso: aumento, taxa, nota repetida, parcelas acima do total, linha repetida, nota complementar, unidade de medida que mudou e diferença entre unidades da rede.
- Comparação que separa o preço do fornecedor do imposto.
- Mensagem ao fornecedor, decisões com histórico e total recuperado no ano.

**Funcionalidades secundárias**

- Histórico de preço por item e unidade, com planilha para baixar.
- Tolerância por empresa ou por item, e opção de parar de vigiar um item.
- Equipe com três acessos (dono, compras e consulta) e convites.
- Resumo da semana, tema claro e escuro, rede de exemplo que se carrega e remove com um clique.
- Página de entrada em que o visitante confere duas notas.

**Diferenciais observáveis**

- Diz também o que não é problema e por quê. No exemplo da página de entrada, o tomate subiu 10,1% e não vira aviso, porque o limite de hortifruti é 15%.
- Aumentos pequenos se somam: 10,00, depois 10,20, depois 10,40 gera aviso na terceira compra.
- O resultado não depende da ordem em que as notas são enviadas.
- O que já voltou não é cobrado de novo, mesmo que chegue uma nota atrasada.

## > Mais telas

![Almotacé, no computador: as quatro diferenças achadas entre as duas notas, somando R$ 226,96](assets/telas/almotace-landing-conferida-computador.webp "As quatro diferenças achadas entre as duas notas, somando R$ 226,96.")

![Almotacé, no computador: o total cobrado a mais e os avisos, separados por fornecedor](assets/telas/almotace-avisos-computador.webp "O total cobrado a mais e os avisos, separados por fornecedor.")

![Almotacé, no computador: um aviso aberto: o desconto que vinha na nota e sumiu](assets/telas/almotace-aviso-aumento-computador.webp "Um aviso aberto: o desconto que vinha na nota e sumiu.")

![Almotacé, no computador: o preço do mesmo item nas três unidades da rede](assets/telas/almotace-historico-de-preco-computador.webp "O preço do mesmo item nas três unidades da rede.")

![Almotacé, no computador: a mensagem ao fornecedor, já escrita com as três diferenças](assets/telas/almotace-mensagem-computador.webp "A mensagem ao fornecedor, já escrita com as três diferenças.")

![Almotacé, no computador: a lista de notas conferidas e o envio de arquivos](assets/telas/almotace-notas-computador.webp "A lista de notas conferidas e o envio de arquivos.")

![Almotacé, no computador: a tela de login, com a balança pesando o preço de antes e o de agora](assets/telas/almotace-login-computador.webp "A tela de login, com a balança pesando o preço de antes e o de agora.")

![Almotacé, no celular: a página de entrada no celular](assets/telas/almotace-landing-celular.webp "A página de entrada no celular.")

![Almotacé, no celular: o total cobrado a mais e os avisos, separados por fornecedor](assets/telas/almotace-avisos-celular.webp "No celular: o total cobrado a mais e os avisos, separados por fornecedor.")

![Almotacé, no celular: um aviso aberto: o desconto que vinha na nota e sumiu](assets/telas/almotace-aviso-aumento-celular.webp "No celular: um aviso aberto: o desconto que vinha na nota e sumiu.")

## > Como funciona por dentro

| Assunto | O que é usado |
| --- | --- |
| Linguagens | TypeScript 7, SQL e CSS |
| Frameworks | Hono 5 na API, React 19 nas telas, Vite 8 na montagem |
| Bibliotecas relevantes | fast-xml-parser (XML), fflate (ZIP), postal-mime (e-mail), Lucide (ícones), Sofia Sans (letra, embutida) |
| Ferramentas de qualidade | Vitest, Playwright, Biome e o verificador do guia de design |
| Banco de dados | Postgres; sem instalar nada, o PGlite, que é o Postgres compilado para WebAssembly |
| APIs e integrações | nenhuma API externa é chamada; links `wa.me` e `mailto:` abrem o aplicativo da pessoa; há uma rota para um provedor entregar e-mails |
| Infraestrutura | um processo Node 22.18 ou mais novo; nenhum serviço contratado |
| Autenticação | e-mail e senha com scrypt, sessão em cookie `HttpOnly`, token guardado só como resumo SHA-256, limite de tentativas |
| Armazenamento | notas, XML original, avisos e decisões no banco |
| Inteligência artificial no produto | nenhuma: os avisos são regras com conta exata. A IA participou da construção |
| Distribuição e deployment | nenhum deploy foi feito; há uma demonstração que roda inteira no navegador |

**Funcionamento da arquitetura.** As regras ficam em `src/dominio`, sem banco nem tela. A função `vigiar()` recebe as notas de um fornecedor e as decisões já tomadas e devolve a lista de avisos. A API grava notas e avisos na mesma transação, uma por empresa de cada vez. Avisos são sempre recalculados; só as notas e as decisões são fatos guardados. A separação entre empresas é feita pelo próprio banco (RLS): cada consulta roda com um papel restrito e com a empresa fixada na transação.

**Em linguagem acessível.** Imagine um caderno em que cada fornecedor tem uma página. Quando chega uma nota, o sistema não anota só o que mudou: relê a página inteira, em ordem de data, e refaz as contas. Por isso uma nota esquecida que chega um mês depois se encaixa no lugar certo. As decisões da pessoa ficam em outro caderno, que só cresce, e nunca são apagadas pela releitura. Cada empresa tem o próprio armário, e a chave está no banco de dados, não na boa memória de quem escreveu a consulta.

## > Bastidores: bugs, desvios e decisões

**Quem fez o quê.** Lurzzo definiu o experimento, as regras, as levas de projetos, o pedido de um design melhor e o da página de entrada. Também autorizou os agentes a aprovar a própria especificação e a fazer o merge. Agentes de IA fizeram a pesquisa, a especificação, o código, os testes, as revisões e o merge.

**Como começou.** O Almotacé entrou na sexta leva, com o pedido "seja criterioso com eles imagine SAAS reais... e faça o design.md verdadeiro kkkk". Depois do commit que abriu o repositório, e antes de qualquer código, vieram a pesquisa e um plano com 38 critérios verificáveis.

**Principais desafios**

- **Saber o que é preço.** Desconto, IPI e ICMS-ST mudam o que se paga sem mudar o preço de tabela, e a pesquisa apontou que a partir de 2027 a CBS passa a somar ao total da nota. A regra só acusa quando sobem as duas medidas, com e sem imposto, e cobra a menor das duas diferenças.
- **Comparar coisas vendidas de jeitos diferentes.** Caixa e unidade, 20X900ML e 20X800ML. Quando não dá para converter, o sistema para e pergunta, em vez de adivinhar.
- **O que acontece depois da decisão.** Achar o aumento foi a parte mais direta. Difícil foi não cobrar de novo o que já voltou.

**Bugs interessantes**

- **O dinheiro que voltava duas vezes.** A revisão independente achou 8 erros, quase todos depois de uma decisão. Um deles: um aumento de R$ 100,00 já recuperado reaparecia como "diferença entre unidades", com a mesma nota e o mesmo valor. Todos foram corrigidos, com teste.
- **A conta que não fechava na vitrine.** A mensagem sobre o óleo citava R$ 200,25 contra R$ 178,00. Em 2 caixas isso dá R$ 44,50, mas o valor cobrado era R$ 39,56. O valor estava certo; a frase usava outra base de comparação. Quem achou foi o agente chamado para criticar o visual da página, porque refez a conta. O erro estava no app desde a primeira versão da API, e foi corrigido.
- **O recibo que sumia.** Ao medir os testes para este material, um deles falhou e passou nas três repetições. Não era só instabilidade: no primeiro envio, a tela se atualizava e apagava o recibo, inclusive o motivo dos arquivos recusados. Um teste mais exigente reproduziu o erro no código antigo e passa no novo.

**Soluções descartadas**

- Filtrar por empresa em cada consulta: um esquecimento vazaria dados. Ficou a regra no banco.
- SQLite, que não tem esse isolamento por linha.
- Guardar a decisão dentro do aviso: recalcular apagaria o que a pessoa decidiu.
- Numerar os avisos em sequência: o número mudaria a cada recálculo.
- Buscar notas na Sefaz (exige certificado digital) e ler foto ou PDF (o XML já traz o dado exato).

**Decisões que mudaram o rumo**

- Antes do código, outro agente recebeu o plano com a tarefa de quebrá-lo. Voltou com 3 falhas críticas e 7 altas: nota atrasada fazia cobrar de novo o que já voltou, nota de crédito seria lida como segunda compra e a troca de impostos de 2027 viraria "aumento" do fornecedor. Foram corrigidas ainda no papel.
- No meio da construção, Lurzzo achou os designs do projeto fracos e aprovou um padrão único para todos os apps. O Almotacé ganhou escala tipográfica, tema escuro, ícones e telas mais densas.

**Uma solução criativa.** A demonstração não imita o produto: leva a API e o Postgres, em WebAssembly, para dentro da página. O login é a principal adaptação: sem servidor, a sessão fica na memória e a senha de exemplo não passa por scrypt. No visualizador usado, o arquivo de dados do banco não era aceito, então ele foi embutido, comprimido, em um módulo JavaScript.

**Como os agentes participaram, e se colaboraram.** Sim, houve mais de um. Um agente principal escreveu quase tudo, e outros foram chamados com a tarefa de discordar: um para quebrar o plano, um para revisar o código sem tê-lo escrito, e críticos para as capturas do app e da página de entrada. Um agente coordenador distribuía os pedidos de Lurzzo entre os projetos. Dos 18 commits que não são merge, 16 trazem a assinatura do Claude Opus 5.6 e 2 a do Claude Fable 5.2, usado por um período curto a pedido de Lurzzo. O trabalho também parou por cerca de uma hora quando o limite de uso foi atingido.

**Maiores aprendizados**

- Quem escreve o código testa o que imaginou. Os 82 testes que existiam antes da revisão passavam, e mesmo assim havia 8 erros confirmados.
- Teste de valor não cobre frase. O R$ 39,56 estava testado; o texto ao lado, não.
- Teste que falha "às vezes" pode estar descrevendo um defeito real.
- Fazer da página de entrada um uso de verdade do produto submeteu o próprio produto a mais uma conferência.

**O que poderia ter sido feito de outra maneira.** Avaliação dos agentes, feita depois:

- Conseguir XMLs reais, sem dados sensíveis, antes de fechar as regras.
- Conversar com pelo menos um comprador de restaurante. Lurzzo dispensou a validação de mercado, por ser um teste da ferramenta.
- Revisar as regras de dinheiro logo depois de escritas, e não só no fim.
- Conferir as contas dentro das mensagens com o mesmo rigor das contas nas tabelas.

## > Os números da construção

| Métrica | Valor |
| --- | ---: |
| Commits | 20, dos quais 2 merges |
| Arquivos de código do app | 52 |
| Linhas de código do app | 10.885 (10.155 sem as em branco) |
| Arquivos e linhas de teste | 9 arquivos, 1.533 linhas (1.473 sem as em branco) |
| Testes de regra, leitor, API e design | 95 de 95 passaram |
| Os 30 testes de API em Postgres 16 | 30 de 30 passaram |
| Testes no navegador | 10 de 10 passaram |
| Tabelas no banco | 20 |
| Critérios no plano | 38 numerados |
| Peso da tela na rede | 103 kB de JavaScript e 8 kB de CSS, com gzip |

Ficaram fora da contagem de linhas: dependências, lockfile, os dois arquivos de tokens gerados, os dados de exemplo (`src/exemplo`), imagens e Markdown.

**Tempo documentado.** Do primeiro commit (24/12/2026, 22h49) ao último da `main` antes deste material (25/12/2026, 1h06), no horário de Brasília: 2 horas e 16 minutos de calendário. Não são horas trabalhadas: o intervalo inclui a pausa por limite de uso e não inclui a pesquisa anterior ao primeiro commit.

**Desempenho.** Medido em um contêiner com 4 núcleos, com dados sintéticos. Serve de ordem de grandeza, não de promessa.

| Operação | Mediana | 95% das vezes até |
| --- | ---: | ---: |
| Ler um XML com 10 itens | 1,4 ms | 3,1 ms |
| Reavaliar 100 notas de um fornecedor, 10 itens cada | 4,2 ms | 7,7 ms |
| Reavaliar 1.000 notas de um fornecedor, 10 itens cada | 78 ms | 100 ms |
| Buscar os avisos da rede de exemplo pela API, com PGlite | 8,8 ms | 11,9 ms |

Carregar a rede de exemplo inteira, com 169 notas, levou 1,5 segundo em uma única medição. Os roteiros dessas medições foram descartáveis e não estão no repositório.

**Tokens.** Lidos no registro das sessões do Claude Code em 25/12/2026, antes deste material. Cobrem construção, redesign e página de entrada.

| Entrada sem cache | Saída | Escrita em cache | Leitura de cache | Total | Custo registrado |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 566.905 | 509.330 | 2.058.967 | 32.709.099 | 35.844.301 | US$ 36,44 |

- Cerca de 91% do total é leitura de cache, ou seja, o mesmo contexto relido a cada passo. Para falar de texto e código gerados, o número é o da saída: 509 mil.
- O custo é o que a sessão registra, não uma fatura. O trabalho rodou dentro de um plano de assinatura.
- Não está confirmado se o registro inclui todos os agentes auxiliares nem se soma a sessão inteira depois de pausas.

**Custos operacionais.** Nenhum serviço foi contratado e nada está no ar. Custo de operação em produção: não documentado.

## > O que está pronto e o que falta

**Implementado e verificado**, com testes que rodaram para este material:

- Leitura de NF-e 4.00 fictícia em XML, ZIP e `.eml`, com recusa explicada por arquivo.
- Os oito tipos de aviso, as tolerâncias e o resultado independente da ordem de envio.
- Contas, três acessos, convites, troca de senha e limite de tentativas.
- Isolamento entre empresas, em PGlite e em Postgres 16.
- Decisões, valor recuperado, histórico e proteção contra cobrar de novo.
- Resumo semanal gerado uma vez só e gravado, sem envio.
- Fluxo principal no navegador, uso por teclado, temas e ausência de rolagem lateral em 390 e 1440 px.
- Contraste mínimo de 4,5 nos pares de cor de texto listados no teste, nos dois temas.

**Implementado, mas não verificado**

- Leitura de XML real de fornecedor: só notas fictícias passaram por aqui.
- Regras de imposto, inclusive a virada de 2027: seguem as fontes citadas na pesquisa e têm teste, mas nenhum contador conferiu.
- Entrega de notas por um provedor de e-mail real: a rota só foi exercitada por testes.
- Abertura da mensagem no WhatsApp: o endereço do link é testado, mas não o envio em um aparelho real.
- Operação contínua em produção, com vários clientes e cópias de segurança.

**Em desenvolvimento**

- Nada, na data deste documento.

**Planejado**

- Não há roteiro aprovado. O plano deixou de fora, por decisão, a busca na Sefaz, o envio real de e-mail, a assinatura digital, a leitura de foto e a cobrança de assinatura.

**O que falta para uso público**

1. Testar com XMLs reais de várias distribuidoras.
2. Um contador conferir as regras de imposto.
3. Contratar provedor de e-mail para envio e recebimento.
4. Escolher hospedagem, com HTTPS, Postgres, cópias de segurança e monitoramento.
5. Escrever termos de uso e política de privacidade e definir por quanto tempo guardar as notas.
6. Tratar as observações menores da revisão, como a confiança no remetente do e-mail.
7. Ajustar os limites padrão com o uso de restaurantes reais.

**Limitações atuais**

- Não envia e-mail: convites, troca de senha e resumos ficam gravados. A cobrança abre no aplicativo da pessoa.
- Receber notas por e-mail tem rota e testes, mas depende de contratar um provedor.
- Não busca notas na Sefaz, não lê foto nem PDF e não confere a assinatura digital do XML.
- Os limites padrão (3%, 15% em hortifruti, R$ 5,00 e 3 dias) são escolha do projeto, não medida com clientes.
