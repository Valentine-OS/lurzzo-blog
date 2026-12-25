---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: Escrever "nunca" no plano não impede o erro
---

A equipe chega à obra na segunda-feira e fica na portaria por causa de um certificado vencido no sábado. O Tapume é para a empreiteira pequena descobrir isso antes. A pessoa cola a lista de documentos que a construtora mandou, e o app mostra quem pode entrar na data marcada, quem não pode e por quê.

Na tela, cada trabalhador é uma tábua da cerca. Porta aberta quer dizer documentos em dia.

![Página do Tapume com uma cerca de portas abertas e uma fechada](assets/telas/tapume.webp "Porta aberta, documentos em dia. Tadeu vai ter que esperar.")

## Onze linhas que sumiram

O plano tinha uma regra em destaque: nunca fazer sumir uma linha que o app não entendeu. A primeira versão descartava "COMPROVANTE DE ENDEREÇO DO TRABALHADOR", porque as maiúsculas pareciam título de seção. De "Certificados NR-06/18/35", lia só a NR-06.

O revisor chegou com listas escritas de outro jeito e mostrou 11 linhas assim. A correção mudou a pergunta. Em vez de olhar só o que foi reconhecido, o leitor olha o que sobrou: qualquer palavra restante devolve a linha para a pessoa decidir.

Dá mais trabalho. Em troca, ninguém parece liberado sem um documento que a obra pediu.

## O que continua em aberto

Datas e resultados são digitados, porque o app não lê os arquivos. Dois prazos na mesma linha ainda confundem o leitor. A tabela de validade precisa da conferência de um profissional de segurança do trabalho, e nenhuma empreiteira usou o Tapume.

## Tudo sobre o Tapume

O material completo está aqui embaixo. Abra só o que interessar.

## > O problema e quem já tentou resolver

- **Qual problema resolve:** a construtora confere os papéis da empresa e de cada trabalhador antes de liberar a entrada. Cada contratante tem lista, prazos e canal de envio próprios. Um documento vencido ou ausente barra a pessoa.
- **Quem enfrenta:** o escritório de empreiteiras que trabalham para mais de uma construtora. Isso é uma hipótese apoiada em pesquisa de mesa. Nenhuma empreiteira foi entrevistada.
- **Como costuma ser resolvido:** a especificação supõe pastas e WhatsApp, com conferência papel por papel. Os sistemas encontrados na pesquisa atendem quem contrata, e a empreiteira só alimenta o portal de cada cliente.
- **O que motivou a solução:** o guia público da Votorantim Cimentos informa análise de 3 dias úteis, que recomeça a cada recusa, e bloqueio do CPF na catraca por documento pendente. O da MRS prevê desmobilizar o trabalhador quando um documento vence. As duas são empresas grandes e não são construtoras: mostram o processo, não uma amostra do cliente.
- **Origem da ideia:** é a ideia 8 do "Mapa de startups" de Lurzzo, que reúne 50 ideias. O mapa foi usado como ponto de partida, e a versão brasileira nasceu da pesquisa.

## > Um exemplo de uso, passo a passo

Com dados inventados.

Marta cuida do escritório da Alvenaria Jacarandá. A obra Residencial Ipê começa em 1º de janeiro de 2027, e hoje é 25 de dezembro. Marta abre o painel e vê que 3 das 6 pessoas da equipe estão em dia. O certificado do FGTS da empresa ainda vale, mas vence em 29 de dezembro, antes da entrada. O Tapume marca a pendência hoje e a coloca no topo da lista. Marta pode gerar um pacote com as 3 pessoas em dia, mas só depois de confirmar que a relação vai declarar a falta da empresa.

## > Tudo o que ele faz

- **Público-alvo:** a pessoa do escritório de uma empreiteira pequena. No computador, confere a obra inteira; no celular, resolve uma pendência de cada vez.
- **Casos de uso:** preparar a equipe para uma obra nova; acompanhar vencimentos em várias obras; responder a um documento recusado; montar o pacote de entrega.

**Jornada principal**

1. Criar a conta e a obra, com a data de entrada.
2. Colar a lista da construtora e decidir o que o aplicativo não entendeu.
3. Cadastrar a equipe e os documentos.
4. Ver quem entra e resolver as pendências.
5. Gerar o ZIP, enviar pelo canal da construtora e marcar como enviado.
6. Registrar quem a construtora liberou.

**Funcionalidades centrais**

- Leitura da lista em texto livre, com documento, prazo e responsável.
- Avaliação na data da entrada, com regras das normas regulamentadoras: carga horária mínima, renovação, treinamento presencial e aptidão para altura no exame (ASO).
- A "cerca": uma porta por trabalhador, aberta ou fechada.
- Pacote em ZIP com relação em PDF.

**Funcionalidades secundárias**

- Lista do que resolver primeiro e calendário assinável de vencimentos.
- Texto pronto para avisar o trabalhador no WhatsApp.
- Registro de recusa, envio e liberação. Documento trocado depois da liberação pede novo envio.
- Tema claro e escuro.
- Página inicial em que o visitante move o dia da entrada ou troca a lista e vê as portas mudarem.

**Diferenciais observáveis**

- Diz "vence antes da entrada", e não só "em dia".
- Não descarta em silêncio uma linha que não entendeu: sem uma decisão, a lista não é gravada.
- Diz na própria página o que não faz.

## > Mais telas

![Tapume, no computador: a lista colada e, ao lado, o que o aplicativo entendeu](assets/telas/tapume-landing-lista-computador.webp "A lista colada e, ao lado, o que o aplicativo entendeu.")

![Tapume, no computador: o conteúdo do pacote, visto pela porta aberta](assets/telas/tapume-landing-pacote-computador.webp "O conteúdo do pacote, visto pela porta aberta.")

![Tapume, no computador: arraste a entrada para fevereiro e as portas começam a fechar](assets/telas/tapume-landing-portas-fechadas-computador.webp "Arraste a entrada para fevereiro e as portas começam a fechar.")

![Tapume, no computador: três obras, cada uma com a sua cerca](assets/telas/tapume-painel-computador.webp "Três obras, cada uma com a sua cerca.")

![Tapume, no computador: uma obra por dentro: a cerca e os documentos da empresa](assets/telas/tapume-obra-computador.webp "Uma obra por dentro: a cerca e os documentos da empresa.")

![Tapume, no computador: o pacote sendo montado, com a pendência da empresa à mostra](assets/telas/tapume-pacotes-computador.webp "O pacote sendo montado, com a pendência da empresa à mostra.")

![Tapume, no celular: a página de entrada no celular](assets/telas/tapume-landing-celular.webp "A página de entrada no celular.")

![Tapume, no celular: três obras, cada uma com a sua cerca](assets/telas/tapume-painel-celular.webp "No celular: três obras, cada uma com a sua cerca.")

![Tapume, no celular: uma obra por dentro: a cerca e os documentos da empresa](assets/telas/tapume-obra-celular.webp "No celular: uma obra por dentro: a cerca e os documentos da empresa.")

## > Como funciona por dentro

- **Linguagens:** TypeScript, CSS e SQL.
- **Frameworks:** Hono 5 no servidor e React 19 na tela.
- **Bibliotecas relevantes:** pdf-lib (relação em PDF), fflate (ZIP), @noble/hashes (senhas e sessões), lucide-react (ícones). Vite, Vitest, Playwright e Biome no desenvolvimento.
- **Banco de dados:** SQLite, pelo módulo `node:sqlite` do Node. A demonstração usa sql.js, o SQLite compilado para rodar no navegador.
- **APIs e integrações:** nenhuma com credencial. Há um link que abre o WhatsApp com o texto escrito e um calendário no formato iCalendar.
- **Infraestrutura:** um processo Node 22.18 ou mais novo e um arquivo de banco. Nada está hospedado. O GitHub Actions confere cada PR.
- **Autenticação:** e-mail e senha. A senha é guardada com scrypt, e a sessão fica em um cookie inacessível a scripts, com só o hash do token no banco. Dez falhas em 15 minutos bloqueiam novas tentativas.
- **Armazenamento:** PDF, JPEG e PNG de até 10 MB, dentro do próprio SQLite. A escolha evita separar o backup dos arquivos do backup do banco.
- **Inteligência artificial no produto:** nenhuma. O leitor da lista usa expressões regulares e regras escritas. A IA participou da construção, não do funcionamento.
- **Distribuição e deployment:** não houve deploy. Existem o modo servidor (`npm run build` e `npm start`) e uma demonstração em um único arquivo HTML.

**Funcionamento da arquitetura**

As regras ficam em `src/dominio`, em funções que recebem a data de hoje e não acessam banco nem rede. A API busca os dados da empresa da sessão, chama essas funções e devolve o resultado. Nenhum "em dia" é gravado: a situação é recalculada a cada leitura.

**Em linguagem acessível**

Pense em um porteiro muito metódico. A lista da construtora é o que ele precisa pedir. O cadastro é a gaveta de pastas da empreiteira. Para cada pessoa, ele pega a lista, abre a pasta e pergunta: este papel existe, tem arquivo, foi aceito e ainda vale no dia da entrada? Se todas as respostas forem sim, a porta abre. Ele não anota "liberado" para consultar amanhã. Refaz a pergunta toda vez, porque amanhã um papel pode ter vencido.

A demonstração usa um truque: o mesmo servidor e o mesmo banco rodam dentro da aba do navegador. Não é uma imitação das telas. São as mesmas regras, com dados fictícios que somem ao recarregar.

## > Bastidores: bugs, desvios e decisões

**Quem fez o quê.** Lurzzo definiu o experimento, as regras, as levas de projetos, o pedido de redesign e o de página inicial. Agentes de IA fizeram a pesquisa, a especificação, o código, as revisões e o merge. A autorização para os agentes aprovarem a própria especificação está registrada no plano.

**Como começou.** O Tapume saiu na quarta leva do experimento. O primeiro commit já traz a pesquisa e o plano, junto com uma base de conta, sessão e banco copiada da Véspera, outro aplicativo do mesmo experimento. Ainda não havia regra de documento nem tela.

**Principais desafios**

- **Datas que se cruzam.** Há a data de hoje, a da entrada, a impressa no papel, o prazo da obra e o teto da norma. A regra final usa a menor validade e não deixa a obra esticar o teto.
- **Um certificado que nunca chega a tempo.** O CRF do FGTS dura 30 dias. Para uma obra daqui a 45, nem um emitido hoje serviria. Tratar isso como pendência deixaria a pessoa presa em um problema sem solução. O aplicativo passou a dizer "renove perto da entrada".
- **Texto livre.** Cada lista tem um jeito de escrever, e foi nesse ponto que apareceu o pior erro.

**Bugs interessantes**

1. **O leitor que apagava documentos.** A regra "nunca fazer sumir uma linha que o app não entendeu" já estava escrita no plano. Mesmo assim, a primeira versão descartava "COMPROVANTE DE ENDEREÇO DO TRABALHADOR", porque achava que era um título de seção. De "Certificados NR-06/18/35", lia só a NR-06. A revisão independente mostrou 11 linhas assim. A correção mudou o critério: qualquer palavra que sobra devolve a linha para a pessoa.
2. **O documento vencido que aparecia em dia.** Se a obra pedisse prazo de 90 dias para o CRF do FGTS, que dura 30, o aplicativo aceitava os 90.
3. **O clique que apagava a história.** Desligar uma pessoa por engano e readmitir perdia as obras, a data de entrada e a liberação.
4. **O painel que apontava a obra errada.** Com a pessoa em duas obras, a lista mostrava a data da que parava depois.
5. **O caractere que parecia arquivo corrompido.** A pdf-lib traz nos seus textos o caractere U+FFFD, usado para marcar texto ilegível. Dentro da página única, ele fez a publicação da demonstração ser recusada. A solução foi trocá-lo pelo código equivalente depois da minificação.

**Soluções descartadas**

- Guardar arquivos em pasta, no disco: separaria o backup e não existiria na demonstração.
- Ler data e tipo dentro do PDF: "erro silencioso custa uma entrada barrada".
- Consultar certidões automaticamente: esbarra em captcha e credencial.
- Vermelho para o que barra: ao lado do rosa do madeirite, não se distingue como estado. O que barra virou selo escuro com desenho e texto.

**Decisões que alteraram o rumo**

- **Ficar do lado de quem é cobrado.** Os produtos encontrados no Brasil atendiam quem contrata.
- **A crítica do plano antes do código.** Um agente separado leu o plano e apontou 5 falhas críticas e 8 altas. Entre as críticas: um exame "inapto" novo não derrubava o "apto" antigo, e atividade em branco contava como liberada. As regras mudaram antes de existir código de avaliação.
- **O redesign.** Lurzzo achou os designs fracos e aprovou um padrão único para os aplicativos. A cerca ficou, e o resto foi refeito.

**Solução particularmente criativa.** A tela principal é o próprio tapume. Cada trabalhador é uma tábua, e porta aberta quer dizer documentos em dia. Na página inicial, uma régua muda o dia da entrada e as portas abrem ou fecham com as mesmas regras do aplicativo. As tábuas deitadas representam os prazos em escala, e a lista colada "corta" a tábua quando a construtora pede menos tempo.

**Colaboração entre agentes.** Um agente principal conduziu a thread do aplicativo. Outros entraram em momentos definidos, sem ter feito o trabalho que avaliavam:

| Momento | O que o outro agente achou |
| --- | --- |
| Crítica do plano | 5 falhas críticas e 8 altas |
| Revisão do código | 4 erros de comportamento e uma lista de observações menores |
| Crítica do redesign | 12 pontos |
| Crítica da página inicial | 15 pontos |

Um agente coordenador repassava os pedidos de Lurzzo e cuidava dos 22 aplicativos. Durante o redesign, o trabalho parou por limite de uso logo depois de Lurzzo pedir a troca de modelo para o Fable 5.2. Lurzzo pediu a volta ao Opus 5.6, e o trabalho continuou.

Um exemplo do valor da crítica: a primeira versão da página inicial dizia usar a conta do aplicativo, mas mudar a lista não mudava as portas. O crítico testou, trocando o prazo do exame de 6 para 3 meses, e nada aconteceu. As duas partes foram ligadas antes do merge.

**Maiores aprendizados**

- Escrever "nunca" no plano não impede o erro. O que o encontrou foi alguém tentando quebrar a regra com linhas reais.
- Quem constrói testa os exemplos em que pensou. Quem revisa traz outros.
- Mostrar o que não foi entendido vale mais do que acertar quase tudo e esconder o resto.

**O que poderia ter sido diferente** (avaliação do agente que construiu)

- Conversar com uma empreiteira antes de escrever o plano. Toda a evidência é de mesa.
- Juntar listas reais de construtoras antes de escrever o leitor. As 11 linhas da revisão teriam sido casos de teste desde o começo.
- Ter a tabela de prazos conferida por um profissional. As normas foram lidas por extrator de texto, e as portarias de 2026, por resumos de terceiros.
- Não ligar a verificação automática antes de haver o que verificar: a primeira execução falhou no lint, no commit que só tinha plano e base.

## > Os números da construção

| Métrica | Valor |
| --- | --- |
| Commits | 17, sendo 3 merges |
| Pull requests | 3, todos com merge |
| Código do app | 45 arquivos, 8.542 linhas (8.200 sem as vazias) |
| Parte em CSS | 1.776 linhas |
| Testes | 9 arquivos, 1.039 linhas (970 sem as vazias) |
| Testes de regra, API e design | 121 de 121 passaram, em 3,2 s |
| Testes no navegador | 6 de 6 passaram, em 9,6 s |
| Tipos e lint | sem erros, 59 arquivos no lint |
| Verificação automática | 9 execuções, 8 com sucesso; de 55 a 86 s nas que passaram |
| Intervalo no calendário | de 01:30 a 04:08 UTC de 25/12/2026, 2 h 38 min |
| Tamanho da página | 314 kB de JavaScript, 98 kB comprimido |
| Demonstração | um HTML de 2,4 MB, 971 kB comprimido |
| Leitura de uma lista de 200 linhas | mediana de 0,8 ms em 101 repetições |

**O que a contagem inclui.** Comentários contam. Ficaram fora dependências, lockfile, arquivos gerados, configuração, imagens, Markdown e dados de exemplo.

**Sobre o tempo.** O intervalo entre commits não mede horas trabalhadas. Houve pausas entre as entregas, e a pesquisa começou antes do primeiro commit.

**Sobre os 121 testes.** Eles incluem 35 verificações de design, quase todas de contraste entre pares de cores.

**Consumo de tokens**

Leitura do registro da sessão em 25/12/2026, por volta de 04:54 UTC, antes deste material. Cobre construção, redesign e página inicial.

| Entrada sem cache | Saída | Escrita em cache | Leitura de cache | Total |
| ---: | ---: | ---: | ---: | ---: |
| 484.608 | 415.470 | 1.908.288 | 24.008.288 | 26.816.654 |

- Cerca de 90% do total é leitura de cache: o mesmo contexto relido a cada passo. Para falar do que foi gerado, use a saída, de 415 mil tokens.
- O registro mostra US$ 29,55. Isso não é uma fatura nem dinheiro gasto: o trabalho rodou dentro de um plano de assinatura.
- Não está confirmado se o registro inclui todos os subagentes, nem se acumula a sessão inteira depois de pausas. É o número registrado, não uma auditoria.
- A maior parte rodou no Claude Opus 5.6. O registro não separa o consumo por modelo.

**Custos operacionais:** não documentados. O aplicativo não está hospedado.

**Outros números:** 32 critérios de aceite no plano, 13 regras de "nunca pode acontecer" e 27 tipos de documento no catálogo.

## > O que está pronto e o que falta

**Implementado e verificado** (com teste que passou ou conferência registrada)

- Conta, sessão e isolamento entre empresas.
- Leitura da lista, com devolução do que não foi entendido.
- Avaliação na data da entrada e as regras das normas incluídas nos testes. O teste confere o código contra a tabela da pesquisa, não a tabela contra a lei.
- Pacote em ZIP com relação, envio, liberação e recusa.
- Lista do que resolver e conteúdo do calendário, sem CPF nem sobrenome.
- Caminho completo no navegador, da página inicial ao pacote enviado, no computador e no celular.
- Contraste das cores nos dois temas, por cálculo.

**Implementado, mas não verificado**

- Calendário assinado em um serviço real, como o Google Agenda.
- Mensagem aberta em um WhatsApp real. Conferimos o texto e o link.
- Servidor atrás de HTTPS e de proxy.
- Limite de 200 MB por pacote: existe no código, sem teste.
- Uso com leitor de tela.
- Uso com muitas empresas, pessoas e arquivos ao mesmo tempo.

**Em desenvolvimento**

- Nada em andamento.

**Planejado**

- Não há roteiro documentado. O plano só registra o que ficou fora do escopo.

**O que falta para uso público**

1. Conferência da tabela de prazos por um profissional de segurança do trabalho.
2. Teste com empreiteiras e listas reais.
3. Hospedagem com HTTPS, backup e disco cifrado, porque há dado de saúde.
4. Política de privacidade e revisão jurídica do tratamento de dados.
5. Recuperação de senha e mais de um usuário por empresa.
6. Consulta da marca no INPI, que não foi feita.

**Limitações atuais**

- Não envia nada, não consulta certidões e não lê os arquivos. Datas e resultados são digitados, e um erro de digitação vira um resultado errado.
- A tabela de prazos ainda precisa da conferência de um profissional de segurança do trabalho.
- Não há recuperação de senha por e-mail nem mais de um usuário por empresa.
- Os arquivos não são cifrados no banco, e o ASO é dado de saúde.
- Dois prazos na mesma linha confundem o leitor: "CRF do FGTS (30 dias), CND federal (180 dias)" sugere 30 dias para os dois.
- "NR-35 para todos os funcionários" é cobrada só de quem trabalha em altura, sem aviso.
