---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: R$ 50,00 por uma blusa que não foi vendida
---

Quem deixa roupa em um brechó para vender costuma receber a conta pronta e sem explicação. Na Entretela, o percentual, o limite de desconto e o prazo são combinados na entrada e aceitos por um link. Depois, a dona da peça vê o que vendeu, por quanto e de onde saiu o valor dela.

Calcular o repasse não seria novidade: a pesquisa achou pelo menos sete produtos que já fazem isso. A ideia virou outra, um acerto que se explica.

![Página de entrada da Entretela com um vestido vermelho a R$ 120,00 e a divisão entre a dona e a loja](assets/telas/entretela.webp "A página de entrada da Entretela. Arraste o preço do vestido e veja a parte de cada uma.")

## A dívida fantasma

A revisora fez uma sequência que parece improvável até acontecer em uma loja de verdade. Vendeu uma peça, fechou o acerto sem pagar, desfez a venda, registrou a diferença como recebida, cancelou o acerto e fechou de novo. O sistema mandou pagar R$ 50,00 por uma peça que já estava de volta na arara.

O pior é que as próprias telas sugeriam esse caminho. Cada passo funcionava sozinho, e o erro morava na sequência.

Outro achado mudou o jeito de aceitar pedidos. A loja pedia 30 dias a mais, trocava para 90, e o "Aceitar" da página antiga valia 90. Hoje a resposta leva junto o que a pessoa leu.

## O que continua em aberto

A Entretela não emite nota, não guarda fotos e não confirma Pix com o banco. Nenhum brechó foi ouvido, então falta saber se a loja pagaria por essa transparência ou se só quem deixa a roupa a valoriza.

## Tudo sobre a Entretela

O material completo está aqui embaixo. Abra só o que interessar.

## > O problema e quem já tentou resolver

**Qual problema resolve?** A consignante não sabe o que aconteceu com as próprias peças, e a loja gasta o dia do acerto explicando.

**Quem enfrenta?** Brechós que trabalham com consignação e as pessoas que deixam peças neles.

**Como se resolve hoje?** Com planilha, conversa de WhatsApp ou um dos sistemas de brechó que já existem no Brasil. A pesquisa encontrou Meu Brechó, 2Cabides, Susy, Brechó.App, BrechoPOS, 4Brick e Reuzee. Alguns já têm página ou extrato para a consignante.

**Quais limitações motivaram a solução?** As reclamações públicas que a pesquisa leu não eram de conta errada, e sim de falta de informação: peças devolvidas ou vendidas sem aviso, peças que nunca apareceram no sistema, repasse atrasado. São poucos casos, quase todos de uma rede grande. Eles mostram o tipo de conflito, não a frequência.

**Qual é a origem da ideia?** A ideia 49, "Gestão de brechó e consignação", do Mapa de startups de Lurzzo, que reúne 50 ideias. O mapa apontava como risco o tíquete baixo e o uso de planilha. A pesquisa deste projeto encontrou outro, maior: o mercado já tem vários sistemas. Foi isso que levou a aposta do cálculo para a transparência.

## > Um exemplo de uso, passo a passo

Rosa deixa um macacão de linho para vender por R$ 170,00. O combinado dá 60% para ela e aceita até 20% de desconto. O limite, então, é R$ 136,00.

Um cliente leva o macacão por R$ 120,00. Dividir esse valor daria R$ 72,00 para Rosa. Só que o preço passou do limite, e a conta usa R$ 136,00: Rosa recebe **R$ 81,60**, a loja fica com **R$ 38,40** e cobre R$ 16,00 de desconto que não estavam combinados. O caixa avisa isso antes de concluir. As pessoas e as peças são fictícias.

## > Tudo o que ele faz

**Público-alvo.** Brechós pequenos, com uma ou duas pessoas no balcão, e as consignantes deles. É uma definição de projeto, não o resultado de entrevistas.

**Casos de uso**

- Receber uma sacola, digitando as peças ou colando linhas de uma planilha.
- Vender pelo código, com leitor ou teclado.
- Fechar o acerto de uma pessoa e pagar por Pix ou em dinheiro.
- Remarcar peça parada sem furar o combinado.
- Pedir mais prazo, devolver, doar com autorização ou registrar perda.
- Do outro lado: aceitar o combinado, acompanhar as peças, responder a um pedido de prazo e contestar uma devolução.

**Jornada principal**

1. A loja registra as peças e o combinado, e cada peça ganha um código.
2. A consignante recebe o link, confere e aceita.
3. A peça é vendida pelo código e o preço sai dividido.
4. A loja fecha o acerto e paga com o QR do Pix.
5. A consignante vê no link o extrato e a marcação de pago.

**Funcionalidades centrais.** Entrada com aceite por link, venda por código, cálculo do repasse com limite de desconto, livro de lançamentos que só cresce, acerto com extrato e código Pix, link da consignante.

**Funcionalidades secundárias.** Etiquetas com QR para imprimir, tela "Hoje" com o que pede ação, sugestão de remarcação, mensagens prontas de WhatsApp, resumo do mês, tema claro e escuro, página de apresentação.

**Diferenciais observáveis**

- A mesma conta aparece para a loja e para a consignante.
- Até o limite combinado, os dois dividem o desconto. Abaixo dele, a loja cobre.
- Uma peça perdida vira valor a pagar, em vez de desaparecer do sistema.
- Doar exige autorização no aceite, sete dias desde ele e prazo vencido.
- O aceite guarda a versão exata do que a pessoa leu. Se o combinado mudou enquanto ela lia, o sistema recusa.

Não comparamos cada item com todos os concorrentes, então nenhum deles deve ser descrito como exclusivo.

## > Mais telas

![Entretela, no computador: quando o desconto passa do combinado, a parte da dona para de encolher](assets/telas/entretela-landing-abaixo-do-limite-computador.webp "Quando o desconto passa do combinado, a parte da dona para de encolher.")

![Entretela, no computador: a história do mesmo vestido, no balcão e no link da dona](assets/telas/entretela-landing-dois-lados-computador.webp "A história do mesmo vestido, no balcão e no link da dona.")

![Entretela, no computador: o dia da loja, com o que pede ação](assets/telas/entretela-hoje-computador.webp "O dia da loja, com o que pede ação.")

![Entretela, no computador: o caixa, com uma peça vendida abaixo do limite](assets/telas/entretela-vender-computador.webp "O caixa, com uma peça vendida abaixo do limite.")

![Entretela, no celular: a página de entrada no celular](assets/telas/entretela-landing-celular.webp "A página de entrada no celular.")

![Entretela, no celular: o dia da loja, com o que pede ação](assets/telas/entretela-hoje-celular.webp "No celular: o dia da loja, com o que pede ação.")

![Entretela, no celular: o caixa, com uma peça vendida abaixo do limite](assets/telas/entretela-vender-celular.webp "No celular: o caixa, com uma peça vendida abaixo do limite.")

![Entretela, no celular: o que a dona das peças vê no link](assets/telas/entretela-link-da-consignante-celular.webp "O que a dona das peças vê no link.")

## > Como funciona por dentro

| Item | O que é usado |
| --- | --- |
| Linguagens | TypeScript, CSS e SQL |
| Frameworks | Hono na API, React 19 na interface |
| Ferramentas | Vite, Vitest, Playwright, Biome |
| Bibliotecas | `@noble/hashes` (senha e tokens), `qrcode-generator`, `lucide-react`, `sql.js` (só na demonstração), fontes Anybody e Instrument Sans |
| Banco de dados | SQLite, pelo módulo nativo `node:sqlite` |
| APIs e integrações | Nenhuma API externa. O código Pix é montado no próprio app, e o WhatsApp abre por um link `wa.me` |
| Infraestrutura | Um processo Node 22.18 ou mais novo. CI no GitHub Actions |
| Autenticação | E-mail e senha com scrypt, sessão de 30 dias em cookie `httpOnly`, bloqueio na 11ª tentativa em 15 minutos. A consignante entra por um link com token de 160 bits |
| Armazenamento | Um arquivo SQLite. Não há upload de arquivos |
| Inteligência artificial no produto | Nenhuma. A IA participou da construção, não do funcionamento |

**Como a arquitetura funciona.** As regras puras, como repasse, datas, dinheiro e Pix, ficam em `src/dominio`. A API, em `src/api`, aplica as regras e grava em transações. A interface, em `src/web`, só mostra. A API não importa nada do Node: ela fala com uma interface pequena de banco, com quatro operações. Por isso a mesma API roda no servidor e dentro do navegador.

**Distribuição e deployment.** Nada foi colocado no ar. Há dois resultados de build: o app, servido pelo processo Node, e uma demonstração em um único arquivo HTML, com a API e o banco rodando na aba.

### Em linguagem acessível

Pense em um caderno em que ninguém usa borracha. Cada venda escreve uma linha: "vestido, R$ 100,00, 60%, deve R$ 60,00". Se a venda é desfeita, a linha antiga continua lá e entra outra, de sinal contrário. O saldo de uma pessoa é a soma das linhas dela que ainda não foram pagas.

Fechar o acerto é passar um traço embaixo dessas linhas e anotar o total. Como nada é apagado, um acerto já pago nunca muda. Se algo se desfaz depois, a diferença aparece no próximo. A loja e a consignante leem o mesmo caderno, cada uma com a sua parte.

## > Bastidores: bugs, desvios e decisões

**Quem fez o quê.** Lurzzo definiu o experimento, as regras, a escolha de fazer vários apps em paralelo e, depois, os pedidos de redesenho e de landing page. Também autorizou os agentes a aprovar a especificação e a fazer merge. Agentes de IA fizeram a pesquisa, a especificação, o código, os testes, as revisões e os merges.

### Como começou

Pela pesquisa, não pelo código. Ela mudou a tese: calcular o repasse "não diferencia ninguém", diz o documento de pesquisa, porque pelo menos sete produtos já existem. Daí saiu a frase que guiou o resto: "o acerto que se explica".

Depois veio um plano com critérios numerados e uma lista do que nunca pode acontecer: vender a mesma peça duas vezes, pagar duas vezes, mudar o combinado depois do aceite, doar sem autorização, peça sumir sem dívida.

### Principais desafios

- **Desfazer sem reescrever o passado.** Uma venda pode ser desfeita antes do acerto, depois do acerto fechado ou depois do Pix. Cada caso pede uma resposta diferente.
- **Dois lados mexendo na mesma coisa.** A loja pode mudar um pedido enquanto a consignante lê a versão antiga.
- **Mostrar funcionando sem servidor.** A demonstração precisava usar as regras reais, não uma imitação.

### Bugs interessantes

1. **A dívida de uma peça que não foi vendida.** A revisora independente vendeu uma peça, fechou o acerto sem pagar, desfez a venda, registrou a diferença como recebida, cancelou o acerto e fechou de novo. O sistema mandava pagar R$ 50,00 por uma peça que estava de volta na arara. Pior: as próprias telas sugeriam esse caminho. Corrigido.
2. **O sim para outra pergunta.** A loja pedia 30 dias a mais, a consignante abria o link, a loja trocava para 90, e o "Aceitar" da página antiga valia 90. Hoje a resposta leva os dias que a pessoa leu.
3. **A bolsa que voltou depois da assinatura.** Uma peça retirada antes do aceite podia voltar para dentro da entrada já aceita e até ser doada, sem a dona ter concordado.
4. **O leitor rápido demais.** Com a rede atrasada em 500 ms, a segunda leitura no caixa sumia sem aviso. A peça sairia da loja sem venda nem repasse. As leituras agora entram em fila.
5. **A seta que moveu a roupa.** No redesenho, uma regra de CSS feita para o ícone de seta pegava qualquer desenho da linha. O desenho da peça foi parar do outro lado e, pela regra, giraria de cabeça para baixo ao abrir a linha. O seletor passou a pegar só a seta, junto com os achados da crítica de design.

### Soluções descartadas

- **Guardar o saldo pronto na pessoa.** Não explica o total nem resiste a uma venda desfeita depois do pagamento.
- **Código da peça com as iniciais da dona.** Mostraria na etiqueta de quem é a roupa.
- **Impedir a venda dupla só na tela.** Dois caixas venderiam a mesma peça. A garantia ficou no banco.
- **Excluir peça cadastrada errado.** Virou "retirar", que deixa rastro.
- **O visual da primeira versão.** Usava azul de giz como cor de ação e uma arara de roupas na tela inicial. O redesenho tirou os dois.

### Decisões que mudaram o rumo

- Trocar a promessa de "calcula o repasse" por "explica o repasse", depois da pesquisa.
- Reescrever partes do plano antes do código. Uma rodada dedicada a quebrar o plano achou três problemas críticos e seis altos, e todos mudaram o texto.
- Refazer a interface depois que Lurzzo achou os designs "bem fracos". O padrão novo valeu para todos os apps, com identidade própria em cada um.

### Uma solução criativa

A demonstração não simula o produto: ela **é** o produto. O arquivo HTML carrega um SQLite compilado para o navegador, e a interface chama a mesma API, sem rede. Os dados de exemplo também entram pela API, com o relógio recuado, em vez de irem direto para o banco. Assim o exemplo não pode ficar em um estado que as regras proíbem.

A landing page repete a ideia: o preço que a pessoa arrasta usa a função de repasse do app.

### Maiores aprendizados

- Uma suíte verde não bastou. A primeira versão tinha testes passando quando a revisão confirmou cinco problemas, e os piores estavam em sequências de ações, não em telas isoladas.
- Quando alguém responde a uma tela, vale guardar o que ela leu, não só o que ela clicou.
- Quem fez não enxerga o que fez. As duas críticas de design feitas por outro agente acharam defeitos que o autor deixou passar, como a conclusão da venda fora da tela no celular.
- Uma cor com um único significado orienta decisões. Quando o amarelo passou a ser só o dinheiro da consignante, até um vestido amarelo da tela de login teve de mudar.

### Como os agentes participaram

Um agente principal conduziu esta aplicação do começo ao fim. Outros três entraram sem ter escrito o que avaliavam:

| Papel | O que fez |
| --- | --- |
| Revisão do código | 17 telas em dois tamanhos e sondas na API. Cinco problemas confirmados |
| Crítica do redesenho | Olhou as telas em dois tamanhos e nos dois temas. O resumo lista 18 correções e 5 pontos mantidos de propósito |
| Crítica da landing | Conferiu também cada frase da página com o código |

Uma rodada de ataque ao plano também aconteceu, mas o repositório não registra quem a executou.

**Houve colaboração entre agentes?** Sim, em dois níveis. Dentro do app, entre o autor e os avaliadores. Entre apps, um agente coordenador distribuiu os projetos e repassou os pedidos de Lurzzo, e a Entretela reaproveitou a arquitetura da Véspera, outro app da mesma leva.

A maior parte rodou no Claude Opus 5.6. O início do redesenho rodou no Claude Fable 5.2, segundo a conversa de trabalho. Os commits não registram essa troca.

### O que poderia ter sido diferente

- **Falar com um brechó antes.** Nenhuma entrevista foi feita. A pergunta principal continua aberta: a loja paga por transparência ou só a consignante a valoriza?
- **Commits menores.** O plano tinha seis fatias, mas as regras de cinco delas entraram em um só commit e as telas em outro. O histórico conta menos do que poderia.
- **Crítica visual desde a primeira versão.** O redesenho veio depois do merge e refez boa parte da interface.
- **Segunda revisão do código.** As correções dos cinco problemas ganharam testes, mas não passaram por outra revisão independente.

## > Os números da construção

| Métrica | Valor |
| --- | ---: |
| Commits | 13, sendo 3 merges |
| Pull requests | 3, todos com merge |
| Arquivos de código do app | 56 |
| Linhas de código do app | 9.156 (8.793 sem linhas em branco) |
| Por tipo | 4.098 em `.tsx`, 2.716 em `.ts`, 2.342 em `.css` |
| Arquivos de teste | 11 |
| Linhas de teste | 1.079 (994 sem linhas em branco) |
| Testes de unidade e API | 118 de 118 passaram |
| Testes de navegador | 8 de 8 passaram |
| Tabelas no banco | 12 |
| JavaScript do app | 332,65 kB (104,06 kB com gzip) |
| CSS do app | 40,27 kB (8,83 kB com gzip) |
| Demonstração em um arquivo | 2.027 kB (786 kB com gzip) |

As linhas incluem comentários. Ficaram de fora dependências, lockfile, `tokens.css` (gerado), dados de exemplo, imagens, HTML e Markdown.

**Leia o 118 com cuidado.** 64 desses testes são de design, quase todos pares de cor medidos nos temas claro e escuro. Os outros 54 cobrem regras e API.

**Tempo.** O primeiro commit é de 01:06:00 e o último merge, de 04:03:44, no mesmo dia. O intervalo de calendário é de 2 h 57 min. Não são horas trabalhadas: a pesquisa começou antes do primeiro commit, e houve pausas entre as etapas.

**Desempenho.** Tempo de resposta da API no mesmo computador, com os dados de exemplo (20 peças), 200 chamadas em sequência depois de 20 de aquecimento, em Node 22.24:

| Rota | Mediana | Percentil 95 |
| --- | ---: | ---: |
| Hoje | 2,4 ms | 3,8 ms |
| Peças | 2,0 ms | 3,2 ms |
| Pessoas | 1,7 ms | 2,5 ms |

É uma medida local, sem rede e com poucos dados. Não prevê o uso real. A ferramenta de medição foi um script descartável, que não está no repositório.

**Tokens**, lidos no registro da sessão em 25/12/2026, por volta de 04:54, antes deste material:

| Tipo | Quantidade |
| --- | ---: |
| Entrada sem cache | 231.515 |
| Saída | 413.898 |
| Escrita em cache | 1.739.223 |
| Leitura de cache | 31.526.038 |
| Total | 33.910.674 |

- 93% do total é leitura de cache, isto é, o mesmo contexto relido a cada passo. Para falar do que foi gerado, use a linha **Saída**.
- A sessão registra um custo de US$ 31,64. **Não é uma fatura nem dinheiro gasto**: o trabalho rodou em um plano de assinatura.
- Não foi confirmado se o registro inclui todos os subagentes nem se soma a sessão inteira depois de pausas. O consumo não é separado por modelo.

**Custos operacionais.** Não documentados. O app nunca foi hospedado.

## > O que está pronto e o que falta

**Implementado e verificado** (por teste que rodou ou conferência registrada)

- Conta, login e isolamento entre lojas.
- Entrada de peças, inclusive colando da planilha, e aceite por link.
- Venda por código, também só com o teclado, e cálculo do repasse.
- Acerto, estorno, quitação e geração do código Pix, no formato.
- Prazo, devolução contestada, doação e perda.
- Link da consignante, sem mostrar dados de outra pessoa.
- Demonstração em um arquivo e landing até o login.
- Contraste calculado nos dois temas e ausência de rolagem lateral em 390 e 1440 px.

**Implementado, mas não verificado**

- Pagamento do QR do Pix por um banco real. O formato segue o manual do Banco Central, e nenhum pagamento foi feito.
- Leitor de código de barras ou QR físico. Foi testado com teclado simulado.
- Impressão das etiquetas em papel.
- Envio de mensagem em um WhatsApp real.
- Uso em Safari, Firefox e com leitor de tela.
- Funcionamento atrás de proxy, com HTTPS e com muitos dados.
- Troca de senha pela linha de comando, que não tem teste automático.

**Em desenvolvimento**

- Nada em aberto no repositório em 25/12/2026.

**Planejado**

- Foto da peça, citada no plano como "a primeira evolução". Não há data.

**O que falta para uso público**

1. Um advogado ler os termos do aceite, e um contador confirmar o que entra no faturamento.
2. Conversar com brechós e consignantes, e testar em um balcão de verdade.
3. Testar o Pix e o leitor com equipamento e banco reais.
4. Hospedar com HTTPS e cópia de segurança do banco. Hoje o arquivo SQLite é tudo que existe.
5. Recuperação de senha sem linha de comando e contas separadas para funcionários.
6. Política de privacidade. O app guarda nome, telefone e chave Pix, e o repositório não tem uma.

**Limitações atuais.** Não emite nota fiscal, não guarda fotos, não vende pela internet, não confirma Pix com o banco e não envia WhatsApp sozinha. Há um login por loja. O link da consignante abre sem senha: quem o tiver vê e responde.
