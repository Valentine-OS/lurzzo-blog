---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: A correção que mudou o leite de lugar
---

O caminhão passa de fazenda em fazenda recolhendo leite cru, e cada tanque tem teste, volume e amostra. O Tarro troca o talão de papel pelo celular, com ou sem sinal. O laticínio acompanha em um painel e, na chegada, mede de novo cada compartimento do caminhão.

A pesquisa começou com uma constatação incômoda: já existe produto assim no Brasil. O projeto passou então a cuidar do que acontece quando algo dá errado.

![Página do Tarro com a régua do tanque marcando 1.101 litros](assets/telas/tarro.webp "A altura na régua vira litros, pela tabela daquele tanque.")

## Certo na conta, falso no mundo

Imagine dois produtores e um caminhão. O leite do segundo foi dividido entre os compartimentos 1 e 2. Na chegada, o 2 deu positivo para antibiótico, e a tela apontou o produtor. Depois alguém corrigiu os litros. O sistema refez a divisão do zero, concluiu que tudo cabia no compartimento 1, e o produtor sumiu da origem do 2.

Um ajuste de número apagou a pista do leite contaminado, que era a razão de o app existir. Quem achou foi um agente verificador, em um teste com dados inventados. A regra agora é simples: corrigir a quantidade não muda onde o leite está. O recálculo pode dar um resultado válido no papel e falso no caminhão.

## O que continua em aberto

Temperatura e resultado de laboratório são digitados, sem ligação com equipamentos. A norma do setor foi lida por um extrator que resume o texto e ainda precisa ser conferida no original. Ninguém testou o Tarro em uma rota de verdade.

## Tudo sobre o Tarro

O material completo está aqui embaixo. Abra só o que interessar.

## > O problema e quem já tentou resolver

**Qual problema resolve.** O volume e a qualidade do leite são anotados em papel e digitados depois no escritório. Com isso, o laticínio não sabe na hora de quem é o leite de um compartimento reprovado, e não consegue provar o que mudou em um número contestado.

**Quem enfrenta.** O motorista, que anota; a plataforma de recepção, que mede o caminhão; e a gestão do laticínio, que fecha o volume por produtor. O recorte escolhido foi o laticínio ou cooperativa que capta de 10 mil a 150 mil litros por dia. Pelos dados preliminares do IBGE do 2º trimestre de 2026, essa faixa tem 28,5% dos 2.029 estabelecimentos, cerca de 578.

**Como se resolve hoje.** Com talão, tabela impressa do tanque e digitação no escritório, segundo o documento de descoberta. Também já existem aplicativos brasileiros que funcionam sem internet. O Tarro não inventou a coleta pelo celular.

**Quais limitações motivaram a solução.** A pesquisa leu queixas públicas de motoristas sobre um aplicativo estrangeiro de coleta: dado perdido e horário errado sem sinal, etiqueta que não lê e não deixa digitar, e carga que não pode ser dividida.

Ninguém do setor foi entrevistado. O tamanho do problema em perdas ou em discussões por mês não está documentado.

**Origem da ideia.** É a ideia 12 do "Mapa de startups" de Lurzzo, uma lista de 50 ideias. Lurzzo pediu que os agentes escolhessem as ideias do piloto e buscassem variações para o Brasil.

## > Um exemplo de uso, passo a passo

Com dados inventados.

Jonas sai para a Linha Norte com um caminhão de três compartimentos: 2.000, 3.000 e 3.000 litros. No Sítio Três Coxilhas, lê 620 mm na régua, e o aplicativo mostra 1.101 litros. Na fazenda seguinte entram mais 718. Na Granja Cerro Alto não há sinal. O leite está a 3,8 °C, com alizarol normal, e a régua marca 730 mm: 2.113 litros. Só cabem 181 no primeiro compartimento, e o aplicativo põe os outros 1.932 no segundo. A tela confirma o registro no aparelho e mostra "1 para enviar". Quando o sinal volta, o aviso passa a "Tudo enviado", e o painel do laticínio soma 3.932 litros na viagem.

## > Tudo o que ele faz

**Público-alvo.** Laticínios e cooperativas de 10 mil a 150 mil litros por dia. Usam o produto o motorista, a plataforma de recepção e a gestão.

**Casos de uso**

- Registrar uma coleta em fazenda sem sinal.
- Recusar leite fora do limite, com o motivo gravado.
- Dividir o leite de um tanque entre compartimentos do caminhão.
- Receber o caminhão e ver a diferença entre coletado e recebido.
- Descobrir quais produtores entraram em um compartimento reprovado.
- Corrigir um volume e mostrar quem mudou e por quê.
- Fechar o volume por produtor e exportar um CSV.

**Jornada principal**

1. O motorista entra com código e PIN e baixa as rotas enquanto tem sinal.
2. Escolhe rota e caminhão e inicia a viagem.
3. Em cada parada, informa temperatura e cor do alizarol. Se passar, mede o volume e identifica a amostra. Se não passar, registra a recusa.
4. O celular guarda cada registro na hora e envia quando o sinal volta.
5. O motorista encerra a viagem, e a plataforma mede cada compartimento.
6. A gestão vê diferenças, corrige com motivo e fecha o período.

**Funcionalidades centrais**

- Aplicativo do motorista que abre e registra sem sinal.
- Teste do leite antes do volume.
- Conversão da régua em litros e divisão entre compartimentos.
- Correção e anulação com histórico.
- Recepção por compartimento, com rastreio até o produtor e a amostra.
- Fechamento por produtor.

**Funcionalidades secundárias**

- Comprovante em texto, enviado pelo compartilhamento do celular.
- Cadastro de rotas, produtores, tanques, tabela da régua e limites.
- Temas claro e escuro.
- Página de entrada interativa e demonstração em um único arquivo HTML.

**Diferenciais observáveis**

- Com o leite reprovado, a única ação oferecida é registrar a recusa.
- O desenho do caminhão enche conforme as coletas entram, sempre com o número junto.
- A tela da viagem mostra o valor antigo, o novo, o motivo e o autor de cada correção.
- O compartimento reprovado já abre com produtores, litros e número de amostra.

## > Mais telas

![Tarro, no computador: o teste do leite e a coleta sem sinal, na página de entrada](assets/telas/tarro-entrada-rota-computador.webp "O teste do leite e a coleta sem sinal, na página de entrada.")

![Tarro, no computador: o fim da rota, com o compartimento 2 reprovado](assets/telas/tarro-entrada-chegada-computador.webp "O fim da rota, com o compartimento 2 reprovado.")

![Tarro, no computador: as viagens do dia](assets/telas/tarro-painel-dia-computador.webp "As viagens do dia.")

![Tarro, no computador: a recepção do caminhão, compartimento por compartimento](assets/telas/tarro-painel-receber-computador.webp "A recepção do caminhão, compartimento por compartimento.")

![Tarro, no computador: o leite reprovado e os produtores que entraram naquele compartimento](assets/telas/tarro-painel-reprovado-computador.webp "O leite reprovado e os produtores que entraram naquele compartimento.")

![Tarro, no computador: o volume de cada produtor no período](assets/telas/tarro-painel-fechamento-computador.webp "O volume de cada produtor no período.")

![Tarro, no celular: a página de entrada no celular](assets/telas/tarro-entrada-celular.webp "A página de entrada no celular.")

![Tarro, no celular: a viagem em andamento, com o caminhão enchendo](assets/telas/tarro-motorista-viagem-celular.webp "A viagem em andamento, com o caminhão enchendo.")

![Tarro, no celular: a régua virando litros e o aviso de divisão entre compartimentos](assets/telas/tarro-motorista-volume-celular.webp "A régua virando litros e o aviso de divisão entre compartimentos.")

![Tarro, no celular: leite a 5,2 °C e ácido: só resta registrar a recusa](assets/telas/tarro-motorista-recusa-celular.webp "Leite a 5,2 °C e ácido: só resta registrar a recusa.")

![Tarro, no celular: uma coleta registrada sem rede, à espera de envio](assets/telas/tarro-motorista-sem-sinal-celular.webp "Uma coleta registrada sem rede, à espera de envio.")

![Tarro, no celular: as viagens do dia](assets/telas/tarro-painel-dia-celular.webp "No celular: as viagens do dia.")

## > Como funciona por dentro

| Item | O que usa |
| --- | --- |
| Linguagens | TypeScript 7.1 em modo estrito, CSS |
| Frameworks | React 19 na interface, Hono 5 no servidor |
| Construção | Vite 8, com vite-plugin-pwa para o aplicativo instalável |
| Bibliotecas relevantes | Zod 4 (formato dos dados), idb (banco do navegador), lucide-react (ícones), sql.js (só na demonstração) |
| Banco de dados | SQLite, pelo módulo que vem no Node (`node:sqlite`) |
| APIs e integrações | API HTTP própria. Nenhum serviço de terceiros é chamado |
| Infraestrutura | Um processo Node 22.18 ou mais novo e um arquivo de banco. Exige HTTPS na frente |
| Autenticação | Código e PIN de 6 números. PIN guardado com PBKDF2-SHA-256 e 210 mil iterações; cinco erros em 15 minutos bloqueiam; sessão de 30 dias |
| Armazenamento | IndexedDB no celular, SQLite no servidor |
| Inteligência artificial no produto | Nenhuma. A IA participou da construção |
| Testes | Vitest 5 e Playwright 1.66 |

**Como a arquitetura funciona.** O código tem três partes principais. `src/dominio` guarda as regras puras, sem tela, rede ou banco. `src/app` é a interface. `src/servidor` é a API. O celular e o servidor usam as mesmas regras, para chegar ao mesmo número.

**Distribuição e deployment.** Não houve deploy, por decisão de Lurzzo. O aplicativo foi feito para ser instalado pelo navegador, sem loja. O README descreve a instalação com `npm run build` e `npm start`. A demonstração roda inteira dentro de um arquivo HTML.

### Em linguagem acessível

Pense em um caderno em que só se escreve no fim da página e nunca se usa borracha. Cada coleta, recusa ou correção é uma linha nova. Para saber o volume de hoje, o sistema lê as linhas em ordem e faz a conta. Uma correção é uma linha que diz "aquele número agora é este, por este motivo".

O celular tem o próprio caderno. Ele escreve ali primeiro, só então mostra "registrada", e depois copia as linhas para o caderno do laticínio. Cada linha sai do celular com um código único. Se a conexão cair no meio e o celular mandar de novo, o servidor reconhece o código e não conta duas vezes.

O servidor também não joga fora um registro que contrarie um limite. O leite já está no caminhão, e recusar o registro esconderia o problema. Ele aceita e marca um alerta. Só recusa o que está malformado, em conflito ou é da viagem de outra pessoa.

## > Bastidores: bugs, desvios e decisões

### Quem fez o quê

Lurzzo definiu o experimento, as regras e as levas de projetos, e pediu o redesenho e a página de entrada. Agentes de IA, com Claude, fizeram a pesquisa, a especificação, o desenho, o código, a revisão e o merge. Lurzzo autorizou isso no pedido do piloto: "os agentes podem aprovar as specs sozinhos, e também podem realizar o merge". Aprovar a especificação, portanto, não significou uma leitura humana dela.

### Como começou

O primeiro commit não tem código do produto. Traz a pesquisa, o documento de descoberta e a especificação. O começo real foi uma constatação incômoda: "A ideia já existe no Brasil". Trocar papel por celular não diferenciava ninguém. O recorte passou a ser o que acontece quando algo dá errado.

### Principais desafios

- **Não perder nem duplicar coleta.** São a primeira e a segunda regras da lista "nunca pode acontecer" da especificação. A solução combina gravação no aparelho antes da confirmação, código único por registro e transação no servidor. Há teste que corta a rede, recarrega a página e religa o sinal.
- **Corrigir sem mentir sobre o mundo físico.** Rendeu o erro mais interessante do projeto, contado abaixo.
- **Fazer uma tela de campo e uma de escritório com a mesma marca.** O motorista usa alvos de 56 px. O painel usa tabelas de 40 px por linha.

### Bugs interessantes

**1. A correção que mudava o leite de lugar.** Dois produtores, um caminhão. O leite do segundo foi dividido entre os compartimentos 1 e 2. Na chegada, o 2 deu positivo para antibiótico, e a tela apontou o segundo produtor. Então a gestão corrigiu os litros dos dois. O sistema refez a divisão do zero, concluiu que agora tudo cabia no compartimento 1, e o produtor sumiu da origem do 2. Um ajuste de número apagou a pista do leite contaminado, que era a razão de o produto existir. Quem achou foi um agente verificador, com uma sonda. Corrigido: o leite carregado não muda de compartimento.

**2. O zero a mais.** O motorista digita 520 em vez de 52, e a tela entende 52,0 °C. O teclado deixava, a tela confirmava a recusa, e o servidor não aceitava nada acima de 50,0 °C. O registro ficava preso no celular, e "Tentar de novo" nunca funcionaria. A solução foi fazer o servidor aceitar tudo o que o teclado permite digitar.

**3. A porta dos fundos.** Com o leite reprovado, a tela ainda oferecia "Sem coleta". Dava para fechar a parada como "Tanque vazio" e não deixar rastro da reprovação.

**4. O tanque que se lia ao contrário.** No redesenho, o leite era branco sobre fundo claro. O compartimento vazio, em azul-marinho, parecia o cheio. Virou regra no guia de design: o nível é sempre a parte de maior contraste com o fundo.

**5. O teste que às vezes falhava.** O teste de entrada recarregava a página antes de a saída terminar. A solução foi esperar a tela Entrar, sem afrouxar o teste.

### Soluções descartadas

| Ideia | Por que saiu |
| --- | --- |
| Copiar um produto estrangeiro inteiro | É uma cadeia inteira, de meses, contra concorrente instalado |
| Aplicativo do produtor | Quem paga é o laticínio |
| Sensor no tanque | Exige hardware |
| Aplicativos nativos para Android e iPhone | Loja exige conta, e nada no piloto dependia disso |
| Guardar só o estado atual da viagem | Perde histórico e cria conflito no reenvio |
| Mapa e localização | Dado de localização de pessoas pede decisão própria |

### Decisões que alteraram o rumo

1. **Diferenciar pelo erro, e não pelo registro.** Veio da pesquisa, antes do código.
2. **A correção da gestão prevalece.** Uma correção feita pelo motorista sem sinal pode chegar depois da correção do gestor. No plano original, a última a chegar vencia em silêncio. A revisão do plano pegou isso antes de existir código.
3. **Refazer o visual.** Lurzzo achou os designs do experimento "bem fracos" e aprovou um padrão comum, com marca própria por produto. O PR 2 mexeu em 39 arquivos sem mudar as regras de negócio.
4. **A página de entrada virou uma demonstração.** O pedido era uma página única para cada produto. A do Tarro segue a rota do leite, e quem visita mexe na régua.

### Uma solução particularmente criativa

A página de entrada faz contas de verdade. A pessoa arrasta a régua, a altura vira litros, o caminhão no rodapé enche e a conferência no fim da página muda junto. As contas saem das mesmas funções que o produto usa.

A outra é a demonstração. O servidor usa só recursos padrão da web, então o mesmo código roda no Node e dentro do navegador, com o banco junto. O resultado é um arquivo HTML que abre com dois cliques e tem um botão para cortar o sinal do celular.

### Como os agentes participaram, e se houve colaboração

Houve, com papéis separados. O agente principal pesquisou, especificou e programou. Outros agentes, que não tinham escrito o trabalho, entraram para criticar:

| Papel | Quando | O que encontrou | O que aconteceu |
| --- | --- | --- | --- |
| Revisor do plano | antes do código | 11 pontos, 1 bloqueador e 10 graves | todos resolvidos no plano |
| Verificador do código | depois das 7 fatias | reprovou, com 3 erros graves e 12 observações | os 3 corrigidos |
| Crítico do redesenho | sobre as capturas de tela | 5 pontos graves e 10 menores | os 5 corrigidos |
| Crítico da página de entrada | sobre as capturas de tela | 4 pontos graves | os 4 corrigidos |

O verificador reprovou um código cujos testes passavam. Os três erros passaram a ter teste.

### Maiores aprendizados

O projeto registrou três lições, uma para cada erro do verificador:

- Uma correção de número não pode mudar onde a coisa física está.
- O servidor precisa aceitar todo valor que a tela deixa digitar.
- Quando a regra diz "oferecer somente isto", teste também a ausência do resto.

### O que poderia ter sido diferente

Esta parte é avaliação, apoiada nos registros.

- **Definir o visual antes.** O revisor marcou como bloqueador a falta do documento de design. O arquivo passou a nascer junto com a primeira fatia, e o visual foi refeito logo depois do piloto.
- **Falar com alguém do setor.** A própria pesquisa lista quatro perguntas que só um laticínio responde.
- **Testar contra o mundo físico mais cedo.** Os testes de correção conferiam os totais e o espaço do caminhão. O caso de dois produtores corrigidos depois da recepção só apareceu com o verificador.
- **Fechar as observações menores.** Algumas das anotadas pelo verificador continuam no código.

## > Os números da construção

| Métrica | Valor |
| --- | --- |
| Commits | 18, dos quais 3 são merges |
| Pull requests | 3, todos com merge |
| Arquivos do aplicativo | 68 |
| Linhas do aplicativo | 4.738, ou 4.359 sem as em branco |
| Arquivos de teste | 17 |
| Linhas de teste | 1.218, ou 1.096 sem as em branco |
| Testes | 82: 59 no Vitest e 23 no navegador |
| Resultado | 82 passaram, nenhum falhou |
| Requisitos escritos | 53: 49 da coleta e 4 da página de entrada |

A contagem de linhas exclui dependências, arquivo de versões, gerados, imagens, Markdown e 7 arquivos de configuração e HTML (126 linhas). Inclui 117 linhas que criam os dados fictícios da demonstração.

**Linhas por parte do aplicativo:** interface 2.562, servidor 824, regras 723, página de entrada 419, demonstração 210.

**Testes por assunto**

| Conjunto | Testes |
| --- | --- |
| Acesso | 6 |
| Cadastro | 7 |
| Regras da coleta | 12 |
| Sincronização | 10 |
| Painel, recepção e fechamento | 16 |
| Contraste e cores | 4 |
| Exemplo da página de entrada | 2 |
| Servidor dentro do navegador | 2 |
| Navegador, de ponta a ponta | 23 |

**Tempo documentado.** Do primeiro commit (24/12/2026, 21:26, horário de Brasília) ao último merge (25/12/2026, 01:03) passaram 3 horas e 37 minutos de calendário. O PR 1 entrou 37 minutos depois do primeiro commit. São intervalos entre commits, não horas trabalhadas. A pesquisa e a especificação aconteceram antes do primeiro commit, e a duração delas não está documentada.

**Desempenho**

| Métrica | Valor |
| --- | --- |
| JavaScript principal | 391 kB, 118 kB comprimido |
| Página de entrada, à parte | 12,1 kB de JavaScript, 4,9 kB comprimido |
| Guardado no celular para abrir sem sinal | 653 KiB em 15 arquivos |
| Demonstração completa em um HTML | 1,81 MB |
| Suíte do navegador | 31,6 s, em sequência |

Tempo de resposta, carga e uso com muitos caminhões não foram medidos.

**Custo operacional.** Não documentado. Nada foi colocado no ar.

**Consumo de tokens.** Leitura do campo de uso da sessão que construiu o Tarro, feita antes deste material. Cobre construção, redesenho e página de entrada.

| Tipo | Tokens |
| --- | --- |
| Entrada sem cache | 182.497 |
| **Saída** | **416.546** |
| Escrita em cache | 1.846.450 |
| Leitura de cache | 28.622.938 |
| Total | 31.068.431 |
| Valor registrado pela sessão | US$ 31,43 |

Como ler esses números:

- 92% do total é leitura de cache, o mesmo contexto relido a cada passo. Para falar do que foi gerado, em texto e código, use a saída. O total sozinho engana.
- US$ 31,43 é o valor que a sessão registra, não uma fatura. O trabalho rodou em um plano de assinatura, então não é dinheiro gasto.
- Não foi confirmado se o campo inclui todos os subagentes, nem se acumula depois de pausas. São números registrados, não uma auditoria.
- A maior parte rodou no Claude Opus 5.6, com um período curto em que se pediu a troca para o Fable 5.2. Não há divisão por modelo.
- Ficaram de fora a criação dos repositórios e tudo o que veio depois da leitura, como este texto.

**Outros números.** O revisor do plano achou 11 pontos antes de existir código. O verificador testou 1.001 valores de tolerância, de 0 a 10%, e não achou erro neles.

## > O que está pronto e o que falta

### Implementado e verificado

Cada item tem teste que passou na última execução.

- Entrada com código e PIN, bloqueio por tentativas e acesso por papel.
- Pacote da rota no celular e viagem aberta sem sinal.
- Teste do leite que bloqueia o volume, régua em litros e divisão entre compartimentos.
- Fila no aparelho, envio automático na volta do sinal e reenvio sem duplicar.
- Correção e anulação com histórico.
- Recepção por compartimento, com diferença e origem do leite reprovado.
- Fechamento por produtor e CSV.
- Cadastro de tanques, rotas e limites.
- Contraste mínimo nos temas claro e escuro.
- Alvos de 48 px e ausência de rolagem lateral em 360 px, na área do motorista e na página de entrada.
- Página de entrada e caminho até o login.

### Implementado, mas não verificado

- Uso em celular físico, com luva, sol e sinal ruim. Os testes rodam no Chromium, com a rede cortada pelo navegador.
- Comportamento no iPhone e no Safari.
- Instalação em servidor real, com HTTPS e cópia de segurança.
- Aderência ao texto oficial da IN 77/2018.
- Volume de uso de um laticínio inteiro.

O verificador anotou estas falhas menores, que continuam no código:

- Se a gravação da abertura falhar no aparelho, "Iniciar viagem" trava sem mensagem.
- O comando que cadastra veículo aceita mais de 12 compartimentos, mas a viagem com ele seria recusada.
- As horas do celular usam sempre o fuso de São Paulo, mesmo com outro configurado.

### Em desenvolvimento

Nada. Não há trabalho aberto no repositório.

### Planejado

Não há roteiro com datas. O repositório registra como pendências, sem compromisso, a conferência da norma no original, o acompanhamento de uma rota real e a definição da tolerância com um laticínio.

### O que falta para uso público

1. Conferir a norma no texto oficial.
2. Acompanhar uma rota real e medir o tempo por parada.
3. Acertar tolerância e formato do CSV com um laticínio.
4. Testar em Android e iPhone físicos.
5. Hospedar com HTTPS, cópia de segurança e monitoramento.
6. Fechar as falhas menores e fazer uma revisão de segurança.
7. Tratar os 4 avisos moderados das ferramentas de construção.
8. Definir termos de uso e tratamento de dados pessoais.

**Limitações atuais**

- Temperatura, medidor de vazão e resultado de laboratório são digitados. Não há conexão com equipamentos.
- O aplicativo não envia WhatsApp sozinho. Ele monta o texto e abre o compartilhamento.
- Não há integração com ERP, preço, pagamento ou nota fiscal.
- Cada instalação atende um laticínio.
- No iPhone, os registros só sobem com o aplicativo aberto.
- A tolerância de 1% na recepção foi escolhida pelos agentes. Não vem da norma e pode ser mudada.
- A Instrução Normativa 77/2018 foi lida por um extrator que resume o texto. Falta conferir o original.
