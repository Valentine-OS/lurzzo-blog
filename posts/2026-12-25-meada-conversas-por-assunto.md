---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: Uma conferência não pode acreditar no suspeito
---

Anos de conversa no WhatsApp costumam chegar ao advogado de família como uma pasta de prints soltos. A Meada recebe a conversa exportada, numera cada mensagem e permite separar trechos por assunto, como pensão ou escola. O resultado é um PDF em que cada mensagem aponta a linha do arquivo de onde saiu.

Junto vai um arquivo de conferência. Com ele e o original, outra pessoa pode verificar se o relatório corresponde à conversa. Nada é enviado a servidor.

![Página de entrada da Meada com um fio vermelho que liga a conversa ao relatório](assets/telas/meada.webp "A página de entrada da Meada. O fio liga cada trecho à linha de onde ele saiu.")

## O selo verde na hora errada

A data 02/03 é 2 de março ou 3 de fevereiro? O arquivo de conferência informava a ordem, e a tela aceitava essa informação sem questionar. O revisor adulterou o arquivo, as datas se inverteram e a página mostrou "Confere".

Agora o original decide quando consegue provar a ordem. A lição cabe em outros lugares: ao verificar um arquivo, trate o que ele diz sobre si mesmo como alegação e recalcule a partir da fonte.

No mesmo dia, o revisor mudou um byte dentro de um arquivo compactado e um "900" virou "100" sem nenhum erro. Faltava conferir o código de integridade, e isso também foi corrigido.

## O que continua em aberto

A Meada não prova que uma conversa é autêntica. O arquivo pode ter sido editado antes de chegar a ela. Os testes usaram só conversas fictícias, e nenhum advogado avaliou o relatório.

## Tudo sobre a Meada

O material completo está aqui embaixo. Abra só o que interessar.

## > O problema e quem já tentou resolver

**Qual problema resolve?** Achar o que importa em anos de mensagens e apresentar isso sem perder a ligação com a fonte.

**Quem enfrenta?** O advogado de família que recebe conversas longas. É o primeiro cliente sugerido na ideia de origem.

**Como costuma ser resolvido hoje?** Segundo a nossa leitura das fontes públicas, com prints sem ordem nem número. Também há produtos no mercado: Dispute Buddy, JusChat, Evidência Digital e Verifact. Nenhum advogado foi entrevistado, então a rotina real dos escritórios não está documentada.

**Quais limitações motivaram a solução?**

- Um print solto é fácil de contestar como recorte.
- Conversa de família é sigilosa, e enviá-la a um serviço externo cria mais um risco.
- Resumos de uma decisão do STJ (REsp 2.277.583-RS) apontam três pontos para autenticar print contestado: integralidade, identificação e data e hora. Lemos os resumos, não o acórdão. Aplicar os pontos à conversa exportada é interpretação do projeto.

**Origem da ideia:** é a ideia 13 do "Mapa de startups" de Lurzzo, uma lista de 50 ideias. O texto original: "Transforma anos de mensagens num relatório por data e assunto para o advogado". A referência citada ali é o Dispute Buddy. O mapa já trazia o alerta: "Autenticidade da prova e sigilo exigem muito cuidado."

## > Um exemplo de uso, passo a passo

Com dados inventados.

Marina e Rafael trocaram 767 mensagens. A advogada separa cinco trechos. No segundo, de junho de 2024, Rafael escreve "Depositei 900 agora, o resto semana que vem". O relatório mostra as mensagens 112 a 117 desse dia. Se alguém trocar 900 por 100 no arquivo e tentar conferir, a tela mostra "Há divergência", aponta o trecho T-02 e confirma que os outros quatro continuam iguais.

## > Tudo o que ele faz

**Público-alvo:** advogados de família e assistentes. A tela Conferir atende também quem recebeu o relatório.

**Casos de uso**

- Reunir as mensagens sobre atraso de pensão.
- Mostrar o que foi combinado sobre visitas e férias.
- Gerar a íntegra numerada para responder a uma alegação de recorte.
- Conferir um relatório recebido da outra parte.

**Jornada principal**

1. O cliente exporta a conversa no celular e manda o `.zip` ou `.txt`.
2. O advogado solta o arquivo na Meada e vê período, participantes, total de mensagens e SHA-256.
3. Se não der para saber se a data é dia/mês ou mês/dia, a Meada pergunta.
4. Ele busca, lê sugestões e separa trechos por assunto.
5. Completa quem é quem e revê o que ainda falta.
6. Gera o PDF e o arquivo de conferência.
7. Quem recebe solta os arquivos em Conferir e vê o resultado de cada trecho.

**Funcionalidades centrais**

- Leitura das exportações de iPhone e Android, com número, linha e posição em bytes de cada mensagem.
- Trechos contínuos por assunto.
- Relatório, íntegra em PDF e arquivo de conferência.
- Conferência contra o original, trecho por trecho.

**Funcionalidades secundárias**

- Busca sem diferença de acento, com todos os termos.
- Sugestões por palavras visíveis, sempre com a palavra que as causou.
- Fotos no relatório e campo para transcrever áudio à mão.
- Alertas: longos períodos sem mensagem, hora fora de ordem, mídia ausente, texto colado que imita mensagem.
- Cópia do caso para baixar e reabrir.
- Tema claro e escuro, versão para celular e caso de exemplo.

**Diferenciais observáveis**

- Não existe trecho com mensagem pulada. O relatório diz quantas mensagens há antes e depois.
- A conferência refaz a conta a partir do original e mostra o texto lido dele.
- O produto lista o que a conferência não prova.
- Não há conta nem servidor da Meada.

## > Mais telas

![Meada, no computador: troque 900 por 100 e o fio se rompe. A conversa é fictícia](assets/telas/meada-teste-fio-rompido-computador.webp "Troque 900 por 100 e o fio se rompe. A conversa é fictícia.")

![Meada, no computador: o caso por dentro: a régua do período, os assuntos e a conversa](assets/telas/meada-conversa-computador.webp "O caso por dentro: a régua do período, os assuntos e a conversa.")

![Meada, no computador: a busca por 'pensão', com os resultados ao lado](assets/telas/meada-busca-computador.webp "A busca por 'pensão', com os resultados ao lado.")

![Meada, no computador: a preparação do relatório, com o que ainda falta](assets/telas/meada-relatorio-computador.webp "A preparação do relatório, com o que ainda falta.")

![Meada, no computador: um pedaço do PDF gerado, com as mensagens numeradas](assets/telas/meada-relatorio-pdf-pagina-computador.webp "Um pedaço do PDF gerado, com as mensagens numeradas.")

![Meada, no computador: a conferência em que tudo bate](assets/telas/meada-conferir-confere-computador.webp "A conferência em que tudo bate.")

![Meada, no computador: a conferência que aponta o trecho alterado](assets/telas/meada-conferir-divergencia-computador.webp "A conferência que aponta o trecho alterado.")

![Meada, no celular: a página de entrada no celular](assets/telas/meada-landing-celular.webp "A página de entrada no celular.")

![Meada, no celular: o caso por dentro: a régua do período, os assuntos e a conversa](assets/telas/meada-conversa-celular.webp "No celular: o caso por dentro: a régua do período, os assuntos e a conversa.")

![Meada, no celular: a conferência em que tudo bate](assets/telas/meada-conferir-confere-celular.webp "No celular: a conferência em que tudo bate.")

## > Como funciona por dentro

| Item | O que é usado |
| --- | --- |
| Linguagens | TypeScript, CSS e HTML; JavaScript nos testes de navegador |
| Frameworks | React 19 e Vite 8 |
| Bibliotecas | pdfkit (PDF), fflate (ZIP), idb (IndexedDB), TanStack Virtual (lista longa), Lucide (ícones) |
| Testes e qualidade | Vitest, Playwright com Chromium, ESLint, pdfjs-dist para ler os PDFs gerados |
| Banco de dados | IndexedDB, no navegador de quem usa |
| APIs e integrações | Nenhum serviço externo. O arquivo é exportado à mão no WhatsApp |
| Infraestrutura | Nenhuma própria: a versão final são arquivos estáticos |
| Autenticação | Não há login |
| Armazenamento | Original e caso no navegador; cópia em ZIP baixada pelo usuário |
| IA no produto | Nenhuma. As sugestões usam lista de palavras |
| IA na construção | Agentes do Claude Code |

**Como a arquitetura funciona**

- `src/core/` tem as regras: leitura, busca, trechos, relatório e conferência. Não depende de tela.
- `src/dados/` grava os casos.
- `src/pdf/` desenha os PDFs num processo separado do navegador (web worker), para a tela não travar.
- `src/ui/` e `src/landing/` têm as telas.
- As mensagens lidas não são gravadas. A cada abertura, a Meada relê o original.

**Em linguagem simples:** pense no arquivo do WhatsApp como uma fita métrica longa. A Meada nunca corta nem reescreve a fita. Ela só anota "este trecho vai deste ponto até aquele". Para cada trecho, calcula uma impressão digital, o SHA-256: mudou uma letra, muda a impressão. Quem confere usa a própria fita, vai aos mesmos pontos e refaz a conta. Se as impressões batem, o texto citado é o mesmo daquele arquivo.

**Distribuição e deployment:** `npm run build` gera a pasta `dist/`, que pode ser servida por qualquer hospedagem estática. O aplicativo não foi publicado. Existe uma demonstração privada, feita com `npm run demo`. A versão final traz uma regra de segurança (CSP) que bloqueia envio a outros endereços; a demonstração não traz essa regra própria.

## > Bastidores: bugs, desvios e decisões

### Como começou

Lurzzo propôs um experimento: agentes de IA fariam pesquisa, spec, design, código, revisão, PR e merge de várias ideias do mapa. As regras, as levas e a liberdade de escolha também vieram de Lurzzo. A Meada entrou na segunda leva. Os agentes escolheram o nome, que vem de "fio da meada".

O primeiro commit não tem código: traz a pesquisa e o rascunho do plano.

### A linha do tempo

Horários de Brasília, tirados do Git e do GitHub.

| Quando | O que aconteceu |
| --- | --- |
| 24/12, 22:02 | Pesquisa e rascunho do plano |
| 22:05 | Plano aprovado depois de um ataque feito por outro agente |
| 22:12 a 22:25 | Quatro partes do produto, um commit para cada |
| 22:31 | Correção dos nove problemas da revisão |
| 22:34 | Primeira versão mesclada |
| 25/12, 00:40 | Novo visual mesclado |
| 01:05 | Landing page mesclada |

### Principais desafios

- **O formato não tem especificação oficial.** O leitor usa documentação da comunidade e formas variadas de data. O que ele não reconhece vira alerta.
- **Uma mensagem pode imitar outra.** Uma pessoa pode colar, dentro de uma mensagem, uma linha com data, hora e nome. Em texto puro, não há como distinguir com certeza. A Meada procura indícios e avisa.
- **03/04/26 é março ou abril?** O arquivo não diz. A Meada procura uma data que prove a ordem e, se não achar, pergunta.

### Bugs interessantes

Todos vieram da revisão independente e foram corrigidos.

- **A conferência acreditava no suspeito.** O arquivo de conferência informa a ordem da data, e a tela usava essa informação sem questionar. Com ela adulterada, 02/03 aparecia como 03/02, com o selo verde "Confere". Agora o original decide quando consegue provar a ordem.
- **O ZIP corrompido que passava.** O revisor mudou um byte dentro do ZIP e "900" virou "100", sem nenhum erro. A biblioteca não conferia o código de integridade (CRC). O projeto passou a conferir.
- **O caractere que escondia uma inversão.** Um controle invisível no começo da mensagem inverte o texto no celular. A Meada o apagava em silêncio. Agora ele fica visível como código no PDF.
- **O link virado duas vezes.** Os links da linha do tempo do PDF caíam no lugar errado: o código invertia a coordenada vertical, e a biblioteca invertia de novo.

### Soluções descartadas

- **Servidor para gerar o PDF:** exigiria enviar a conversa.
- **Gravar as mensagens já lidas:** ficariam diferentes do original quando o leitor fosse corrigido.
- **Calcular a impressão digital sobre um texto "limpo":** outra pessoa não conseguiria repetir a conta com uma ferramenta comum.
- **Interpretar comportamento com IA:** fácil de contestar.

### Decisões que mudaram o rumo

O ataque ao plano apontou quatro falhas críticas e cinco altas antes de existir código do produto. O que mudou:

- Os trechos deixaram de se prender ao número da mensagem e passaram a se prender à posição em bytes.
- A conferência passou a cobrir numeração, linhas, mídia e o próprio PDF.
- Texto para o juízo e nota interna viraram campos separados.
- Restaurar uma cópia deixou de poder apagar trabalho mais novo.

Mais tarde, Lurzzo achou os designs dos aplicativos fracos e aprovou um padrão comum. O PR 2 refez o visual e levou a tela do caso ao celular. O PR 3 criou a landing.

### Uma solução criativa

Na landing, a pessoa edita uma conversa e vê o fio vermelho se romper. Não é uma animação combinada: a página chama a mesma função `conferir()` do aplicativo. O fio também aparece na régua do caso e ao lado das mensagens de cada trecho.

### Como os agentes participaram

- **Lurzzo** trouxe o mapa de ideias, definiu o experimento, delegou a aprovação das specs e o merge, e pediu o novo visual e a landing.
- **Um agente principal** fez pesquisa, plano, código, testes, correções, PRs e merges.
- **Outros agentes** entraram sem ter escrito o código. Um atacou o plano, um revisou o produto pronto e outros criticaram as telas: 15 pontos no redesign e 12 na landing.
- **Um agente coordenador** repassou pedidos entre Lurzzo e a equipe de agentes.

As críticas de tela não foram salvas como documento. No redesign, a maior parte dos pontos foi corrigida, e a crítica não foi repetida.

### Maiores aprendizados

- Atacar o plano antes do código mudou o formato dos dados, que seria caro mudar depois.
- Teste verde não basta. A revisão achou nove problemas quando 80 testes e o teste de navegador já passavam.
- Uma ferramenta de conferência não deve confiar no arquivo que está conferindo.

### O que poderia ter sido diferente

Avaliação feita para este material:

- Obter cedo uma exportação real, com autorização. Todo o leitor foi testado com arquivos construídos.
- Mostrar o relatório a um advogado antes de investir no visual.
- Salvar as críticas de tela no repositório, como foi feito com a revisão do código.

## > Os números da construção

| Métrica | Valor |
| --- | ---: |
| Commits | 15, dos quais 3 são merges |
| Arquivos de código do app | 49 |
| Linhas de código do app | 4.388 (4.062 sem as em branco) |
| Arquivos de teste e apoio | 12 |
| Linhas de teste | 1.024 (953 sem as em branco) |
| Testes de unidade | 91, todos passaram |
| Passos no navegador | 14, todos passaram |
| Rodadas da landing | 4, todas passaram |
| Tipos e lint | Sem erros |
| Pares de cor com contraste calculado | 144, nenhum abaixo do mínimo |
| Correção após a revisão | 80 testes antes, 91 depois |

As linhas incluem comentários. Ficam fora dependências, lockfile, imagens, fontes, Markdown, dois arquivos de configuração (34 linhas) e os dois que geram o caso fictício (147 linhas).

**Tempo documentado:** do primeiro ao último commit há 3 h 02 min de calendário, de 24/12 às 22:02 a 25/12 às 01:05. Do primeiro commit ao merge da primeira versão, 32 min. São intervalos entre registros, não horas trabalhadas. A pesquisa anterior ao primeiro commit fica fora da conta.

**Desempenho:** uma execução no ambiente de desenvolvimento, com conversa gerada. Outro computador dará outros valores.

| Medida | Valor |
| --- | ---: |
| Abrir 40 mil mensagens | 1.076 ms |
| Digitar 10 teclas na busca, com 40 mil mensagens | 59 ms |
| Gerar o PDF da íntegra de 40 mil mensagens | 6.757 ms, 3,5 MB |
| Teste do leitor com 60 mil mensagens | 195 ms |
| Relatório do caso de exemplo | 6 páginas, 77.604 bytes |

**Tokens**, lidos do registro da sessão em 25/12/2026, antes deste material:

| Entrada sem cache | Saída | Escrita em cache | Leitura de cache | Total | Valor registrado |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 130.921 | 395.811 | 1.379.432 | 24.460.780 | 26.366.944 | US$ 24,75 |

- Cerca de 93% do total é leitura de cache: o mesmo contexto relido a cada passo. Para falar do que foi gerado, use a coluna Saída.
- O valor em dólar é o que a sessão registra, não uma fatura. O trabalho rodou dentro de um plano de assinatura.
- Não está confirmado se o registro inclui todos os agentes auxiliares ou a sessão inteira depois de pausas.
- A maior parte dos 22 projetos rodou no Claude Opus 5.6, com um período curto de pedido de troca para o Fable 5.2. O registro não separa por modelo.

**Custos operacionais:** não há servidor nem serviço pago no produto. O custo de hospedar não está documentado, porque o aplicativo não foi publicado.

## > O que está pronto e o que falta

**Implementado e verificado** (testes automáticos com conversas fictícias, no Chromium)

- Importar `.txt` e `.zip` e recusar arquivo inválido com motivo.
- Perguntar a ordem da data quando é ambígua.
- Buscar, separar trechos, excluir e desfazer.
- Gerar relatório, íntegra e arquivo de conferência.
- Conferir e apontar o trecho alterado.
- Baixar e reabrir a cópia do caso, e impedir que uma aba apague o trabalho de outra.
- Bloquear envio a outros endereços na versão final.
- Landing, caso de exemplo, tema claro e escuro, larguras de 1440 e 390 px.

**Implementado, mas não verificado**

- Leitura de exportações reais do WhatsApp.
- Funcionamento em Safari, Firefox e celular físico.
- Reprodução de áudio.
- Uso com leitor de tela.
- Downloads dentro da demonstração hospedada; só foram testados fora dela.

**Em desenvolvimento**

- Nada em andamento no repositório além deste material.

**Planejado**

- Não há roteiro com datas. Ficaram fora desta versão, por escolha: assinatura ICP-Brasil e carimbo do tempo, transcrição automática, várias conversas por caso, outros aplicativos de mensagem e prints.

**O que falta para uso público**

1. Testar com exportações reais e autorizadas, de Android e iPhone.
2. Pedir a advogados de família que avaliem o relatório e os textos jurídicos.
3. Ler o acórdão citado, e não só resumos.
4. Testar em Safari, Firefox, celular e leitor de tela.
5. Revisar os pontos menores que a revisão deixou anotados.
6. Definir hospedagem, suporte, termos de uso e política de privacidade.

**Limitações atuais**

- O arquivo pode ter sido editado antes de chegar ao advogado. A Meada não detecta isso com certeza.
- O arquivo de conferência não é assinado. Quem tem o original pode gerar outro.
- Alguns caracteres invisíveis de largura zero ficam fora do PDF sem aviso.
- Só uma conversa por caso, e só WhatsApp. Print não entra.
- Não há transcrição automática nem assinatura ICP-Brasil.
- Os casos ficam no navegador, que pode apagar dados. Por isso existe a cópia.
- Não houve teste com exportação real, Safari, Firefox, celular físico nem leitor de tela.
