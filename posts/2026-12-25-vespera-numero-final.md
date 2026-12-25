---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: João Lima (criança, 5 anos) não são dois adultos
---

Contrato em PDF, comprovante no WhatsApp, lista em planilha e mesas no papel. A Véspera junta isso em um link para quem contratou o buffet. A pessoa assina, acompanha as parcelas, cola a lista de convidados e fecha o número final. Se passou do combinado, a conta aparece linha por linha, e a cobrança extra só nasce depois do aceite.

Contar gente parece simples até a primeira criança. Uma pessoa pode valer um, meio ou zero.

![Página da Véspera com uma mesa redonda vista de cima e a contagem de cem dias](assets/telas/vespera.webp "A mesa vista de cima conta os dias até a festa.")

## O que os dados bonitos escondiam

O leitor da lista cortava a linha em cada vírgula. "João Lima (criança, 5 anos)" virava duas pessoas, as duas cobradas como adultos. O revisor também achou uma falha mais séria: enquanto o cliente editava um convidado, a pessoa avisava uma alergia grave. Ao salvar só o nome, a alergia era apagada.

E havia o painel em branco. Um aviso de pagamento em uma parcela atrasada derrubava a tela inicial da equipe. O exemplo nunca mostrou isso, porque nele todo mundo pagava em dia. Eram seis problemas confirmados, com 62 testes passando, e os seis foram corrigidos.

## O que continua em aberto

O Pix não fala com banco, e a conferência é manual. O contrato é um modelo e precisa de um advogado. Nenhum buffet foi ouvido, e esse é o maior buraco do projeto.

## Tudo sobre a Véspera

O material completo está aqui embaixo. Abra só o que interessar.

## > O problema e quem já tentou resolver

**Qual problema resolve.** O número de pessoas que o buffet vai produzir e cobrar costuma ser o último a ficar pronto, e cada contrato conta gente de um jeito: criança, bebê, fotógrafo e músico podem pagar inteiro, metade ou nada. A pesquisa encontrou preço de R$ 120 a R$ 350 por pessoa. Nessa faixa, dez pessoas de diferença valem de R$ 1.200 a R$ 3.500.

**Quem enfrenta.** Quem coordena as festas no espaço, com várias por mês, e a família ou o casal que contratou.

**Como se resolve hoje.** Segundo a pesquisa em fontes públicas, com contrato em PDF, comprovante no WhatsApp, lista em planilha e mesas no papel. Há também sistemas de gestão para buffet no Brasil, a partir de cerca de R$ 70 por mês. **Nenhum buffet foi entrevistado**, e não foi encontrado número público de horas gastas nem de erros de contagem.

**Quais limitações motivaram a solução.** Na leitura dos concorrentes, o produto americano vende o portal e o brasileiro vende a gestão, com o portal como anexo. Em nenhuma das seis páginas comparadas apareceu um fechamento em que o cliente aceita o valor das pessoas a mais. Isso quer dizer "não citado na página pública", não "não existe".

**Origem da ideia.** Documentada. É a ideia 10 do "Mapa de startups" do Lurzzo, uma lista com 50 ideias, com o título "Portal do cliente para buffets e casas de festa". A referência de partida foi o americano Seated With Love. O nome Véspera e o recorte foram escolhas do agente.

## > Um exemplo de uso, passo a passo

Com dados inventados.

Ana contratou 120 pessoas a R$ 24.000,00, com R$ 200,00 por pessoa a mais. No fechamento são 122 adultos e 8 crianças que contam meia, ou seja, 126 pagantes. O portal mostra as 6 pessoas a mais e R$ 1.200,00. Ana aceita, a lista trava e nasce uma parcela nesse valor. A equipe abre a folha com as mesas e as restrições alimentares.

## > Tudo o que ele faz

**Público-alvo.** Buffets e casas de festa no Brasil. São três usuários: a equipe, no computador; o cliente, no celular; e o convidado, que entra uma vez.

**Casos de uso.**

- Casamento e 15 anos, com lista grande, mesas e prazo inicial de 15 dias para fechar.
- Festa infantil, com crianças que pagam meia e bebês que não pagam.
- Evento corporativo, com prazo inicial de 7 dias.

**Jornada principal.**

1. A equipe cadastra a festa. O sistema gera o contrato, as parcelas e o link.
2. O cliente lê e assina com nome e CPF.
3. O cliente paga cada parcela por Pix e avisa. A equipe confere no extrato e confirma.
4. O cliente cola a lista e manda a cada família o próprio convite.
5. Os convidados dizem quem vai e o que não comem.
6. A equipe posiciona as mesas, e o cliente senta as pessoas.
7. O cliente vê a conta do número final, aceita e fecha a lista.
8. A equipe imprime a folha da festa.

**Funcionalidades centrais.** Contrato gerado das regras da festa e assinado pelo link; parcelas com Pix no valor do dia; lista colada como texto; convite com resposta por pessoa; mapa de mesas; fechamento com aceite do valor; folha da festa.

**Funcionalidades secundárias.** Painel com o que fazer hoje; lembretes que abrem no WhatsApp; marca e cor do espaço; cobrança ou desconto da diferença quando o cliente paga a menos; cancelamento e anulação de assinatura com motivo; histórico; exclusão da lista depois da festa; tema claro e escuro; demonstração em um único arquivo HTML.

**Diferenciais observáveis no código.**

- O cliente não cria conta. O link dele é a chave de acesso.
- Só o cliente cria a cobrança por pessoa a mais, e o valor aceito precisa ser igual ao calculado.
- O sistema nunca diz que uma parcela foi paga sem a equipe conferir, nem que uma mensagem foi enviada: ele registra que o WhatsApp foi aberto.
- O portal usa a cor do espaço, não a da Véspera.

## > Mais telas

![Véspera, no computador: a trinta dias da festa, cada família responde por si](assets/telas/vespera-landing-30-dias-computador.webp "A trinta dias da festa, cada família responde por si.")

![Véspera, no computador: as festas e o que fazer hoje](assets/telas/vespera-painel-computador.webp "As festas e o que fazer hoje.")

![Véspera, no computador: as parcelas de uma festa](assets/telas/vespera-parcelas-computador.webp "As parcelas de uma festa.")

![Véspera, no computador: o mapa das mesas](assets/telas/vespera-salao-computador.webp "O mapa das mesas.")

![Véspera, no computador: a folha da festa, com pagantes, mesas e restrições alimentares](assets/telas/vespera-folha-computador.webp "A folha da festa, com pagantes, mesas e restrições alimentares.")

![Véspera, no celular: a página de entrada no celular](assets/telas/vespera-landing-abertura-celular.webp "A página de entrada no celular.")

![Véspera, no celular: a trinta dias da festa, cada família responde por si](assets/telas/vespera-landing-30-dias-celular.webp "No celular: a trinta dias da festa, cada família responde por si.")

![Véspera, no celular: o portal do cliente, com a cor do espaço](assets/telas/vespera-portal-inicio-celular.webp "O portal do cliente, com a cor do espaço.")

![Véspera, no celular: o convite, em que cada pessoa responde se vai](assets/telas/vespera-convite-celular.webp "O convite, em que cada pessoa responde se vai.")

![Véspera, no celular: o fechamento do número final](assets/telas/vespera-portal-numero-final-celular.webp "O fechamento do número final.")

## > Como funciona por dentro

| Tema | O que é usado |
| --- | --- |
| Linguagem | TypeScript 7, com o Node executando os arquivos `.ts` direto, sem etapa de build no servidor |
| Frameworks | Hono 5 na API e React 19 na tela, com Vite 8 |
| Bibliotecas relevantes | `sql.js` (demonstração), `@noble/hashes`, `qrcode-generator`, `lucide-react`, `vite-plugin-singlefile` |
| Testes e qualidade | Vitest 5, Playwright 1.63, Biome 2 |
| Banco e armazenamento | Um arquivo SQLite, pelo módulo `node:sqlite` do próprio Node, com 11 tabelas |
| APIs e integrações | API própria. Nenhuma API de terceiros. Pix e WhatsApp entram por formato aberto: código copia e cola e link `wa.me` |
| Infraestrutura | Um processo Node e um arquivo de banco. CI no GitHub Actions |
| Autenticação | Equipe: e-mail e senha com scrypt, sessão em cookie. Cliente e convidado: código aleatório de 160 bits no link |
| Inteligência artificial | Nenhuma dentro do produto. A IA participou da construção |
| Distribuição | Sem deploy, por decisão do Lurzzo. Roda localmente, ou como demonstração em um HTML único |

**Funcionamento da arquitetura.** São quatro camadas. `src/web` mostra e envia. `src/api` identifica quem chama e valida o pedido. `src/dominio` decide as regras em funções puras. `src/banco` grava. Toda rota que grava lê o estado, decide e grava dentro da mesma transação, o que impede, por exemplo, sentar gente demais em uma mesa por dois pedidos simultâneos. A camada de banco é uma interface com duas versões, uma para o Node e outra para o navegador.

**Em linguagem acessível.** Pense em um caderno único que fica com o espaço. A equipe abre com senha. O cliente e cada família recebem uma chave que só abre a própria página. Quando alguém pede uma mudança, um "porteiro" confere se a chave vale, se a regra permite e só então anota. Se qualquer parte falha, nada é anotado pela metade. Na demonstração, o porteiro e o caderno vivem dentro da aba do navegador, por isso ela funciona sem servidor e se apaga ao recarregar.

## > Bastidores: bugs, desvios e decisões

### Quem fez o quê

O Lurzzo definiu o experimento, as regras, as levas de projetos e os pedidos de redesign e de página inicial. Agentes de IA fizeram a pesquisa, a spec, o código, a revisão e o merge. O Lurzzo autorizou por escrito que os agentes aprovassem as specs e fizessem o merge. Não há registro de revisão humana de código.

### Como começou

A Véspera foi um dos três primeiros projetos do experimento, que chegou a 22. O pedido era uma boa pesquisa por projeto, escopo enxuto e integrações até onde desse sem contas e credenciais. O primeiro commit já traz a pesquisa, a spec e a base do projeto. As seis fatias de produto vieram em seguida, uma por commit.

### Decisões que mudaram o rumo

- **O recorte.** A ideia original permitia copiar o produto americano. A pesquisa mostrou que já existe gestão para buffet no Brasil, e o projeto passou a mirar o fechamento do número final.
- **A spec foi atacada antes do código.** Um agente que não a escreveu tentou quebrá-la e apontou 6 falhas críticas e 10 altas. Entre elas: reabrir a lista apagava uma cobrança já paga, a multa podia mudar depois da assinatura e não havia como cancelar uma festa. Tudo entrou nos critérios antes da programação.
- **O redesign.** O Lurzzo achou os designs do experimento "bem fracos". O PR 3 refez as telas em um padrão comum a todos os apps, com tema claro e escuro, sem mudar as regras de negócio.

### Bugs interessantes

A revisão independente do código terminou com o veredito "não está pronto" e seis problemas confirmados, com os 62 testes daquele momento passando. Todos foram corrigidos, cada um com um teste.

1. **"João Lima (criança, 5 anos)" virava dois adultos.** O leitor da lista cortava na vírgula de dentro dos parênteses. Uma criança que conta meia viraria duas pessoas inteiras na cobrança.
2. **A alergia que sumia.** Se o cliente abrisse a edição de um convidado e, nesse meio tempo, o convidado avisasse uma alergia grave, salvar o nome apagava a resposta sem aviso.
3. **O painel em branco.** Um cliente avisando que pagou uma parcela atrasada derrubava a tela inicial da equipe. Os dados de exemplo não mostravam o erro, porque neles o pagamento avisado estava em dia.
4. **A festa que perdia o número final.** Reabrir a lista depois da festa apagava o fechamento, e as regras de data impediam fechar de novo.
5. **O recebimento sem volta.** Uma confirmação errada em festa cancelada não podia ser desfeita.
6. **A parcela depois da festa.** Antecipar a data com algo já pago deixava vencimentos para depois do evento.

O PR 2 corrigiu outro ponto anotado pela revisão: confirmar um valor menor que o devido dava a parcela como paga, e a diferença desaparecia.

### Principais desafios

- **Contar gente.** Uma pessoa pode valer 1, 0,5 ou 0. Por isso os pesos são guardados em centésimos e o dinheiro em centavos inteiros.
- **Regras que se cruzam.** Assinar, pagar, reabrir, cancelar e mudar a data interferem umas nas outras. Três dos seis achados da revisão (4 a 6 na lista acima) nasceram de cruzamentos desse tipo.
- **A cor do cliente.** O espaço pode escolher qualquer cor, e o texto precisa continuar legível nos dois temas. O cálculo anda só na luminosidade da cor, e um teste percorre 216 cores.

### Soluções descartadas

| Descartada | Motivo registrado |
| --- | --- |
| Clone do Seated With Love, com site do casal e lista de presentes | Não ajuda quem coordena a festa |
| Mais um sistema de gestão | Mercado ocupado e escopo de meses |
| Só um fechador de lista | Sozinho, não substitui a conversa solta |
| Next.js | Mistura regra e tela, e impede rodar a API no navegador |
| Postgres | Pede servidor ou conta |
| Senha para o cliente | Mais um cadastro devolve a conversa ao WhatsApp |

### Solução criativa

A demonstração não é uma maquete. O mesmo código da API roda dentro do navegador, sobre um SQLite em JavaScript, em um arquivo HTML de cerca de 2 MB. Os dados de exemplo são criados pela própria API com o relógio recuado, para nenhuma festa nascer em um estado que as regras proíbem.

Na página inicial, a mesa vista de cima mede a contagem regressiva: os lugares se enchem conforme os dias passam de 100 a 1.

### Como os agentes participaram

Houve colaboração entre vários agentes. Um agente principal conduziu este projeto e escreveu o código. Quatro agentes novos, que não tinham feito o trabalho avaliado, entraram como críticos:

| Papel | Resultado |
| --- | --- |
| Quebrar a spec | 6 falhas críticas e 10 altas |
| Revisar o código | 6 problemas confirmados e uma lista de notas |
| Criticar o redesign | 15 pontos, todos tratados |
| Criticar a página inicial | 12 problemas |

Um dos achados da última crítica foi aritmético: as 130 pessoas do exemplo não cabiam nas mesas mostradas. Um agente coordenador distribuía os pedidos, e outras threads construíam os demais apps em paralelo. Os 14 commits que não são merge trazem coautoria do Claude Opus 5.6. O registro de consumo cita um período curto de pedido de troca para o Fable 5.2, sem separar o uso por modelo.

### Aprendizados

- **Testes que passam não bastam.** Havia 62 testes verdes quando a revisão encontrou os seis problemas.
- **Dados de exemplo bonitos escondem erros.** O painel em branco só aparecia com um pagamento atrasado, que a semente não tinha.
- **Revisar a spec também rende.** Falhas sobre dinheiro e assinatura foram achadas antes de existir código.

### O que poderia ter sido diferente

Avaliação minha, a partir do histórico:

- Conversar com pelo menos um buffet antes da spec. É o maior buraco do projeto.
- Incluir na semente, desde o início, um pagamento avisado com atraso, uma festa cancelada e uma data alterada.
- Definir o padrão visual antes das telas. O PR 3 alterou 46 arquivos para refazer o que já estava pronto.

## > Os números da construção

| Métrica | Valor |
| --- | --- |
| Commits | 18, dos quais 4 são merges |
| Pull requests | 4, todos com merge |
| Código do app | 63 arquivos, 9.111 linhas (8.696 sem as vazias) |
| Código de testes | 12 arquivos, 1.274 linhas (1.209 sem as vazias) |
| Testes de regra e API | 80 de 80 passaram, em 8 arquivos |
| Testes no navegador | 12 de 12 passaram: 6 roteiros, no computador e no celular emulado |
| Lint e tipos | Sem erro |
| Execuções do CI | 8 de 8 com sucesso, de 61 a 103 segundos cada |
| Intervalo entre o primeiro e o último commit | 3 h 38 min 49 s, de 24/12 às 21:27 a 25/12 às 01:06 (Brasília) |
| JavaScript da tela | 337 kB, ou 106 kB com gzip |
| Demonstração | 2,01 MB em um arquivo, ou 775 kB com gzip |

As linhas de código incluem comentários e CSS. Ficaram fora dependências, lockfile, arquivos gerados, configuração, dados de exemplo, imagens, Markdown e o `demo.html`, que é só a casca da demonstração.

**Desempenho.** Não há medição de tempo de resposta, carga ou velocidade em aparelho real: não documentado. Os tamanhos acima são a única medida disponível.

**Custos operacionais.** Não documentados, porque o app não está no ar. Rodar localmente não exige conta em nenhum serviço.

### Consumo de tokens na construção

| Entrada sem cache | Saída | Escrita em cache | Leitura de cache | Total | Custo registrado |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 334.714 | 458.687 | 1.835.800 | 36.220.814 | 38.850.015 | US$ 34,38 |

Lido em 25/12/2026, por volta de 01:54 de Brasília, no registro de consumo da sessão do Claude Code. Cobre construção, redesign e página inicial.

- Cerca de 93% do total é leitura de cache, ou seja, o mesmo contexto relido a cada passo. Para falar do que foi gerado, use a coluna Saída.
- O valor em dólar é o que a sessão registra, **não uma fatura nem dinheiro gasto**. O trabalho rodou dentro de um plano de assinatura.
- Não foi confirmado se o registro inclui todos os subagentes, nem se acumula depois de pausas. Não é uma auditoria.
- Ficam fora a criação dos repositórios e tudo o que veio depois da leitura, incluindo este material.

### Outros números

- A spec tem 46 critérios numerados, e os testes citam no nome o número do critério que provam.
- Quatro críticas independentes, com 16 falhas na spec, 6 no código, 15 no redesign e 12 na página inicial.
- Entrevistas com buffets: zero.

## > O que está pronto e o que falta

**Implementado e verificado**

- Conta, login com bloqueio de tentativas e separação entre espaços.
- Contrato, assinatura com registro, anulação e cancelamento.
- Parcelas, multa, juros, código Pix igual ao exemplo do manual do Banco Central e pagamento a menor.
- Lista colada, convites e resposta por pessoa.
- Mesas, com a regra de sentar todos ou ninguém.
- Fechamento, aceite do valor a mais, reabertura e folha da festa.
- Painel, lembretes, marca do espaço e exclusão da lista.
- Página inicial, troca de tema, impressão clara e demonstração no navegador.

**Implementado, mas não verificado**

- Pagamento real pelo código Pix, lido pelo aplicativo de um banco.
- Abertura do WhatsApp em um celular de verdade. Os testes de celular usam emulação.
- Arrastar mesas com o mouse ou o dedo, sem teste automático.
- Troca de senha pelo terminal e leitura do IP atrás de proxy, sem teste automático.
- Uso com leitor de tela: não documentado.
- Comportamento com muitos acessos ao mesmo tempo.

**Em desenvolvimento**

- Nada. Não há trabalho aberto no produto além deste material.

**Planejado**

- Nenhuma próxima versão foi aprovada. A spec lista como fora do escopo: baixa automática do Pix, envio automático de mensagens, assinatura avançada e vários usuários por espaço.

**O que falta para uso público**

1. Conversar com buffets e testar com uma festa real.
2. Revisão jurídica do contrato, do aceite eletrônico e do tratamento de dados dos convidados. Restrição alimentar pode revelar dado de saúde.
3. Hospedagem com HTTPS, cópia de segurança do banco e monitoramento.
4. Recuperação de senha por e-mail e mais de um usuário por espaço.
5. Um pagamento Pix real de ponta a ponta.
6. Resolver as notas ainda abertas da revisão. Exemplos: o lembrete diz que o Pix está no link mesmo sem chave cadastrada, e o telefone aceita DDD que não existe.
7. Revisão de segurança dedicada. Não há registro de uma.

**Limitações atuais.**

- O Pix não tem ligação com banco. O código segue o padrão do Banco Central, mas a conferência é manual.
- O WhatsApp abre com o texto pronto, e quem envia é a pessoa.
- A assinatura é eletrônica simples. Não é ICP-Brasil e não confere a identidade.
- O contrato é um modelo e precisa da revisão de um advogado.
- Há um usuário por espaço, sem recuperação de senha por e-mail.
- Quem tem o link do cliente vê e muda a festa. A equipe pode trocá-lo.
