---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: Trancamos a porta, e a dívida saiu pela janela
---

Um escritório que vende shows precisa responder duas perguntas o tempo todo: essa data está livre? Quanto falta receber? O Bambolina acompanha cada noite, da reserva ao acerto da bilheteria. O contratante recebe um link, assina o contrato, copia o Pix e confere a divisão, sem criar conta.

A pesquisa derrubou logo a primeira ideia. Agenda de shows já existe até de graça. O que sobrou para fazer foi o caminho inteiro, com regras que impedem o erro em vez de só avisar.

![Página de entrada do Bambolina com o título Sábado não se vende duas vezes e um cartaz com o dia 16](assets/telas/bambolina.webp "A página de entrada do Bambolina. O sábado ainda está livre, e duas cidades querem.")

## O botão proibido e o caminho livre

Uma dessas regras dizia que o vendedor não pode cancelar um show confirmado, porque isso apagaria uma dívida. O botão foi bloqueado. Só que ele ainda podia editar as condições: trocava um cachê de R$ 10.000 por uma porcentagem sem parcelas, e o valor a receber ia a zero, com o contrato antigo ainda assinado.

Quem achou foi um agente revisor. A lição serve para qualquer sistema: escreva a regra como resultado proibido, não como ação bloqueada. "Vendedor não cancela show" deixa a janela aberta. "A dívida não diminui sem o dono" fecha as duas passagens.

## O que continua em aberto

O Pix não fala com banco nenhum, o contrato não passou por advogado e nenhum escritório foi ouvido. A aposta na divisão de bilheteria ainda precisa de alguém do ramo dizendo se faz sentido.

## Tudo sobre o Bambolina

O material completo está aqui embaixo. Abra só o que interessar.

## > O problema e quem já tentou resolver

**Qual problema resolve?** Datas, combinados e pagamentos ficam em lugares separados. A mesma noite pode ser prometida duas vezes, o acordo de boca não chega ao contrato e a conta da bilheteria é refeita à mão no fim da noite.

**Quem enfrenta?** O dono de um escritório que cuida de alguns artistas regionais, quem vende as datas e quem cobra. Do outro lado, o contratante.

**Como se resolve hoje?** Pela hipótese do projeto, com conversas e planilhas; nenhuma entrevista confirmou isso. Também há sistemas brasileiros de agenda de shows. A pesquisa leu cinco: bands, AnotaShow, OfficeBand, BandaPro e Linkshow. Os preços publicados iam de grátis a R$ 1.499,90 por mês.

**Quais limitações motivaram a solução?** Nas cinco páginas brasileiras lidas, nenhuma falava da conta da bilheteria. A que tratava de data repetida dizia que avisa, e nenhuma dizia que impede. Isso é o que as páginas públicas contam, não prova de que os produtos não façam.

A pesquisa também juntou casos públicos do tipo de conflito: uma empresa condenada depois que a banda se recusou a tocar por uma exigência que era só verbal, shows cancelados por falta de cachê e uma disputa sobre quanto devolver em um cancelamento. São exemplos, não uma medida de frequência. Não foi encontrado número público de datas vendidas duas vezes.

**Qual é a origem da ideia?** A ideia 21 do Mapa de startups de Lurzzo, que reúne 50 ideias. A referência de partida foi o Gigwell, plataforma americana de agendamento de artistas.

## > Um exemplo de uso, passo a passo

Está no escritório fictício que acompanha o app. A Banda Mormaço toca em Caruaru por uma garantia de R$ 30.000,00 ou 70% da bilheteria líquida, o que for maior. O contrato aceita descontar ECAD até 10% da bruta, taxa da bilheteria até 8% e segurança até R$ 3.500,00.

São vendidos 940 ingressos de pista a R$ 60,00 e 48 de mesa a R$ 150,00: **R$ 63.600,00**. O contratante informa R$ 6.000,00 de ECAD, R$ 4.800,00 de taxa e R$ 4.200,00 de segurança. A segurança passou do teto, então a conta usa R$ 3.500,00 e mostra o que foi pedido.

Sobram R$ 49.300,00 líquidos, e 70% disso são **R$ 34.510,00**, mais que a garantia. O contratante já tinha pago R$ 30.000,00. Ele aceita a conta pelo link, e os R$ 4.510,00 que faltam viram uma nova parcela. Com a segurança inteira, a parte do artista cairia R$ 490,00.

## > Tudo o que ele faz

**Público-alvo.** Escritórios que cuidam de alguns artistas regionais, com equipe pequena de vendas e financeiro. É uma definição de projeto, não o resultado de entrevistas.

**Casos de uso**

- Segurar uma noite para um contratante e pôr os outros pedidos na fila.
- Confirmar a venda e enviar o contrato por link.
- Ver quem deve, quanto e desde quando, e abrir a cobrança no WhatsApp.
- Dividir a bilheteria depois do show.
- Dar ao artista a agenda dele, sem mostrar valores.
- Do lado do contratante: assinar, pagar pelo Pix, avisar que pagou, aceitar ou contestar o acerto.

**Jornada principal**

1. Alguém pede uma data. A equipe reserva a noite, com prazo.
2. O contratante decide e a equipe confirma. A noite fecha para aquele artista.
3. O sistema escreve o contrato e o contratante assina pelo link.
4. As parcelas vencem, o contratante copia o Pix e o financeiro registra o que entrou.
5. Depois do show, o financeiro lança ingressos e descontos. O contratante aceita, e a diferença vira uma parcela.

**Funcionalidades centrais.** Mapa de noites por artista, fila de reservas, trava de data, contrato por versão com assinatura por link, parcelas com Pix copia e cola, contas a receber por contratante, acerto de bilheteria com teto de desconto.

**Funcionalidades secundárias.** Quatro papéis (dono, vendas, financeiro e artista), convites por link, bloqueio de datas, dois shows na mesma noite, cancelamento com valor final, estorno e devolução, histórico com autor, mensagem pronta de cobrança, tema claro e escuro, página de apresentação.

**Diferenciais observáveis**

- Dois pedidos simultâneos para a mesma noite entram em fila, e só um passa. Se algo escapar da API, o próprio banco de dados recusa a data dupla.
- O acerto usa os tetos do contrato. Desconto acima do limite só entra se alguém aceitar o excesso e escrever o motivo.
- O contratante assina e aceita exatamente o que leu. Se o texto ou a conta mudou enquanto ele lia, o sistema recusa.
- A noite vai das 6h às 6h. Um show à 0h30 de domingo pertence ao sábado.
- O artista vê a data, não o cachê. O servidor retira os valores antes de responder.

Eles são observáveis no app. Não foram comparados um a um com todos os concorrentes, então nenhum deve ser descrito como exclusivo.

## > Mais telas

![Bambolina, no computador: caruaru chegou primeiro. Mossoró fica na espera](assets/telas/bambolina-landing-recusa-computador.webp "Caruaru chegou primeiro. Mossoró fica na espera.")

![Bambolina, no computador: a conta da bilheteria, que muda conforme o visitante mexe nos valores](assets/telas/bambolina-landing-bilheteria-computador.webp "A conta da bilheteria, que muda conforme o visitante mexe nos valores.")

![Bambolina, no computador: o mapa das noites: vendido, reservado e livre, com uma linha por artista](assets/telas/bambolina-agenda-computador.webp "O mapa das noites: vendido, reservado e livre, com uma linha por artista.")

![Bambolina, no computador: um show por dentro, do combinado ao que falta receber](assets/telas/bambolina-show-computador.webp "Um show por dentro, do combinado ao que falta receber.")

![Bambolina, no computador: quem deve, quanto e desde quando](assets/telas/bambolina-receber-computador.webp "Quem deve, quanto e desde quando.")

![Bambolina, no computador: o acerto da bilheteria depois do show, com o teto de cada desconto](assets/telas/bambolina-acerto-computador.webp "O acerto da bilheteria depois do show, com o teto de cada desconto.")

![Bambolina, no computador: o que o contratante vê pelo link, com o Pix da parcela](assets/telas/bambolina-link-do-contratante-computador.webp "O que o contratante vê pelo link, com o Pix da parcela.")

![Bambolina, no celular: a página de entrada no celular](assets/telas/bambolina-landing-celular.webp "A página de entrada no celular.")

![Bambolina, no celular: caruaru chegou primeiro. Mossoró fica na espera](assets/telas/bambolina-landing-recusa-celular.webp "No celular: Caruaru chegou primeiro. Mossoró fica na espera.")

![Bambolina, no celular: a conta da bilheteria, que muda conforme o visitante mexe nos valores](assets/telas/bambolina-landing-bilheteria-celular.webp "No celular: a conta da bilheteria, que muda conforme o visitante mexe nos valores.")

![Bambolina, no celular: o mapa das noites: vendido, reservado e livre, com uma linha por artista](assets/telas/bambolina-agenda-celular.webp "No celular: o mapa das noites: vendido, reservado e livre, com uma linha por artista.")

![Bambolina, no celular: um show por dentro, do combinado ao que falta receber](assets/telas/bambolina-show-celular.webp "No celular: um show por dentro, do combinado ao que falta receber.")

![Bambolina, no celular: quem deve, quanto e desde quando](assets/telas/bambolina-receber-celular.webp "No celular: quem deve, quanto e desde quando.")

![Bambolina, no celular: o acerto da bilheteria depois do show, com o teto de cada desconto](assets/telas/bambolina-acerto-celular.webp "No celular: o acerto da bilheteria depois do show, com o teto de cada desconto.")

![Bambolina, no celular: o que o contratante vê pelo link, com o Pix da parcela](assets/telas/bambolina-link-do-contratante-celular.webp "No celular: o que o contratante vê pelo link, com o Pix da parcela.")

## > Como funciona por dentro

| Item | O que é usado |
| --- | --- |
| Linguagens | TypeScript, SQL e CSS |
| Frameworks | Hono 5 na API, React 19 na interface |
| Ferramentas | Vite, Vitest, Playwright, Biome e o verificador de guias de design do Google |
| Bibliotecas | `zod` (validação), `@noble/hashes` (senha e resumos), `qrcode-generator`, `lucide-react`, fontes Figtree e League Gothic |
| Banco de dados | PostgreSQL. Em produção, um servidor pelo pacote `pg`. Em desenvolvimento, testes e demonstração, o PGlite, um Postgres em WebAssembly |
| APIs e integrações | Nenhuma API externa. O código Pix é montado no app, e o WhatsApp abre por um link `wa.me` |
| Infraestrutura | Um processo Node 22.18 ou mais novo. Não há CI configurado no repositório |
| Autenticação | E-mail e senha com scrypt, sessão de 30 dias em cookie `httpOnly` e limite de tentativas. O contratante entra por um link com token de 128 bits |
| Armazenamento | Só o banco. Não há upload de arquivos |
| Inteligência artificial no produto | Nenhuma. A IA participou da construção, não do funcionamento |

**Como a arquitetura funciona.** As regras puras, como noite, contas, acerto, contrato e Pix, ficam em `src/dominio`. A API, em `src/api`, confere sessão e papel, aplica as regras e grava em transações. O esquema e as travas ficam em `src/banco`. A interface está em `src/web`.

Três garantias moram no banco, e não só no código:

- **Agenda.** A API trava a linha do artista e atende um pedido por vez. Como última barreira, uma restrição `EXCLUDE` impede dois períodos sobrepostos do mesmo artista.
- **Isolamento.** Cada transação carrega o escritório da sessão, e o Postgres só devolve linhas dele (Row Level Security).
- **Contrato.** Cada envio é uma versão nova. Um gatilho recusa mudar o texto ou o resumo criptográfico de uma versão gravada.

**Distribuição e deployment.** Nada foi colocado no ar. Há dois resultados de build: o app, servido pelo processo Node, e uma demonstração estática que leva a API e o Postgres para dentro do navegador. A demonstração existe como página privada.

### Em linguagem acessível

Imagine um caderno com uma linha por artista e uma coluna por noite. Reservar é escrever a lápis: outros nomes podem entrar na fila. Confirmar é colar um cartaz naquele quadrado, e o caderno não aceita um segundo cartaz por cima. Se dois vendedores tentam colar no mesmo segundo, quem decide é o caderno, não quem clicou.

O contrato é uma cópia do que foi combinado, com um lacre. Mudou o combinado, sai outra cópia, e a que foi assinada continua valendo até a nova ser assinada. Na hora da bilheteria, a conta lê os limites dessa cópia. Por isso ninguém precisa lembrar, às três da manhã, o que tinha sido aceito.

## > Bastidores: bugs, desvios e decisões

**Quem fez o quê.** Lurzzo definiu o experimento, as regras e as levas de projetos, pediu o redesenho e a landing page e autorizou os agentes a aprovar a especificação e a fazer merge. Agentes de IA fizeram a pesquisa, a especificação, o código, os testes, as revisões e os merges.

### Como começou

O pedido para esta leva foi ser criterioso e imaginar "SaaS reais". O trabalho começou pela pesquisa, e ela matou a ideia mais óbvia: "Fazer mais uma agenda seria fraco", diz o documento de pesquisa, porque agenda de shows já existe até de graça. A aposta passou a ser o caminho inteiro, com regras que impedem.

Depois veio um plano com 48 critérios numerados e uma lista do que nunca pode acontecer, como vender a mesma noite duas vezes, mudar um contrato assinado ou uma dívida sumir sem o dono decidir. Antes do código, uma rodada dedicada a quebrar o plano encontrou 3 problemas críticos e 9 altos. Entre eles: o link antigo continuava valendo depois de trocar o contratante, dava para assinar o contrato de um show cancelado e o vendedor podia apagar uma dívida cancelando o show.

### Principais desafios

- **Definir o que é "uma noite".** Show de madrugada pertence ao dia anterior, e em época de festa um artista faz dois na mesma noite. A regra precisava permitir a exceção sem abrir a porta para o erro.
- **Manter o assinado e o atual ao mesmo tempo.** As condições podem mudar depois da assinatura, mas a cobrança tem de seguir o que foi assinado.
- **Garantir no banco e ainda demonstrar sem servidor.** As travas dependem de recursos do Postgres, o que levou a um Postgres que também roda no navegador.

### Bugs interessantes

Os quatro primeiros foram achados pela revisão independente, com teste que reproduzia cada um, e corrigidos.

1. **A dívida que sumia sem cancelar nada.** O sistema proibia o vendedor de cancelar um show confirmado. Só que ele podia editar as condições: trocava o cachê de R$ 10.000 por uma porcentagem sem parcelas, e o valor a receber ia a zero, com o contrato de R$ 10.000 ainda assinado. A porta estava trancada, e a janela, aberta.
2. **O Pix do valor que ninguém assinou.** Com um contrato assinado de R$ 10.000, o dono mudava o cachê para R$ 20.000. Antes de qualquer assinatura nova, o contratante já via um Pix de R$ 20.000 ao lado do contrato de R$ 10.000.
3. **Meia hora que custava uma noite.** Um show das 5h às 6h30 invadia por 30 minutos a noite seguinte, que começa às 6h. O sistema então bloqueava aquela noite inteira, mesmo com mais de 15 horas entre os shows.
4. **O show encerrado antes de começar.** Um show marcado para 0h30 podia ter a bilheteria fechada à 0h05, porque o calendário já tinha virado o dia.
5. **O teste mais rápido que uma pessoa.** Na landing, o teste apertava Enter antes de a página levar o foco ao cartaz, e falhava só às vezes. Ele passou a esperar o foco e depois passou 10 vezes em 10.

### Soluções descartadas

- **Clone do Gigwell**, com relacionamento com clientes, turnê e site do artista. "É produto de anos."
- **Agenda simples com aviso de conflito.** Já existe de graça.
- **Só a calculadora de bilheteria.** Sozinha, ela não sabe o que foi combinado.
- **Consultar se a data está livre antes de gravar.** Dois pedidos juntos passam pela consulta. A garantia ficou no banco.
- **Filtrar por escritório em cada consulta.** "Basta esquecer um." O isolamento ficou no Postgres.
- **SQLite.** Não tem os dois recursos de que essas travas dependem.
- **Apagar um pagamento errado.** Virou estorno, que deixa rastro.

### Decisões que mudaram o rumo

- Trocar "agenda" por "da reserva ao acerto", depois da pesquisa.
- Deixar o dono abrir dois shows na mesma noite, com horário e tempo de estrada, em vez de proibir sempre.
- Aceitar confirmar sem contrato. A pendência fica visível, mas a venda não trava.
- Aplicar o padrão de design comum aos apps, que Lurzzo aprovou depois de achar os designs dos projetos fracos. Ele chegou aqui antes do primeiro merge.

### Uma solução criativa

A identidade visual saiu do lambe-lambe, o cartaz de rua. No mapa, uma reserva é um quadrado riscado e uma noite vendida é um cartaz chapado na cor do artista. O estado do negócio aparece antes de qualquer texto.

A landing usa a mesma ideia para demonstrar em vez de prometer. A pessoa vende um sábado para Caruaru, tenta vender para Mossoró e é recusada. Essa cena é encenada no navegador, sem banco. Já o contrato e a conta da bilheteria da página vêm das mesmas funções do app.

### Maiores aprendizados

- **Proibir um botão não protege uma regra.** A dívida podia sumir por dois caminhos: cancelar e editar. O plano fechou o primeiro, e a revisão achou o segundo. Vale perguntar o que não pode acontecer, e não qual ação bloquear.
- **O resumo criptográfico só protege o que entra nele.** O do acerto deixava de fora o vencimento, e o contratante podia aceitar uma data diferente da que leu.
- **Quem não fez enxerga contradições.** A crítica da landing notou que a página dizia "não se vende duas vezes" e, mais abaixo, que o dono podia abrir dois shows na noite. O texto passou a explicar a exceção.

### Como os agentes participaram

Um agente principal conduziu o app do começo ao fim. Outros avaliaram sem ter escrito o que avaliavam:

| Papel | O que fez |
| --- | --- |
| Revisão do código | Leu o projeto, criou testes próprios e confirmou 7 problemas. Veredito: "ainda não atende" |
| Crítica de design do app | Apontou 17 problemas |
| Crítica de design da landing | Apontou 12 itens: 11 corrigidos e 1 recusado, com o motivo |

Uma rodada de ataque ao plano também aconteceu, mas o repositório não registra quem a executou.

**Houve colaboração entre agentes?** Sim, em dois níveis. Dentro do app, entre o autor e os avaliadores. Entre os 22 apps, um agente coordenador distribuiu os projetos e repassou os pedidos de Lurzzo.

O trabalho usou o Claude Opus 5.6. Houve um pedido curto de troca para o Claude Fable 5.2, depois desfeito. Quanto deste app rodou em cada modelo não está documentado.

### O que poderia ter sido diferente

- **Falar com um escritório antes.** Nenhuma entrevista foi feita. Não se sabe quanto do mercado regional trabalha com porcentagem de bilheteria, que é justamente a aposta do produto.
- **Commits menores.** O plano tinha fatias, mas as regras de cinco delas entraram em um commit e as telas em outro. O histórico conta menos do que poderia.
- **Uma segunda revisão.** As correções ganharam testes, mas não passaram por outra revisão nem por outra crítica.
- **CI desde o início.** Os testes rodaram à mão, sem verificação automática a cada PR.

## > Os números da construção

| Métrica | Valor |
| --- | ---: |
| Commits | 12, sendo 2 merges |
| Pull requests | 2, os dois com merge |
| Arquivos de código do app | 56 |
| Linhas de código do app | 11.656 (11.302 sem linhas em branco) |
| Por tipo | 5.379 em `.tsx`, 4.153 em `.ts`, 2.124 em `.css` |
| Arquivos de teste | 8 |
| Linhas de teste | 1.671 (1.614 sem linhas em branco) |
| Testes de unidade e API | 69 de 69 passaram |
| Os testes de API em Postgres 16 | 43 de 43 passaram |
| Testes de navegador | 12 de 12 passaram |
| Critérios na especificação | 48 |
| Tabelas no banco | 14 |
| JavaScript do app | 353,18 kB (110,37 kB com gzip) |
| CSS do app | 43,52 kB (9,25 kB com gzip) |
| Demonstração, com o Postgres | 17,4 MB sem compressão |

As linhas incluem comentários. Ficaram de fora dependências, lockfile, `tokens.css` e `tokens.ts` (gerados), dados de exemplo, configuração, imagens, HTML e Markdown.

Os 69 testes se dividem em 43 de API, 20 de regras e 6 de design. Os 43 do Postgres 16 são os mesmos da API, rodados outra vez, e não se somam aos 69.

**Tempo.** O primeiro commit é de 01:47:38 e o último merge, de 04:15:26, no mesmo dia. O intervalo de calendário é de 2 h 28 min. Não são horas trabalhadas: a pesquisa começou antes do primeiro commit, e há mais de uma hora sem commits entre a API e as telas.

**Desempenho.** Tempo de resposta da API no mesmo computador, com os dados de exemplo (20 shows na janela consultada), 200 chamadas em sequência depois de 20 de aquecimento, em Node 22.24, no Postgres embutido em memória:

| Rota | Mediana | Percentil 95 |
| --- | ---: | ---: |
| Agenda de 31 noites | 8,9 ms | 11,4 ms |
| Um show | 6,5 ms | 8,9 ms |
| A receber | 5,7 ms | 9,5 ms |

É uma medida local, sem rede e com poucos dados. Não prevê o uso real. A própria revisão anota que a agenda pode ficar lenta com anos de shows. O script de medição foi descartável e não está no repositório.

**Tokens**, lidos no registro da sessão em 25/12/2026, por volta de 04:54, antes deste material:

| Tipo | Quantidade |
| --- | ---: |
| Entrada sem cache | 172.692 |
| Saída | 487.482 |
| Escrita em cache | 2.278.902 |
| Leitura de cache | 31.619.701 |
| Total | 34.558.777 |

- 91% do total é leitura de cache, isto é, o mesmo contexto relido a cada passo. Para falar do que foi gerado, use a linha **Saída**.
- A sessão registra um custo de US$ 35,98. **Não é uma fatura nem dinheiro gasto**: o trabalho rodou em um plano de assinatura.
- Não foi confirmado se o registro inclui todos os subagentes nem se soma a sessão inteira depois de pausas. O consumo não é separado por modelo.

**Custos operacionais.** Não documentados. O app nunca foi hospedado.

## > O que está pronto e o que falta

**Implementado e verificado** (por teste que rodou ou conferência registrada)

- Conta, equipe, quatro papéis e isolamento entre escritórios.
- Reserva, fila, confirmação, bloqueio e dois shows na mesma noite.
- Recusa da data dupla em pedidos simultâneos, também em Postgres 16.
- Contrato por versão, assinatura por link e troca de link.
- Parcelas, pagamentos, estorno, devolução e cancelamento.
- Acerto de bilheteria, com aceite e contestação.
- Fluxo completo no navegador em 1440 e 390 px, uso só com teclado e ausência de rolagem lateral.
- Contraste calculado nos temas claro e escuro.
- Demonstração da landing até a agenda.

**Implementado, mas não verificado**

- Pagamento do código Pix por um banco real. O formato segue o manual do Banco Central, e nenhum pagamento foi feito.
- Envio de mensagem em um WhatsApp real.
- Validade jurídica do contrato e da assinatura.
- Uso em Safari, Firefox e com leitor de tela.
- Funcionamento atrás de proxy, com HTTPS, com mais de um servidor e com muitos dados.

**Em desenvolvimento**

- Nada em aberto no repositório em 25/12/2026.

**Planejado**

- Nada com data. O plano lista o que ficou de fora: integração com banco, assinatura ICP-Brasil, envio automático de WhatsApp, repasse ao artista, custos de viagem e nota fiscal.

**O que falta para uso público**

1. Um advogado ler o modelo de contrato e a forma de assinatura.
2. Conversar com escritórios e contratantes, e acompanhar um acerto de verdade.
3. Pagar um Pix gerado pelo app.
4. Hospedar com HTTPS, Postgres gerenciado e cópia de segurança.
5. Resolver as notas da revisão que ficaram abertas. As principais: mudar o nome ou o documento do contratante depois da assinatura não gera aviso, mudar a comissão do artista altera a divisão mostrada em shows antigos, e a agenda carrega todos os shows a cada abertura.
6. Política de privacidade. O app guarda nome, CPF, telefone e endereço de rede de quem assina, e o repositório não tem uma.

**Limitações atuais.** O Pix não está ligado a um banco, e alguém confere o extrato. O WhatsApp abre com a mensagem pronta, e uma pessoa envia. A assinatura é eletrônica simples, sem certificado ICP-Brasil. O modelo de contrato não passou por advogado. Não envia e-mail, não emite nota fiscal, não rateia custos de viagem e usa um fuso só. Quem tiver o link do contratante consegue abrir a página.
