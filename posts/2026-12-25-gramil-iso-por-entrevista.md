---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: A frase torta de quem faz o serviço
---

Um cliente grande pede o certificado ISO 9001, e a metalúrgica pequena copia o manual de outra empresa. O papel fica bonito e não bate com a oficina. O Gramil tenta o contrário. Ele pergunta coisas como "Saiu peça ruim. Para onde ela vai e quem decide o destino?" e encaixa a resposta, com as palavras de quem contou, em um dos 12 documentos do sistema da qualidade.

Se ninguém respondeu, aparece uma lacuna, e o documento não pode ser aprovado. "Não fazemos isso hoje" também vale como resposta: com dono e data, vira compromisso. Redigir com IA foi descartado porque ela poderia inventar um controle que a fábrica não tem.

![Página do Gramil com uma resposta à esquerda e o documento montado à direita](assets/telas/gramil.webp "A resposta entra no documento com as palavras de quem contou.")

## O texto velho que vencia o novo

O app tinha proteção para duas pessoas mexendo na mesma resposta. O servidor recusava uma gravação baseada em versão antiga. Mesmo assim, um rascunho velho passava por cima do texto novo, porque a tela mandava a versão mais recente junto com o texto antigo. O servidor não via conflito nenhum.

Vale testar o que a tela envia, e não só o que o servidor recusa. A revisão reprovou o app com nove achados, todos com os testes passando, e todos foram corrigidos.

## O que continua em aberto

O Gramil prepara a fábrica, mas não certifica ninguém. O texto oficial da norma, que é pago, não foi lido, e as referências vêm de fontes públicas. Falta uma fábrica, um consultor ou um auditor dizer se os documentos servem.

## Tudo sobre o Gramil

O material completo está aqui embaixo. Abra só o que interessar.

## > O problema e quem já tentou resolver

**Qual problema resolve?** O sistema da qualidade nasce como papel copiado e, passada a auditoria, os registros param.

**Quem enfrenta?** Metalúrgicas e usinagens pequenas, cobradas por um comprador grande e sem equipe de qualidade. Esse é o público escolhido no plano. Nenhuma fábrica foi entrevistada para confirmá-lo.

**Como costuma ser resolvido hoje?** Nas fontes consultadas aparecem estagiários, modelos copiados e sistemas de gestão da qualidade que partem do documento pronto, como Qualyteam, Qualiex, SoftExpert e Docnix. O papel de consultores não foi medido na pesquisa.

**Quais limitações motivaram a solução?** Três casos publicados:

- Uma metalúrgica de 40 pessoas em Juatuba (MG) teve um ano para se certificar ou sair da lista de um cliente. Seis anos depois, os procedimentos descreviam uma prática que já não existia.
- Numa empresa de Maringá (PR), as instruções só ficaram boas quando os operadores foram entrevistados sobre como faziam o serviço.
- Numa laminação já certificada, 29% dos procedimentos estavam obsoletos antes de uma revisão geral.

**Origem da ideia.** É a ideia 15 do "Mapa de startups" de Lurzzo, que reúne 50 ideias. O texto original era: "Faz perguntas à fábrica e monta os documentos do sistema de qualidade". A referência citada era a QMS2GO, dos Estados Unidos. O mapa já registrava o risco: "a documentação pode ficar só na gaveta".

## > Um exemplo de uso, passo a passo

Marta cuida da qualidade da fictícia Ipê Usinagem. Ela chega à pergunta sobre peça ruim e escreve: "Vai pra caixa vermelha com etiqueta. O encarregado decide se retrabalha ou vira sucata, e anota na planilha de refugo." O Gramil sugere "Encarregado" como responsável e "Planilha" como registro. Marta confirma, e o trecho entra no documento PR-05. Semanas depois, a resposta muda: agora uma foto vai junto. O PR-05, já aprovado, avisa que ficou para trás, destaca a parte nova e pede o motivo da versão 2. Na lista do mês aparece "Peça ruim, planilha de refugo", à espera de uma prova.

## > Tudo o que ele faz

**Público-alvo.** Quem cuida da qualidade numa metalúrgica pequena, muitas vezes junto de outra função, e as pessoas que sabem como cada etapa funciona.

**Casos de uso**

- Preparar a primeira certificação dentro do prazo de um comprador.
- Colher do encarregado, da compradora ou da inspetora a parte que cada um conhece.
- Descobrir que um documento aprovado não descreve mais o que se faz.
- Saber o que vence no mês: calibração, fornecedores, manutenção, auditoria interna.

**Jornada principal**

1. A pessoa responsável cria a conta e guarda o código de recuperação.
2. Responde uma pergunta e vê o trecho entrar na folha ao lado.
3. Manda as outras conversas por link. Quem recebe responde do celular, sem conta.
4. Resolve as lacunas, lê e aprova cada documento.
5. Começa a rotina e, a cada mês, diz onde está a prova de cada registro.
6. Antes da auditoria, vê por assunto o que está em dia e o que falta.

**Funcionalidades centrais**

- Entrevista em sete conversas, com 44 perguntas no código. No exemplo aparecem 43, porque algumas dependem de respostas anteriores.
- 12 documentos montados por regras, com a origem de cada trecho.
- Aprovação com versão que não muda mais e aviso quando a resposta muda.
- Rotina mensal de registros, com pendências que não somem.
- Tela de auditoria com 29 assuntos, nas edições 2026 e 2015.

**Funcionalidades secundárias**

- Gravação de áudio de até três minutos e ditado, onde o navegador oferece.
- Aviso de expressão vaga, como "quando dá".
- "Não fazemos isso hoje" vira compromisso, com dono e data.
- Calendário `.ics`, texto pronto para o WhatsApp e impressão das folhas.
- Temas claro e escuro, no computador e no celular.

**Diferenciais observáveis**

- Cada trecho do documento aponta quem contou, quem escreveu e o dia.
- Um documento com lacuna não é aprovado, nem pela API.
- A sugestão de responsável ou de registro só vale depois que a pessoa confirma.

## > Mais telas

![Gramil, no computador: o começo do dia: registros em atraso, prazo e a régua da entrevista](assets/telas/gramil-inicio-computador.webp "O começo do dia: registros em atraso, prazo e a régua da entrevista.")

![Gramil, no computador: a pergunta sobre peça ruim, com o documento ao lado](assets/telas/gramil-entrevista-computador.webp "A pergunta sobre peça ruim, com o documento ao lado.")

![Gramil, no computador: um documento que mudou depois da aprovação, com a origem de cada trecho](assets/telas/gramil-documento-computador.webp "Um documento que mudou depois da aprovação, com a origem de cada trecho.")

![Gramil, no computador: os registros do mês, separados por responsável](assets/telas/gramil-rotina-computador.webp "Os registros do mês, separados por responsável.")

![Gramil, no computador: o que falta para a auditoria, assunto por assunto](assets/telas/gramil-auditoria-computador.webp "O que falta para a auditoria, assunto por assunto.")

![Gramil, no celular: a página de entrada no celular](assets/telas/gramil-apresentacao-celular.webp "A página de entrada no celular.")

![Gramil, no celular: os registros do mês, separados por responsável](assets/telas/gramil-rotina-celular.webp "No celular: os registros do mês, separados por responsável.")

![Gramil, no celular: o convite que o encarregado recebe no celular](assets/telas/gramil-convidado-celular.webp "O convite que o encarregado recebe no celular.")

## > Como funciona por dentro

| Item | O que é usado |
| --- | --- |
| Linguagens | TypeScript, CSS, HTML e SQL |
| Frameworks | React 19 na tela e Hono 5 na API, sobre Node 22 |
| Bibliotecas relevantes | `@noble/hashes`, `lucide-react`, fontes Sofia Sans e Literata; Vite, Vitest, Playwright e Biome no desenvolvimento |
| Banco de dados | SQLite, pelo módulo do próprio Node; `sql.js` na demonstração |
| APIs e integrações | API própria em `/api`; calendário `.ics`; link que abre o WhatsApp com o texto pronto; reconhecimento de voz do navegador |
| Infraestrutura | Um processo Node e um arquivo de banco; conferência no GitHub Actions |
| Autenticação | E-mail e senha com scrypt, sessão de 30 dias em cookie, código de recuperação e links por conversa |
| Armazenamento | Respostas, versões e áudios no mesmo arquivo SQLite |
| Inteligência artificial no produto | Nenhuma |
| Distribuição | Sem deploy. A demonstração é uma página única que roda inteira na aba |

**Arquitetura.** As regras que mudam um resultado ficam em `src/dominio`, sem depender de tela ou banco. O servidor as usa para gravar e recusar; a tela usa as mesmas regras para mostrar a folha enquanto a pessoa digita. A API recebe o banco de fora, por isso roda igual no servidor e dentro do navegador, na demonstração.

**Em linguagem simples.** Pense num formulário em que cada pergunta conhece o parágrafo que ajuda a escrever. Quando a resposta chega, o sistema guarda o texto, o autor e a data. Para mostrar um documento, ele percorre uma receita fixa: põe os títulos, encaixa as respostas e deixa um aviso onde falta uma. Ao aprovar, guarda uma cópia completa, que o próprio banco se recusa a alterar. Depois compara essa cópia com o texto de hoje para saber se algo mudou. A lista do mês nasce do mesmo lugar: se alguém disse que o paquímetro é calibrado a cada 12 meses, o sistema calcula quando cobrar o próximo certificado.

## > Bastidores: bugs, desvios e decisões

**Quem fez o quê.** Lurzzo definiu o experimento, as regras, as levas de projetos e os pedidos de redesign e de página de apresentação. Também autorizou os agentes a aprovar as próprias specs e a fazer merge. Agentes de IA fizeram a pesquisa, a spec, o nome, o código, os testes, as revisões e os merges.

**Como começou?** Com a ideia 15 do mapa, numa leva de quatro apps. O primeiro conteúdo gravado no repositório foi a pesquisa e o plano, antes de qualquer código.

**A decisão que deu forma ao produto.** Na pesquisa, o caso de Maringá mostrou que as instruções melhoraram quando os operadores foram entrevistados. O caso da laminação mostrou o papel envelhecendo. Daí vieram duas regras: nenhuma frase sem uma resposta de origem, e aviso quando a resposta muda.

**Um agente tentou quebrar o plano antes do código.** Ele apontou 4 problemas críticos e 8 altos. Um deles era discreto: se a fábrica imprimisse depois de mudar uma resposta, a folha sairia com a aprovação antiga sobre um texto que ninguém aprovou. O plano passou a imprimir sempre a versão gravada.

**Outro agente reprovou o código pronto.** O veredito foi "reprovado até corrigir", com 9 achados, embora os 53 testes de unidade daquele momento passassem. Todos foram corrigidos antes do merge.

**Bugs interessantes**

- **O rascunho que atravessava contas.** Alguém digitava uma resposta sem salvar e saía. Outra fábrica entrava na mesma aba e via o texto na caixa.
- **O texto velho que vencia o novo.** Um rascunho antigo podia passar por cima do que outra pessoa salvou. A proteção existia, mas a tela mandava a versão mais recente junto com o texto antigo, e o servidor não via conflito.
- **O registro que não nascia.** Uma resposta dada no meio do mês só criava o registro daquele mês se alguém abrisse certas telas antes da virada.
- **A palavra que ninguém disse.** A pessoa escrevia "geralmente", e o aviso dizia: você disse "normalmente".
- **O responsável errado.** Em "o operador separa e o encarregado decide", o aplicativo sugeria o operador, por ser a primeira função citada. O agente que criticou a página de apresentação encontrou o erro usando a demonstração.

**Principais desafios.** O mais trabalhoso no registro foi o tempo: meses que ninguém abriu, calibração já vencida, frequência que muda e reabertura de item. Quatro das regras da rotina no plano tratam só disso, e três dos nove achados da revisão caíram nela ou na auditoria que lê seus registros.

**Soluções descartadas**

- Redação por IA: poderia inventar um controle que a fábrica não tem, e exigiria chave paga.
- Transcrição automática no servidor: também exigiria chave paga.
- Exportar para Word: criaria cópias editáveis fora do controle de versão.
- Postgres: pediria conta ou serviço só para experimentar.
- Calcular a rotina a cada abertura, sem gravar: uma pendência antiga sumiria quando a resposta mudasse.

**Decisões que mudaram o rumo**

- A pesquisa encontrou a edição 2026 da norma, publicada em setembro. O produto passou a usá-la por padrão, com a de 2015 à escolha.
- Lurzzo achou os designs da primeira rodada fracos e aprovou um padrão comum aos apps, com marca própria para cada um. O visual do Gramil foi refeito no PR 2. Um agente que não fez o design apontou 25 problemas, 6 deles graves. Os graves e a maior parte dos outros foram corrigidos; a conferência seguinte foi feita por quem corrigiu.

**Solução particularmente criativa.** Gramil é a ferramenta de traçagem que risca uma linha na peça a uma altura fixa. O risco laranja virou o elemento da marca: marca a posição na régua da entrevista e o trecho novo na folha. Na página de apresentação, um gramil desenhado corre pela tela conforme a resposta ganha relato, responsável e registro.

**Como os agentes participaram? Houve colaboração?** Sim. Um agente principal pesquisou, planejou, programou e fez os merges. Outros, sem ter escrito o que avaliavam, atacaram o plano, revisaram o código e criticaram o visual e a página de apresentação. Um agente coordenador distribuiu os pedidos entre os apps. Em um momento, o limite de uso interrompeu a crítica visual, que foi refeita depois da troca de modelo.

**Maiores aprendizados**

- Testes passando não substituíram um leitor de fora. Os nove achados surgiram com a suíte verde.
- Vale testar o que a tela envia, não só o que o servidor recusa. O conflito de versões falhava nesse espaço.
- A demonstração também é teste. Foi nela que a sugestão errada apareceu.

**O que poderia ter sido diferente?** Uma avaliação, não um registro da época: conversar com uma fábrica e mostrar dois documentos a um consultor antes de escrever 12 modelos. O próprio mapa sugeria esse teste, e ele não foi feito. O sistema visual também poderia ter vindo antes das telas, porque o PR 2 mexeu em 28 arquivos sem mudar regra de negócio.

## > Os números da construção

| Métrica | Valor |
| --- | ---: |
| Commits na `main` | 4, nenhum de merge |
| Commits nos três PRs | 11 |
| Arquivos de código do app | 46 |
| Linhas de código do app | 10.815 |
| Parte em CSS | 2.812 |
| Arquivos e linhas de teste | 8 e 1.255 |
| Testes de regras e API | 71 de 71 passaram |
| Testes de tela | 32 de 32 passaram |
| Conferência no GitHub | passou, cerca de 1 min 30 s |
| Intervalo entre commits | 2 h 37 min |
| Perguntas, conversas, documentos, assuntos | 44, 7, 12, 29 |
| JavaScript da tela | 352,91 kB, 110,65 kB com gzip |
| Página da demonstração | 2,35 MB, 1,02 MB com gzip |

Fora da contagem de código: dependências, configuração, arquivos gerados, dados de exemplo, imagens e textos.

**Tempo.** O intervalo é de calendário, com uma pausa de mais de uma hora entre o primeiro merge e o pedido de redesign. Não representa horas trabalhadas, que não foram documentadas.

**Desempenho.** Tempo de resposta e carga não foram medidos.

**Custos operacionais.** Não há, porque o app não está no ar. O custo de hospedagem não foi estimado.

**Consumo de tokens**, lido por volta de 04:54 UTC de 25/12/2026, antes deste material. Cobre construção, redesign e página de apresentação.

| Entrada sem cache | Saída | Escrita em cache | Leitura de cache | Total |
| ---: | ---: | ---: | ---: | ---: |
| 346.145 | 445.951 | 1.736.644 | 26.315.225 | 28.843.965 |

- Cerca de 91% do total é leitura de cache, ou seja, o mesmo contexto relido a cada passo. Para falar do que foi escrito, use a saída: cerca de 446 mil tokens.
- A sessão registrou US$ 29,61. Não é fatura: o trabalho rodou num plano de assinatura.
- Não está confirmado se o registro inclui todos os subagentes nem se acumula a sessão inteira após pausas. A maior parte rodou no Claude Opus 5.6, com um período curto de pedido de troca para o Fable 5.2, e o consumo não é separado por modelo.

## > O que está pronto e o que falta

**Implementado e verificado** (por teste executado ou conferência registrada)

- Conta, login, recuperação de senha e isolamento entre fábricas.
- Entrevista, convites por link, rascunhos e conflito de versões.
- Montagem, aprovação, comparação e impressão dos documentos.
- Rotina mensal, vencimentos, calendário e tela de auditoria.
- Gravação e envio de áudio, com microfone simulado.
- Página de apresentação e demonstração sem rede.
- Contraste das cores e ausência de rolagem lateral em 390px.

**Implementado, mas não verificado**

- Ditado pelo reconhecimento de voz de cada navegador.
- Gravação com microfone real, em aparelhos reais.
- Assinatura do calendário em aplicativos como Google Agenda e Outlook.
- Abertura da mensagem no WhatsApp instalado.
- Uso atrás de um proxy com HTTPS.
- Correspondência entre os 29 assuntos e o texto oficial da norma.

**Em desenvolvimento**

- Nada além deste material.

**Planejado**

- Não há próxima versão documentada.

**O que falta para uso público**

- Conferência das perguntas e dos documentos por alguém com a norma e experiência de auditoria.
- Teste com pelo menos uma fábrica de verdade.
- Hospedagem com HTTPS, cópia de segurança e monitoramento.
- Termos de uso, política de privacidade e regras de guarda dos áudios, à luz da LGPD.
- Uma forma de excluir a conta e os dados, que ainda não existe.
- Avaliação de segurança e de carga.

**Limitações atuais**

- Áudio não vira texto sozinho, e nenhum lembrete é enviado sozinho.
- O texto oficial da norma, que é pago, não foi lido. Os números e datas vêm de fontes públicas.
- Há um gestor por fábrica, sem permissões por pessoa.
- Nenhuma fábrica, consultor ou auditor avaliou o produto.
- Um convite repetido para a mesma pessoa não cancela o anterior.
