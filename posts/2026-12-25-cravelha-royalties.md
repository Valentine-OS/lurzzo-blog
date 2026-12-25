---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: O teste instável estava certo
---

Um pagamento que não veio não avisa. O compositor recebe extratos do Ecad, da editora e da distribuidora, cada um com seu formato e calendário, e precisaria comparar tudo linha por linha para notar que uma música sumiu. O Cravelha reúne os arquivos, mostra quanto cada música rendeu e aponta o que parece faltar, com a conta e um texto para reclamar.

O painel é uma tablatura: cada fonte é uma corda, cada pagamento é uma nota. Na página de entrada ela toca, e no mês sem pagamento a corda fica muda.

![Página de entrada do Cravelha com uma tablatura e uma nota vazada na corda da TV aberta](assets/telas/cravelha.webp "A página de entrada do Cravelha. A nota vazada é o pagamento que não veio.")

## O bug que estes textos encontraram

O app já tinha sido dado como pronto. Ao levantar o histórico para escrever sobre ele, o agente viu que a mesma bateria de testes tinha passado no pull request e falhado minutos depois, na versão principal. Ninguém tinha olhado.

Parecia teste instável. Não era. Em um computador lento, quem recarregasse a página logo após gravar podia perder o extrato. A correção coube em uma linha. O teste que a protege também precisou ser refeito, porque a primeira versão passava com o defeito ou sem ele.

Verde no pull request não encerra o trabalho. Alguém precisa olhar o que acontece depois.

## O que continua em aberto

Nenhum extrato real foi testado, e o app não lê PDF. O que ele aponta é suspeita, não dívida comprovada. E nenhuma pessoa tinha ouvido a tablatura quando o histórico foi escrito.

## Tudo sobre o Cravelha

O material completo está aqui embaixo. Abra só o que interessar.

## > O problema e quem já tentou resolver

**Qual problema resolve?** O dinheiro de uma música chega por vários caminhos, cada um com arquivo, calendário e vocabulário próprios. Somar é trabalhoso, e notar uma falta é mais difícil ainda.

**Quem enfrenta?** Compositores e editoras pequenas que recebem do Ecad, de editora e de distribuidora.

**Como costuma ser resolvido hoje?** Não há levantamento documentado sobre o hábito dos compositores brasileiros. A pesquisa do projeto registra as causas de divergência e três produtos próximos: RYLTY e Mogul, dos Estados Unidos, e Rumpi, do Brasil, voltado a artistas e selos. Conferir planilha por planilha é a alternativa que o plano pressupõe, não um dado medido.

**Quais limitações motivaram a criação?**

- O calendário do Ecad é público, então dá para saber quando uma rubrica deveria pagar. O extrato sozinho mostra só o que chegou.
- Há prazo. Segundo a leitura do regulamento feita na pesquisa, o ajuste vale por 3 anos (art. 61) e o crédito retido prescreve em 5 (art. 64). O texto oficial precisa ser conferido antes de citar esses artigos.
- A mesma música aparece com grafias diferentes. A UBC lista títulos divergentes entre as causas de retenção.

Não foi encontrado número público de quanto se perde assim, e o projeto não estima.

**Origem da ideia:** ideia 41, "Painel único de royalties", do Mapa de startups de Lurzzo, que reúne 50 ideias. O nome Cravelha foi escolha do agente de IA: é a peça que estica e afina a corda de um instrumento.

## > Um exemplo de uso, passo a passo

Com dados inventados.

Nara Quintela importa 17 arquivos. O painel mostra R$ 25.282,99 em 12 meses e 10 suspeitas. Uma delas é "O Trem das Seis", que recebia em TV aberta e não aparece em julho nem em outubro de 2026. O Cravelha mostra a mediana dos 4 últimos pagamentos, R$ 807,40 por distribuição, estima R$ 1.614,80 nos dois meses e indica 01/07/2029 como primeiro prazo. Nara copia o texto, envia à associação e anota o protocolo.

## > Tudo o que ele faz

**Público-alvo:** quem cuida dos próprios direitos autorais no Brasil, e editoras pequenas. O recorte é o lado autoral.

**Casos de uso**

- Somar o que uma música rendeu em todas as fontes.
- Descobrir que uma música parou de aparecer em uma rubrica.
- Ver créditos retidos por ordem de prazo.
- Conferir se o percentual pago bate com o cadastrado.
- Preparar o pedido de conferência e guardar o número do protocolo.

**Jornada principal**

1. A pessoa solta os arquivos na tela e confere a leitura antes de gravar.
2. Monta o catálogo pelos próprios extratos.
3. Responde às dúvidas de nome, quando dois títulos só se parecem.
4. Vê o painel, com uma corda por fonte e uma nota por pagamento.
5. Abre uma lacuna, copia o texto, envia por conta própria e registra o protocolo.

**Funcionalidades centrais**

- Leitura de CSV, TSV e Excel. Reconhece os formatos descritos para ONErpm, DistroKid e demonstrativo do Ecad; em outros, a pessoa indica as colunas uma vez.
- Proteção contra contar o mesmo lançamento duas vezes.
- Ligação de títulos por código (ISWC, ISRC) ou nome igual. Nome parecido vira pergunta.
- Painel em forma de tablatura.
- Lista de lacunas com conta, prazo e texto.

**Funcionalidades secundárias:** cópia de segurança, exportação em CSV, câmbio informado pela pessoa, demonstração com dados fictícios em banco separado, temas claro e escuro, e a landing page com uma tablatura que toca.

**Diferenciais observáveis**

- Conhece o calendário das rubricas do Ecad e aponta o mês vazio.
- Separa o que está retido, o que é estimativa e o que não tem valor. Nunca soma os três.
- A página publicada proíbe a si mesma de abrir conexões de rede.

## > Mais telas

![Cravelha, no computador: a tablatura tocando, parada no mês em que a TV aberta não tocou](assets/telas/cravelha-landing-silencio-computador.webp "A tablatura tocando, parada no mês em que a TV aberta não tocou.")

![Cravelha, no computador: o painel, com o total recebido, as suspeitas e uma corda por fonte](assets/telas/cravelha-painel-computador.webp "O painel, com o total recebido, as suspeitas e uma corda por fonte.")

![Cravelha, no computador: uma suspeita aberta, com a conta e o texto para a associação](assets/telas/cravelha-lacuna-aberta-computador.webp "Uma suspeita aberta, com a conta e o texto para a associação.")

![Cravelha, no computador: a conferência de um extrato antes de gravar](assets/telas/cravelha-importacao-computador.webp "A conferência de um extrato antes de gravar.")

![Cravelha, no computador: títulos parecidos, à espera de uma decisão](assets/telas/cravelha-nomes-computador.webp "Títulos parecidos, à espera de uma decisão.")

![Cravelha, no celular: a página de entrada no celular](assets/telas/cravelha-landing-celular.webp "A página de entrada no celular.")

![Cravelha, no celular: o painel, com o total recebido, as suspeitas e uma corda por fonte](assets/telas/cravelha-painel-celular.webp "No celular: o painel, com o total recebido, as suspeitas e uma corda por fonte.")

![Cravelha, no celular: a lista de suspeitas](assets/telas/cravelha-lacunas-celular.webp "A lista de suspeitas.")

## > Como funciona por dentro

| Item | O que é usado |
| --- | --- |
| Linguagens | TypeScript, CSS e HTML |
| Framework | React 19, com Vite 8 |
| Bibliotecas relevantes | idb (banco do navegador), PapaParse (CSV e TSV), read-excel-file (Excel), Zod (validação da cópia de segurança), Lucide (ícones) |
| Banco de dados | IndexedDB, dentro do navegador |
| APIs e integrações | nenhuma. ONErpm, DistroKid e Ecad entram só como arquivo, e nenhum formato foi conferido com um arquivo real |
| Infraestrutura | nenhum servidor. GitHub Actions roda os testes |
| Autenticação | não existe, porque não há conta |
| Armazenamento | IndexedDB para os dados, localStorage para o tema, sessionStorage para lembrar a demonstração |
| Inteligência artificial no produto | nenhuma. As suspeitas saem de regras fixas |
| Testes | Vitest e Playwright; Biome confere o estilo do código |
| Distribuição | arquivos estáticos, ou uma página HTML única com a demonstração. Não houve deploy |

**Como a arquitetura funciona.** As regras ficam em `src/dominio`, sem interface e com o dia de hoje recebido por parâmetro, para poder testar prazos em datas fixas. O caminho é: leitura do arquivo, importação, conciliação de nomes, busca de lacunas e painel. As telas só mostram o resultado. O dinheiro é guardado como número inteiro, em centésimos de milionésimo da moeda, porque distribuidoras pagam frações de centavo.

**Em linguagem simples.** Pense em uma pasta com extratos de vários bancos, cada um com um formato. O Cravelha primeiro traduz todos para a mesma tabela. Depois decide quais linhas falam da mesma música e pergunta quando não tem certeza. Por fim, abre o calendário de pagamentos e procura os espaços vazios: "esta música recebeu três vezes seguidas aqui, e agora nada". Tudo isso acontece no computador da pessoa, como em um programa instalado, sem enviar os arquivos.

## > Bastidores: bugs, desvios e decisões

**Quem fez o quê.** Lurzzo definiu o experimento, as regras e as levas de projetos, e pediu o redesign, as landing pages e este material. Agentes de IA fizeram a pesquisa, o plano, o código, as revisões e o merge. Lurzzo autorizou os agentes a aprovar as próprias especificações e a fazer o merge; a frase está registrada no plano.

**Como começou.** Com pesquisa, não com código. O primeiro commit traz a pesquisa e o plano, e o código só aparece no terceiro. Entre os dois, outro agente recebeu o plano com a tarefa de quebrá-lo. Ele apontou 4 problemas críticos e 7 altos. Dois deles: músicas com o mesmo nome viravam uma só, e o Safari pode apagar os dados de um site sem uso por 7 dias.

**Principais desafios**

- **Calendários que não concordam.** UBC, Abramus e o regulamento descrevem a captação do streaming de formas diferentes. O app trata esse cruzamento como indício e não dá valor a ele.
- **Formatos sem amostra.** Sem arquivos reais, o leitor foi feito para aceitar qualquer planilha, com a pessoa indicando as colunas.
- **Não acusar por engano.** Rádio, música ao vivo e outras rubricas são pagas por amostragem. Nelas, uma ausência pode ser normal, e o app não estima valor.

**Bugs interessantes.** A revisão independente do PR 1 confirmou 13 erros, todos corrigidos antes do merge. Quatro que rendem história:

- Uma música chamada "Total Eclipse" era descartada como se fosse a linha de total do extrato.
- Aspas no começo de um título faziam o leitor engolir as linhas seguintes: a soma dava 1 em vez de 15.
- O Excel guarda 50% como 0,5. O app lia 0,5% e estimava R$ 9.900,00 a receber sobre um pagamento de R$ 100,00.
- "Não liberado" e "Não pago" contavam como dinheiro recebido.

**O bug que só apareceu depois.** O PR 3, da landing page, passou nos testes e foi para a `main`. A mesma suíte rodou de novo na `main` e falhou, menos de dois minutos depois. O agente já tinha dado o trabalho por concluído e não viu. A falha só foi notada ao levantar o histórico para este texto.

Parecia um teste instável, porque o código era o mesmo. As duas primeiras tentativas de reproduzir não deram em nada. A terceira, que travava a página logo depois da gravação, perdeu o extrato em todas as vezes (o teste de regressão falha em 8 de 8 sem a correção): quem recarregasse logo após gravar, em um computador lento, podia perder o arquivo. O navegador só confirmava a gravação depois de responder à página. A correção é uma linha, que manda o navegador confirmar a gravação na hora.

**Soluções descartadas,** com o motivo registrado no plano:

- Ler PDF: sem layout publicado nem amostra, seria chute.
- Entrar no portal da associação: exige a senha do titular.
- Buscar o câmbio na internet: quebraria a regra de não abrir conexões.
- Guardar os dados em localStorage: o limite de 5 MB não comporta um catálogo.
- Mostrar uma soma única do que falta: misturaria valor do extrato com estimativa.

**Decisões que mudaram o rumo**

- Rodar tudo no navegador. Extrato é dado financeiro, e a promessa de que nada sai pode ser conferida na própria página.
- O tema escuro estava fora do escopo. Entrou no PR 2, depois que Lurzzo considerou fracos os designs dos apps e aprovou um padrão único para todos.
- O pedido era que a landing levasse ao login. O Cravelha não tem login, então a página explica o motivo e o botão abre o app.

**Uma solução criativa.** O painel é uma tablatura: cada fonte é uma corda, cada pagamento é uma nota e o que falta aparece vazado. Na landing, ela toca. As seis cordas estão em sol aberto, uma afinação em que qualquer combinação soa afinada, e o som é gerado na página pelo algoritmo de Karplus e Strong. No mês sem pagamento, a corda da TV aberta fica muda. Nenhuma pessoa ouviu o som até a escrita deste texto; os testes conferem só o comportamento da página.

**Maiores aprendizados**

- Revisão com sonda vale mais do que leitura. Os 13 erros vieram de entradas inventadas para quebrar o código, e a suíte que o autor escreveu passava.
- "Teste instável" era um defeito do produto.
- Verde no PR não encerra o trabalho. É preciso olhar a `main` depois do merge.
- Um teste de regressão precisa falhar sem a correção. A primeira versão do teste do PR 4 passava com e sem ela, e foi refeita.

**Como os agentes participaram, e se colaboraram.** Um agente principal escreveu quase tudo. Quatro agentes auxiliares, sem participar da autoria, fizeram trabalhos separados: quebrar o plano, revisar o código, criticar o visual do PR 2 (12 problemas, 10 corrigidos) e criticar a landing (9 problemas, 9 corrigidos). Um agente coordenador repassou os pedidos de Lurzzo. O modelo foi o Claude Opus 5.6. Um commit é assinado pelo Claude Fable 5.2, durante uma troca de modelo pedida por Lurzzo.

**O que poderia ter sido diferente**

- Conseguir extratos reais, com autorização, antes de escrever o leitor.
- Conferir a `main` depois de cada merge.
- Mostrar o app a um compositor. Não há registro de teste com usuário.

## > Os números da construção

| Métrica | Valor |
| --- | --- |
| Commits | 16, dos quais 4 merges |
| Pull requests com merge | 4 |
| Código do app | 38 arquivos, 8.840 linhas (8.426 sem as linhas em branco) |
| Testes | 9 arquivos, 1.463 linhas (1.347 sem as em branco) |
| Testes de unidade | 187 passaram, 0 falharam |
| Testes de ponta a ponta | 28 passaram, 0 falharam |
| Intervalo entre o primeiro e o último commit | 3 h 31 min, de 01:30 a 05:01 UTC de 25/12/2026 |
| Tamanho do JavaScript e do CSS | 542 kB sem compressão |
| Leitura e análise dos 17 arquivos fictícios (460 linhas) | mediana de 25 ms em 20 execuções, máximo de 71 ms |
| Maior elemento da landing na tela (LCP) | 144 a 168 ms em 5 aberturas |

As contagens de linhas incluem comentários. Ficam de fora dependências, lockfile, exemplos, imagens, Markdown, configuração e o script que gera os exemplos. O arquivo dos dados fictícios entra na conta.

O intervalo entre commits é tempo de calendário, não horas trabalhadas. As medidas de desempenho valem para aquela máquina e não representam um celular nem uma conexão real.

**Tokens,** registrados até cerca de 04:54 UTC de 25/12/2026. Cobrem construção, redesign e landing, e não incluem o PR 4 nem este material:

| Entrada sem cache | Saída | Escrita em cache | Leitura de cache | Total |
| ---: | ---: | ---: | ---: | ---: |
| 444.662 | 419.769 | 1.790.731 | 28.313.377 | 30.968.539 |

Cerca de 91% do total é leitura de cache, isto é, o mesmo contexto relido a cada passo. Para falar do que foi gerado, use a saída: 419.769 tokens. A sessão registra um custo de US$ 30,18. Isso não é fatura nem dinheiro gasto, porque o trabalho rodou em um plano de assinatura. Não está confirmado se o registro inclui todos os agentes auxiliares.

**Custos operacionais:** não há servidor em uso, e o app não foi publicado. O custo de hospedagem não está documentado.

## > O que está pronto e o que falta

**Implementado e verificado** (por teste que rodou)

- Importar, conferir, gravar e remover extratos, sem somar repetidos.
- Indicar as colunas de um formato novo uma vez só.
- Ligar nomes, com desfazer.
- Painel, obras, lacunas, texto de contestação e registro de protocolo.
- Cópia de segurança, restauração e exclusão total.
- Demonstração separada dos dados reais.
- Bloqueio de conexões de rede na página publicada.
- Temas, navegação por teclado no fluxo de importação e ausência de rolagem lateral nas telas testadas, em 1440 e 390 px.
- Landing page, da abertura à entrada do app.

**Implementado, mas não verificado**

- Leitura de arquivos reais da ONErpm, da DistroKid e das associações.
- Correspondência entre as regras do app e o texto oficial do regulamento, que foi lido por extração automática do PDF.
- O som da tablatura, que nenhuma pessoa ouviu.
- Uso em Safari, Firefox e celulares físicos. Os testes rodam só no Chromium.
- Utilidade para compositores de verdade.

**Em desenvolvimento:** nada em aberto na data deste documento.

**Planejado:** não há roteiro documentado.

**O que falta para uso público**

1. Testar com extratos reais e ajustar os leitores.
2. Conferir prazos e artigos no regulamento oficial, de preferência com alguém do setor.
3. Mostrar o app a compositores e rever os limites que geram suspeitas.
4. Testar em outros navegadores e em celulares.
5. Publicar em um domínio só do Cravelha, porque outra página no mesmo endereço conseguiria ler os dados.
6. Resolver as notas menores da revisão que seguem abertas.

**Limitações atuais**

- Nenhum extrato real foi testado. O layout do demonstrativo das associações não é publicado.
- Não lê PDF nem entra em portais. A pessoa baixa os arquivos.
- Lacuna é suspeita. Os limites de 3 distribuições seguidas e 10.000 execuções foram escolhidos pelo projeto.
- Os dados vivem em um navegador só, e limpar o navegador apaga tudo. O app lembra de baixar uma cópia.
- Não há aplicativo publicado na internet.
