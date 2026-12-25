---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: "Amanhã 5 guaraná 2l", e o guaraná sumiu
---

O bar pede pelo WhatsApp do jeito que fala. Alguém na distribuidora lê, adivinha se "3 fardos" é de garrafa ou de lata e digita tudo de novo no sistema de gestão, o ERP. O Almude separa a mensagem em itens, recados e dúvidas, compara com o que aquele cliente costuma comprar e monta o pedido para uma pessoa conferir.

A promessa central era que nada da mensagem sumisse. O plano dizia isso e os 74 testes da época passavam.

![Mensagem de pedido com trechos grifados e, ao lado, os itens que o Almude reconheceu](assets/telas/almude.webp "A mensagem fica grifada, e só o que está em dúvida vira pergunta.")

## O teste de quem não escreveu o código

Aí um agente de fora escreveu "amanhã 5 guaraná 2l". O leitor viu "amanhã", concluiu que era um recado de entrega e engoliu o resto da linha. O pedido foi adiante sem o guaraná e sem nenhuma pendência.

A mesma revisão achou outras pérolas. "2-3 caixas" virava 3 caixas, porque o traço parecia numeração de lista. E quem pedia sal podia receber salsicha, porque o começo da palavra valia como a palavra inteira. Foram 12 defeitos, e cinco deles quebravam justamente a promessa de que nada some.

Outra lição ficou no envio: quando a resposta do ERP se perde, "não sei se gravou" precisa ser um resultado próprio. Tratar isso como erro comum é o caminho para o pedido em dobro.

## O que continua em aberto

O ERP, o envio pelo WhatsApp e a transcrição de áudio e foto são simulados. A leitura usa regras escritas à mão, e não há taxa de acerto com mensagens reais.

## Tudo sobre o Almude

O material completo está aqui embaixo. Abra só o que interessar.

## > O problema e quem já tentou resolver

**Qual problema resolve?** A redigitação de pedidos informais, e o erro de item, quantidade ou unidade que ela traz.

**Quem enfrenta?** O conferente ou vendedor interno da distribuidora, que lê e digita; o dono, que paga a entrega errada; e o mercadinho, que recebe fardo no lugar de caixa. Esse retrato vem de pesquisa em fontes públicas. Nenhum distribuidor foi entrevistado.

**Como costuma ser resolvido hoje?** Alguém lê a conversa e digita no ERP. A DistribuiFlow, que vende para esse público, descreve o processo assim: "cada redigitação é uma chance de erro de item, quantidade ou unidade". Também há produtos no mercado: Choco e burnt, de fora do Brasil, e Zydon e DistribuiFlow, daqui. A comparação foi feita só com o que as páginas deles publicam.

**Que limitações motivaram a solução?** Nas páginas lidas, quase todos falavam de vender mais. A da Choco não dizia como o sistema decide o que é exceção, e a da Zydon não tratava de conversão de fardo e caixa nem de conferência antes de lançar. O recorte escolhido foi a mesa de quem confere: mostrar o que foi lido, o que não foi e por quê.

**Origem da ideia.** É a ideia 1 do "Mapa de startups" de Lurzzo, uma lista com 50 ideias ("Pedidos de WhatsApp direto no ERP"). O nome, o recorte e o visual foram escolhas do agente, dentro da liberdade que Lurzzo deu. Almude é uma medida antiga de mercado.

## > Um exemplo de uso, passo a passo

Com a distribuidora fictícia "Serra Azul", refeito para este material:

> Bom dia! Me vê 10 cx de pilsen, 6 refri 2l, 3 fardo de guarana e aquele arroz de sempre uns 4 fd. Não manda a cerveja sem alcool igual da outra vez. Entrega amanhã cedo pfv

O Almude dá três itens como certos e diz por quê. A pilsen, por exemplo, tem dois produtos com esse nome, e o cliente só compra um deles. O guaraná fica em dúvida entre garrafa e lata. A frase da cerveja sem álcool fica marcada como não entendida. A entrega vai junto como recado. O conferente toca em "lata", toca em "Já vi, não é item" e lança. São duas decisões, sem digitar. Passados os 8 segundos, o ERP simulado devolve o número 48209.

## > Tudo o que ele faz

**Público-alvo.** Distribuidoras de alimentos e bebidas que já têm um ERP e recebem pedidos pelo WhatsApp.

**Casos de uso**

- Ler um pedido em texto corrido, com ou sem vírgula, com número por extenso ou abreviação.
- Ler um PDF com texto.
- Ouvir o áudio ou ver a foto ao lado do campo de transcrição.
- Perguntar ao cliente sobre um item em dúvida.
- Deixar o pedido simples de um cliente de confiança ir sozinho, até um teto de valor.
- Conferir o que a equipe ensinou ao sistema sobre cada cliente.

**Jornada principal**

1. A dona cria a conta, convida a equipe e importa três planilhas: produtos, clientes e pedidos antigos.
2. A mensagem chega e aparece na fila já lida.
3. O conferente abre o pedido e resolve as dúvidas, em geral com um toque.
4. Lança. Durante 8 segundos ainda dá para desfazer.
5. O número do ERP volta para o pedido, com a resposta ao cliente já escrita.

**Funcionalidades centrais**

- Mensagem marcada: cada pedaço do texto com o destino que teve.
- Certeza com motivo, pelo catálogo ou pelo histórico do cliente.
- Dúvida com as respostas prontas.
- Bloqueio do lançamento enquanto houver pendência.
- Envio ao ERP com chave única, novas tentativas e consulta antes de repetir.

**Funcionalidades secundárias**

- Apelidos por cliente, que só viram certeza depois de confirmados em 2 pedidos.
- Lançamento direto, liberado cliente a cliente, com teto.
- Três papéis (dono, conferente e consulta) e convite por link.
- Trilha do que aconteceu com cada pedido e exportação em CSV.
- Temas claro e escuro, e uso no celular.
- Landing page em que o visitante escreve um pedido e vê a leitura acontecer.

**Diferenciais observáveis**

- A tela mostra o que **não** foi entendido, com o mesmo destaque do que foi.
- Cada embalagem é desenhada com uma bolinha por unidade: um fardo de 6 e uma caixa de 24 não se confundem.
- Frase negativa não vira item: "Não manda o café" segura o lançamento até alguém olhar.
- A leitura da landing usa as mesmas regras do produto, não uma imagem.

## > Mais telas

![Almude, no computador: o leitor da página de entrada, com as dúvidas resolvidas e o pedido pronto](assets/telas/almude-leitor-resolvido-computador.webp "O leitor da página de entrada, com as dúvidas resolvidas e o pedido pronto.")

![Almude, no celular: a página de entrada no celular](assets/telas/almude-landing-celular.webp "A página de entrada no celular.")

## > Como funciona por dentro

| Ponto | O que é usado |
| --- | --- |
| Linguagens | TypeScript 7, CSS e SQL |
| Frameworks | Hono 5 na API, React 19 nas telas, Vite 8 na construção |
| Bibliotecas relevantes | `unpdf` (texto de PDF), `@noble/hashes` (senhas e hashes), `lucide-react` (ícones), `sql.js` (banco dentro da demonstração), `@google/design.md` (verificador do documento de design) |
| Testes e qualidade | Vitest 5, Playwright 1.63 e Biome |
| Banco de dados | SQLite, pelo módulo que já vem no Node 22 |
| APIs e integrações | Webhook no formato da Cloud API do WhatsApp, com assinatura conferida, nunca ligado a uma conta real. ERP e envio de mensagem atrás de interfaces, com versões simuladas |
| Infraestrutura | Um processo Node, que serve a API e as telas. Nada foi implantado |
| Autenticação | E-mail e senha. A senha é guardada com scrypt; a sessão fica em cookie `HttpOnly` por 30 dias, e o banco guarda só o hash do token. Muitas tentativas erradas exigem 15 minutos de espera |
| Armazenamento | Um arquivo SQLite, incluindo os arquivos recebidos |
| Inteligência artificial no produto | Nenhuma. A leitura é por regras, e a tela diz isso. Agentes de IA construíram o sistema, mas não rodam dentro dele |

**Como as partes se ligam.** `src/dominio` tem as regras de leitura e casamento com o catálogo, sem banco nem rede. `src/api` guarda, confere e lança. `src/web` só mostra. A API não conhece o ERP nem o WhatsApp: fala com quatro peças trocáveis (`Banco`, `Erp`, `Mensageiro` e `Transcritor`). Por isso a demonstração roda a mesma API dentro da aba do navegador, sem servidor.

**Distribuição e deployment.** Não há deploy, por decisão de Lurzzo nesta fase. A demonstração é um único arquivo HTML de 3,67 MB, gerado por `npm run demo`.

**Como funciona por dentro, em linguagem simples.** Imagine um conferente muito metódico:

1. Ele recebe a mensagem e corta o texto em pedaços, sem deixar letra de fora.
2. Em cada pedaço procura quantidade, embalagem e produto. "Dez caixas de pilsen", "pilsen 10 cx" e "10cx pilsen" dão no mesmo.
3. Procura o produto no catálogo. Se acha dois, olha as compras do cliente. Se ele comprou só um dos dois, e ao menos 3 vezes, está resolvido, e o motivo é anotado. Se não, vira pergunta.
4. Desconfia do que foge do costume. Se o cliente leva 100 unidades e a mensagem pede 960, ele pergunta.
5. Com tudo resolvido, manda ao ERP com um número de protocolo. Se a resposta não volta, antes de mandar de novo ele pergunta ao ERP: "o protocolo tal já está aí?".

## > Bastidores: bugs, desvios e decisões

### Como começou

Lurzzo desenhou um experimento: agentes de IA construindo, em paralelo, projetos do seu mapa de ideias, com pesquisa, especificação, código, revisão e merge feitos pelos próprios agentes. Definiu as regras, as levas e o nível de exigência. O Almude saiu na sexta leva, com o pedido "seja criterioso com eles imagine SAAS reais... e faça o design.md verdadeiro".

O agente começou pela pesquisa e pelo plano, não pelo código. O primeiro commit é das 01:45, e o primeiro com código do produto, das 02:01.

### Principais desafios

**Decidir quando ter certeza.** "6 refri 2l" pode ser seis garrafas ou seis fardos. A primeira versão do plano aceitava a única embalagem do produto como certa. A regra final só aceita com histórico compatível ou se o produto sai apenas em unidade.

**Não lançar duas vezes.** Quando a resposta do ERP se perde, não dá para saber se ele gravou. A interface separa "recusou", "está fora do ar", "não sei" e "já existe", e só então decide. A revisão rodou três varreduras juntas com resposta perdida, e ficou um só pedido no ERP simulado.

**Não deixar nada sumir.** Foi a promessa central, e também a que mais falhou na revisão, como se vê a seguir.

### Bugs interessantes

- **"Amanhã 5 guaraná 2l" sumia.** O leitor via "amanhã", entendia que era um recado de entrega e engolia o resto da linha. O pedido ficava sem pendência, sem o guaraná, e ia para o ERP.
- **"O de sempre e mais 5 cx pilsen" perdia a cerveja.** O leitor reconhecia "o de sempre" e parava de ler.
- **"2-3 cx pilsen" virava 3 caixas.** O traço parecia numeração de lista. Com o lançamento direto ligado, o pedido foi sozinho ao ERP com 3 caixas.
- **Pedir sal trazia salsicha.** O começo da palavra contava como a palavra inteira.
- **Um número gigante derrubava o recebimento.** Uma chave de nota fiscal colada na mensagem não cabia na coluna de quantidade, e a mensagem nem era gravada.
- **A dúvida ficava ilegível no tema escuro.** Uma regra de CSS fora das camadas vencia a cor certa, com contraste de 1,95 para 1. O mínimo adotado é 4,5.
- **O botão Voltar ficou preso.** Depois do login, voltar levava à tela de entrada, que mandava de novo para a fila.
- **O login da demonstração não respondia em um quadro isolado.** O navegador bloqueava o formulário quando a página rodava em um quadro sem essa permissão. Apareceu em uma conferência feita entre o commit de correção e a abertura do PR.

Os 12 achados da primeira revisão e os 2 da segunda foram corrigidos e viraram teste.

### Soluções descartadas

| Alternativa | Por que saiu |
| --- | --- |
| Chave nova a cada tentativa de envio | uma resposta perdida viraria pedido em dobro |
| Reconhecer mensagem repetida por texto e hora | dois pedidos iguais de verdade virariam um |
| Juntar mensagens por intervalo de tempo | a segunda mensagem do mesmo pedido cairia em outro |
| ERP responder só "deu certo" ou "deu erro" | não separa "não gravou" de "não sei" |
| Cadastrar o número do WhatsApp na tela | qualquer conta tomaria o número de outra empresa |
| Enviar preço ao ERP | o preço é do ERP, e mandar um valor velho seria erro do Almude |

### Decisões que mudaram o rumo

1. **Tentar quebrar o plano antes de programar.** Outro agente recebeu o plano só para achar furos. Vieram 5 críticos e 9 graves, e todos mudaram o plano. Entre eles: o que fazer quando o cliente manda outra mensagem durante os 8 segundos, e como sair de um envio com o ERP fora do ar.
2. **Assumir que a leitura é por regras.** Sem chave de IA, o plano preferiu dar o nome certo a simular uma inteligência.
3. **O redesign.** Lurzzo achou fracos os designs dos apps e aprovou um padrão comum, com marca própria para cada produto. O Almude foi ajustado antes do primeiro merge.
4. **A landing como produto.** Lurzzo pediu uma landing única para cada app. Em vez de uma ilustração, a página ganhou o próprio leitor.

### Uma solução criativa

A landing deixa a pessoa escrever um pedido e vê-lo ser lido na hora. O campo de texto é transparente e fica sobre uma cópia marcada da mesma mensagem, letra sobre letra. Assim, a pessoa edita um texto comum e vê os grifos mudarem. A segunda revisão ainda pegou uma diferença: a página dizia "Pronto para o ERP" em um caso que o produto segura. A pergunta passou a vir da mesma função nos dois lugares.

### Como os agentes de IA participaram

- Um agente principal fez pesquisa, plano, código, testes, telas, correções, PRs e merges, com a autorização prévia de Lurzzo.
- Outros agentes, sem participar da construção, fizeram uma rodada de quebra do plano, duas revisões de comportamento e duas críticas visuais.
- Um agente coordenador repassou os pedidos de Lurzzo e as regras comuns aos 22 apps.
- Lurzzo não escreveu código. Definiu o experimento e as regras, criticou o design e pediu a landing.

Houve colaboração e atrito. O trabalho parou por cerca de uma hora, das 02:10 às 03:11, por limite de uso da conta. A sessão trocou de modelo duas vezes: começou no Claude Opus 5.6, passou pouco mais de dez minutos no Fable 5.2 e voltou ao Opus. Às 03:29, outro limite derrubou os dois agentes de revisão, que foram relançados.

### Maiores aprendizados

- **Quem escreveu não enxerga o próprio furo.** Os 74 testes do momento passavam quando a revisão achou 12 defeitos.
- **A regra mais importante merece o ataque mais duro.** Cinco dos 12 defeitos quebravam a promessa de que nada some.
- **Texto informal castiga atalhos.** "Amanhã", um traço e o começo de uma palavra pareciam detalhes e viraram pedido errado.
- **Testar no lugar onde vai rodar.** O login passava no navegador normal e falhava no quadro isolado.

### O que poderia ter sido diferente

Esta é uma leitura feita agora, a partir do histórico:

- Ouvir uma distribuidora antes de fixar limites e regras. A pesquisa ficou só em fontes públicas.
- Juntar mensagens reais, com permissão, para medir a leitura. Hoje não há taxa de acerto confiável.
- Fazer commits menores. Leitura, API e envio entraram em um só commit, com 9.104 linhas adicionadas, contando o arquivo de versões das dependências.
- Definir o padrão de design antes das telas, e não depois.
- Ligar uma integração contínua. Os testes rodaram só no ambiente do agente.

## > Os números da construção

| Métrica | Valor |
| --- | ---: |
| Commits | 18, dos quais 2 são merges |
| Pull requests | 2, os dois com merge |
| Arquivos de código do app | 59 |
| Linhas de código do app | 10.178 (10.508 com linhas em branco) |
| Arquivos de teste | 13 |
| Linhas de teste | 1.899 (1.959 com linhas em branco) |
| Testes de regra, API e design | 88 de 88 passaram |
| Testes no navegador | 12 de 12 passaram: 6 cenários em 2 tamanhos de tela |
| Tipos e estilo de código | sem erro |
| Documento de design | 0 erros e 0 avisos |
| Critérios de aceite no plano | 47 |

**Critério das linhas.** Comentários contam. Ficam de fora dependências, arquivos gerados, dados de exemplo, configuração, imagens e textos.

**Tempo.** Do primeiro commit (01:45:31) ao último (04:09:16) há 2 horas, 23 minutos e 45 segundos de calendário. Isso não é tempo de trabalho: inclui uma pausa de cerca de uma hora por limite de uso, e não inclui a pesquisa anterior ao primeiro commit.

**Desempenho.** Só a leitura foi medida, no ambiente do agente e em Node: mediana abaixo de 0,2 milissegundo por mensagem, em 2.000 repetições de cada um dos três exemplos da landing, com 55 a 120 letras. É uma medida de laboratório, com 24 produtos no catálogo. Carga, muitos usuários e catálogo grande: não medido.

**Tamanho.** O JavaScript principal tem 357 kB, ou 112 kB comprimido (`npm run build`). A demonstração em um arquivo tem 3,67 MB.

**Custos operacionais.** Não documentados: nada foi implantado, e nenhum serviço pago foi ligado.

**Tokens.** Registrados pela sessão até por volta de 04:54, antes deste material. Cobrem construção, redesign e landing.

| Entrada sem cache | Saída | Escrita em cache | Leitura de cache | Total | Custo registrado |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 215.065 | 527.999 | 2.341.741 | 32.168.821 | 35.253.626 | US$ 37,89 |

- Cerca de 91% do total é leitura de cache: o mesmo contexto relido a cada passo. Para falar de texto e código gerados, o número é o da saída, 527.999.
- O custo é um valor registrado pela sessão, não uma fatura. O trabalho rodou dentro de um plano de assinatura.
- Não está confirmado se a contagem inclui todos os agentes auxiliares, nem se acumula a sessão inteira depois de pausas. O registro também não separa por modelo.

**Outros números.** 12 defeitos achados na primeira revisão e 2 na segunda. 14 furos achados no plano antes de haver código.

**Um número que não deve ser usado como resultado.** A tela "Aprendizado" mostra 19 de 20 itens lidos certo de primeira. São pedidos de exemplo escritos pelo próprio agente.

## > O que está pronto e o que falta

### Implementado e verificado

Com teste que passou:

- Contas, papéis, convites e separação dos dados por empresa.
- Importação das três planilhas.
- Leitura de texto e de PDF, casamento com catálogo e histórico, e dúvidas.
- Conferência, bloqueio com pendência, desfazer e envio ao ERP simulado, com queda, recusa e resposta perdida.
- Apelidos e lançamento direto.
- Webhook do WhatsApp, com mensagens assinadas de teste.
- Landing, login e demonstração, em computador e celular, nos dois temas, com contraste medido.

### Implementado, mas não verificado

- Webhook com uma conta real da Meta.
- Qualidade da leitura com mensagens de clientes reais.
- Uso com muitos usuários, catálogo grande ou por vários dias.
- Situações que a revisão anotou sem sondar, como um PDF com páginas de texto e páginas só de imagem.

### Em desenvolvimento

- Nada em andamento neste commit.

### Planejado

Não há cronograma. A documentação prevê o encaixe de:

- um ERP real (Omie, Bling ou TOTVS);
- envio e download de mídia pelo WhatsApp;
- um serviço de transcrição de áudio e foto.

### O que falta para uso público

1. Uma conta na Meta e uma conta em um ERP, com as duas conexões escritas e testadas.
2. Um teste acompanhado com uma distribuidora, para medir acertos e ajustar limites.
3. Hospedagem, cópia de segurança, monitoramento e integração contínua.
4. Recuperação de senha por e-mail.
5. Termos de uso, política de privacidade e revisão da LGPD, porque o sistema guarda conversas e telefones.
6. Decidir sobre as notas em aberto das revisões. Uma delas: "n quero 5 cx pilsen" ainda cria o item, embora o "n" segure o lançamento.

**Limitações atuais**

- ERP, envio pelo WhatsApp e transcrição de áudio e foto são simulados.
- A leitura é por regras escritas à mão. Não há medida de acerto com mensagens reais.
- Não calcula preço por cliente, imposto nem crédito: isso fica no ERP.
- Troca ou cancelamento escritos pelo cliente nunca são aplicados sozinhos.
- Só vende por embalagem inteira. "2,5 kg" vira dúvida.
- Não há recuperação de senha por e-mail.
- Os limites (8 segundos, 3 compras, 48 horas) são palpites a ajustar com um cliente real.
