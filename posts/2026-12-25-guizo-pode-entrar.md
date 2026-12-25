---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: A vacina está em dia. O cachorro pode entrar?
---

Bartolomeu, um golden fictício, vai se hospedar por seis noites. A vacina contra raiva vence em quatro dias. No papel, hoje, está tudo em dia. No Guizo, a recepção põe a data de saída e vê "Não pode entrar", com o motivo. Para cada pet há três respostas possíveis: pode, não pode ou falta confirmar.

A terceira é a mais útil. Em vez de fingir certeza ou travar tudo, ela pede que alguém olhe a carteirinha e registre que viu. Assim a creche pode começar sem depender de nenhum veterinário cadastrado.

![Página de entrada do Guizo com cinco pets atrás de um muro e a resposta Pode entrar](assets/telas/guizo.webp "A página de entrada do Guizo. O visitante escolhe quem chegou, e a resposta muda a cor da tela.")

## A vacina que cancelava a própria espera

A regra dizia para avaliar cada dose e ficar com a melhor. Um pet que tomou o reforço hoje deveria esperar um dia. Só que a dose do ano passado ainda valia, o sistema ficaria com ela, e a espera sumiria. Um agente achou esse furo lendo o plano, antes de existir código. Entre a regra errada e a corrigida passaram 1 minuto e 52 segundos.

Nem tudo saiu tão barato. Uma função para liberar a carteira a uma segunda casa existia e passava nos testes, mas nenhuma tela a chamava. Foi preciso alguém abrir o app como tutor para notar que faltava o botão.

## O que continua em aberto

Os prazos vêm de regras publicadas por casas brasileiras, sem revisão de um veterinário. O registro profissional é conferido à mão. Nenhuma creche usou o Guizo.

## Tudo sobre o Guizo

O material completo está aqui embaixo. Abra só o que interessar.

## > O problema e quem já tentou resolver

**Qual problema resolve?** A equipe da creche decide na hora, lendo papel, se um animal está protegido para aquelas datas. Dois erros passam fácil: a vacina que vence durante a estadia e a espera depois da dose.

**Quem enfrenta?** A recepção de creches e hotéis, o tutor que descobre a vacina vencida no dia da viagem e o veterinário, cuja assinatura no papel ninguém confere.

**Como se resolve hoje?** Pela carteirinha de papel. Das cinco casas brasileiras pesquisadas em páginas públicas, todas pedem vacinas, mas com listas e prazos diferentes. Uma exige assinatura e carimbo do veterinário; outra pede que o tutor declare que está em dia.

**Que limitações motivaram a solução?** O papel não calcula. Uma das casas publica espera de 21 dias para gripe oral ou injetável e de 3 dias para a intranasal, e não deixa entrar no dia do reforço. São regras que alguém precisa lembrar no balcão. A pesquisa também não achou produto brasileiro em que a creche defina a regra e receba a resposta pronta. A busca foi curta e não prova que não exista.

**Origem da ideia.** Ideia 19 do "Mapa de startups" de Lurzzo, "Carteira digital de vacinas do pet". O mapa já apontava o risco: a carteira só vale se clínicas e hotéis usarem.

**O que não foi feito.** Nenhuma creche, clínica ou tutor foi entrevistado. O problema está sustentado por páginas públicas, não por conversas.

## > Um exemplo de uso, passo a passo

Bartolomeu, um golden fictício, vai se hospedar por seis noites. A antirrábica dele vence em quatro dias. No papel, hoje, está tudo em dia. No Guizo, a recepção põe a data de saída e vê "Não pode entrar", com o motivo: a raiva vence antes da saída. Com quatro noites, a resposta seria "Pode entrar". A tela abre o WhatsApp com o aviso escrito, e o tutor sabe qual vacina renovar.

## > Tudo o que ele faz

**Público-alvo.** Creches e hotéis de pets, como quem decide. Tutores e veterinários, como quem alimenta a carteira.

**Casos de uso**

- Conferir um pet que chegou, para passar o dia ou se hospedar.
- Descobrir antes da reserva que uma vacina vence no meio da viagem.
- Ver quem da turma tem vacina vencendo nos próximos 30 dias e avisar o tutor.
- Levar a mesma carteira a uma segunda casa.
- Assinar, devolver ou anular uma dose.

**Jornada principal**

1. A creche cria a conta, ajusta as regras e manda um link aos clientes.
2. O tutor abre o link no celular, cria a carteira do pet e copia as doses.
3. O tutor manda outro link ao veterinário, que completa os dados e assina.
4. Na chegada, a recepção lê o código e escolhe as datas da estadia.
5. A tela responde com o motivo, e a equipe registra a entrada.

**Funcionalidades centrais**

- Decisão por estadia, com o motivo de cada vacina exigida.
- Regras por casa: exigida, recomendada ou não pedida, por quantos meses vale e quantos dias esperar.
- Régua do tempo, que põe as vacinas e a estadia no mesmo eixo.
- Carteira do tutor sem conta, com código e QR.
- Assinatura do veterinário, que depende da conferência do CRMV.
- Registro de entradas, recusas e exceções. O servidor refaz a conta antes de gravar.

**Funcionalidades secundárias**

- Mensagem de WhatsApp pronta, com o pet, a vacina e a data.
- Lembrete do reforço em arquivo de agenda.
- Foto da carteirinha, reduzida e sem metadados.
- Retrato do pet, desenhado a partir do pelo, das orelhas e das manchas.
- Troca do código e do link do tutor, e fim do acesso de uma casa.
- Impressão das entradas, tema claro e escuro.

**Diferenciais observáveis**

- A resposta muda com as datas da estadia, não só com o dia de hoje.
- "Falta confirmar" existe como resposta. O sistema é útil mesmo quando o veterinário não participa.
- Dose sem assinatura válida nunca aparece como confirmada.
- A landing usa a mesma função de decisão da recepção.

## > Mais telas

![Guizo, no computador: bartolomeu quer ficar seis noites. A vacina não deixa](assets/telas/guizo-landing-nao-pode-computador.webp "Bartolomeu quer ficar seis noites. A vacina não deixa.")

![Guizo, no computador: o controle de noites e a régua das vacinas](assets/telas/guizo-landing-estadia-computador.webp "O controle de noites e a régua das vacinas.")

![Guizo, no computador: a recepção, com quem precisa de atenção primeiro](assets/telas/guizo-recepcao-computador.webp "A recepção, com quem precisa de atenção primeiro.")

![Guizo, no computador: a resposta para Jurema, ainda na espera depois da vacina de gripe](assets/telas/guizo-resposta-nao-pode-computador.webp "A resposta para Jurema, ainda na espera depois da vacina de gripe.")

![Guizo, no computador: o formulário em que o veterinário assina uma dose](assets/telas/guizo-veterinario-computador.webp "O formulário em que o veterinário assina uma dose.")

![Guizo, no computador: a tela de acesso da creche](assets/telas/guizo-entrada-computador.webp "A tela de acesso da creche.")

![Guizo, no celular: a página de entrada no celular](assets/telas/guizo-landing-celular.webp "A página de entrada no celular.")

![Guizo, no celular: a recepção, com quem precisa de atenção primeiro](assets/telas/guizo-recepcao-celular.webp "No celular: a recepção, com quem precisa de atenção primeiro.")

![Guizo, no celular: a resposta para Jurema, ainda na espera depois da vacina de gripe](assets/telas/guizo-resposta-nao-pode-celular.webp "No celular: a resposta para Jurema, ainda na espera depois da vacina de gripe.")

![Guizo, no celular: o passe do tutor, em forma de plaquinha de coleira](assets/telas/guizo-tutor-celular.webp "O passe do tutor, em forma de plaquinha de coleira.")

## > Como funciona por dentro

| Item | O que o projeto usa |
| --- | --- |
| Linguagens | TypeScript e CSS. O Node executa o TypeScript direto, sem compilar o servidor |
| Frameworks | Hono 5 na API, React 19 na tela, Vite 8 na construção |
| Bibliotecas relevantes | `@noble/hashes` (selo e senhas), `jsqr` (leitura do QR), `qrcode-generator`, `lucide-react` (ícones), sql.js (demonstração) |
| Qualidade | Vitest 5, Playwright 1.63, Biome 2 |
| Banco de dados | SQLite, pelo módulo embutido no Node 22 |
| APIs e integrações | nenhum serviço externo é chamado. WhatsApp e busca do CFMV são links que a pessoa abre |
| Infraestrutura | um processo e um arquivo de banco. Nada está hospedado |
| Autenticação | casa e veterinário: e-mail e senha com scrypt, sessão de 30 dias em cookie. Tutor: um link secreto, sem conta |
| Armazenamento | tudo no SQLite, inclusive as fotos, de até 400 KB cada |
| Inteligência artificial no produto | nenhuma. A IA participou do desenvolvimento, não do funcionamento |
| Distribuição | sem deploy. Há uma demonstração em um único arquivo HTML |

**Como o sistema funciona, em linguagem simples.** O coração é uma função que recebe três coisas: as doses do pet, as regras da casa e as datas da estadia. Ela olha cada vacina exigida e procura a melhor dose. Depois pergunta se a dose vale até a saída, se ainda está no período de espera e se um veterinário conferido assinou. Se tudo passa, "Pode entrar". Se só falta assinatura válida, "Falta confirmar". Qualquer outro problema vira "Não pode entrar".

A função não conhece banco nem tela, então os testes a exercitam sozinha. A API cuida de quem pode ver o quê. Quem lê o QR sem conta vê nome, espécie, retrato e validade das vacinas; o nome do tutor e a foto da carteirinha só aparecem para a casa que ele autorizou.

Quando o veterinário assina, o servidor calcula um selo a partir dos campos da dose e de uma chave guardada fora do banco. A cada leitura, o selo é refeito. Se alguém mexeu na dose direto no banco, os dois não batem, e a dose deixa de contar.

A demonstração roda a mesma API dentro do navegador, com um SQLite em WebAssembly. Não é uma maquete: são as mesmas regras e as mesmas telas, com dados que somem ao recarregar.

**Estratégia de deployment.** O README descreve a instalação em um servidor com HTTPS e cópia do banco e da chave em lugares diferentes. Nenhum ambiente foi publicado.

## > Bastidores: bugs, desvios e decisões

**Quem fez o quê.** Lurzzo definiu o experimento, as regras, as levas de projetos, o pedido de redesign e o da landing. Também autorizou os agentes a aprovar specs e fazer merge. Agentes de IA fizeram a pesquisa, a spec, o design, o código, os testes, as revisões e os merges. O nome Guizo, o sininho da coleira, foi escolha do agente.

### Como começou

O Guizo entrou na terceira leva do experimento, junto com um relatório de ronda e uma entrega de contracheques. A pesquisa veio antes do código: cinco casas brasileiras, normas do conselho de veterinária, diretrizes internacionais de vacinação e concorrentes. Dela saiu a decisão que define o produto: a regra é de cada casa, não do sistema.

A base técnica não nasceu do zero. O acesso ao banco, a sessão e a demonstração em página única foram reaproveitados da Véspera, outro projeto do experimento.

### Os principais desafios

1. **Fazer valer com uma ponta só.** O risco da ideia era depender de clínicas e hotéis ao mesmo tempo. A saída foi a resposta "Falta confirmar": a equipe confere o papel, registra que viu, e a casa já ganha uma lista de vencimentos.
2. **Definir em que confiar.** Ter um número de CRMV não prova quem é a pessoa, porque ele está escrito em qualquer carteirinha. O comando que libera um veterinário exige escrever como ele foi identificado.
3. **Mostrar uma conta de datas em segundos.** A resposta foi a régua, que se aproxima quando algo vence perto da estadia.

### Bugs interessantes

**A vacina que anulava a própria espera.** Antes de existir código, um segundo agente recebeu a spec com a tarefa de quebrá-la. Ele achou um furo na regra. A spec mandava avaliar cada dose sozinha e ficar com a melhor. Um pet que tomou o reforço hoje deveria esperar um dia, mas a dose do ano passado ainda valia, o sistema ficaria com ela, e a espera sumiria. A correção foi tratar a espera como sendo do animal, não da dose.

**A rota que ninguém chamava.** A API sabia autorizar uma segunda casa a ver uma carteira, mas nenhuma tela usava essa rota. Os 36 testes que existiam na hora passavam. O revisor independente abriu o navegador como tutor e percebeu que a pessoa teria de criar outra carteira, sem as doses assinadas. Era justamente o risco central da ideia.

**O GPS escondido depois da foto.** O servidor recusava fotos com metadados, mas parava de procurar quando a imagem começava. Um segmento EXIF colocado depois passava. A leitura agora percorre o arquivo até o fim.

**A caixa azul da landing.** Uma classe de CSS foi renomeada para evitar conflito com o app e caiu em outro nome já usado. Apareceu uma caixa azul no topo, e o texto sobre a página vermelha ficou com contraste de 1,11, quando o mínimo é 4,5. O agente crítico apontou pelas capturas e pelo código. Depois disso, os nomes das duas folhas de estilo foram comparados.

### Soluções descartadas

| Descartada | Motivo registrado |
| --- | --- |
| Guardar as doses como um bloco só por pet | não deixaria assinar nem anular uma dose sozinha |
| Assinatura ICP-Brasil | exige certificado pago de cada veterinário |
| Código sequencial no passe | daria para adivinhar o próximo |
| Consulta automática de CRMV | depende de serviço pago |
| Ler a etiqueta da vacina por foto | depende de serviço de visão com credencial |
| Verde para "pode entrar" | parte das pessoas o confunde com o vermelho |

### Decisões que mudaram o rumo

- **O tutor não tem conta.** O link é a chave da carteira. Facilita a entrada e cobra um preço: quem perde o link não o recupera.
- **Dose assinada não se edita.** Só quem assinou pode anular, com motivo.
- **O redesign.** Lurzzo achou os visuais dos apps fracos e aprovou um padrão único, com marca própria para cada produto. No Guizo, isso trouxe o tema escuro e juntou motivo, data e botão em um bloco só. Antes, a resposta dizia "Gripe: em espera", sem dizer até quando.
- **A landing virou a pergunta.** O título "Leu o código, sabe se entra." deu lugar a "Pode entrar?", com os pets espiando por cima do muro da creche.

### Uma solução criativa

As respostas não usam o semáforo. As cores saem de uma quadra: amarelo de bola de tênis para "pode entrar", azul de quadra dura para "falta confirmar" e saibro para "não pode". Elas se separam também pela luminosidade, e cada uma tem símbolo e frase próprios. Na landing, a página inteira toma a cor da resposta.

### Como os agentes participaram

Houve colaboração entre agentes, com papéis separados:

| Papel | O que entregou |
| --- | --- |
| Agente principal | pesquisa, spec, código, testes, PRs e merges |
| Agente que ataca a spec | 3 problemas críticos e 5 altos, antes do código |
| Agente revisor | 5 achados com prova e 13 observações, depois do código |
| Agente crítico do visual | 10 achados nas capturas do app |
| Agente crítico da landing | 11 achados, incluindo a caixa azul e uma promessa imprecisa sobre dados |
| Agente coordenador | distribuiu os pedidos de Lurzzo entre os projetos |

O trabalho não foi contínuo. Durante o redesign, a sessão bateu no limite de uso, e o primeiro crítico visual parou no meio. A crítica foi refeita depois de voltar para o Claude Opus 5.6.

### Maiores aprendizados

- Atacar a spec antes do código saiu barato: o furo da espera foi corrigido em texto, não em produção.
- Teste verde não prova que a pessoa consegue usar. A função existia e passava nos testes, mas faltava o botão.
- Quem revisa precisa abrir o produto. Os dois primeiros achados da revisão vieram de usar as telas como tutor, não só de ler o código.

### O que poderia ter sido diferente

- Conversar com ao menos uma creche antes de fixar as regras de fábrica.
- Conferir, desde o início, que toda rota da API tem uma tela que a usa.
- Pensar no tema escuro e nos estados no primeiro desenho. O PR 2 mudou 1.359 linhas para mais e 772 para menos, uma hora e meia depois do primeiro merge.
- Resolver as observações menores da revisão, que ficaram registradas e em aberto.

## > Os números da construção

| Métrica | Valor |
| --- | --- |
| Commits na `main` | 4, nenhum de merge |
| Commits dentro dos PRs | 11, compactados em 3 |
| Arquivos de código do app | 50 |
| Linhas do app | 8.638, ou 8.323 sem as em branco |
| Arquivos e linhas de teste | 6 arquivos e 837 linhas, ou 802 sem as em branco |
| Testes de regra e de API | 39, todos passaram |
| Testes de navegador | 3 cenários em 2 tamanhos de tela, 6 execuções, todas passaram |
| Critérios de aceite na spec | 33 |
| Integração contínua | 6 execuções, 6 com sucesso |
| Intervalo de calendário | 24/12/2026, 22h29, a 25/12/2026, 1h05, horário de Brasília |

As linhas incluem comentários. Ficaram de fora dependências, lockfile, configuração, imagens, Markdown e 264 linhas de dados de exemplo.

O intervalo é de 2 horas e 36 minutos entre o primeiro commit e o último merge. **Não são horas trabalhadas:** inclui esperas e pausas, e deixa de fora a pesquisa feita antes do primeiro commit. As horas efetivas não estão documentadas.

**Desempenho**

| Medida | Valor |
| --- | --- |
| Ler o passe de um pet | mediana de 1,2 ms, percentil 95 de 1,5 ms |
| Abrir o painel da casa | mediana de 1,8 ms, percentil 95 de 2,7 ms |
| JavaScript da tela | 452 KB, 150 KB comprimido |
| Demonstração completa | 2,06 MB em um arquivo, 768 KB comprimido |

As latências não incluem rede e não representam uso real. Teste de carga: não documentado.

**Consumo de tokens**

| Medida | Valor |
| --- | ---: |
| Entrada sem cache | 164.480 |
| Saída | 389.630 |
| Escrita em cache | 1.836.866 |
| Leitura de cache | 22.524.600 |
| Total | 24.915.576 |
| Custo registrado pela sessão | US$ 28,67 |

Leia com cuidado:

- Cerca de 90% do total é leitura de cache, ou seja, o mesmo contexto relido a cada passo. Para falar do texto e do código gerados, o número é o da saída.
- O custo é o valor que a sessão registra, não uma fatura. O trabalho rodou dentro de um plano de assinatura.
- A leitura cobre construção, redesign e landing, e não inclui este material. Não está confirmado se o registro soma todos os subagentes e todas as retomadas.
- A maior parte rodou no Claude Opus 5.6. O registro não separa o consumo por modelo.

**Custo operacional.** Não há: o app não está hospedado e não usa serviço pago. O custo de manter um servidor não está documentado.

**Outro número.** Um teste confere que os cinco exemplos da landing dão a mesma resposta em 1.500 dias seguidos, para a página não se contradizer em um ano bissexto ou numa virada de mês.

## > O que está pronto e o que falta

**Implementado e verificado**

- Decisão por estadia, com espera, teto da casa, vencimento no meio e filhote.
- Regras por casa, turma, entradas, recusas e exceções.
- Carteira sem conta, troca de código e de link, e exclusão.
- Assinatura, devolução e anulação, com selo e conferência de CRMV.
- Limites de tentativas, separação de dados entre casas e recusa de foto com metadados.
- Fluxo da casa ao tutor, ao veterinário e de volta, no computador e no celular.
- Landing, entrada e demonstração.

**Implementado, mas não verificado**

- Leitura do QR pela câmera em aparelho real. O teste usa o código digitado.
- Conversa do WhatsApp em um celular com o aplicativo.
- Arquivo de agenda e impressão das entradas, sem teste automático.
- Limpeza de foto em um iPhone real.
- Instalação em servidor público, com HTTPS e proxy.
- Conferência de CRMV com um veterinário de verdade.

**Em desenvolvimento**

- Nada no momento.

**Planejado**

- Não há plano com datas. A spec cita vermífugo e antipulgas como próximo passo natural, e a revisão deixou 13 observações registradas.

**O que falta para uso público**

1. Um veterinário revisar os prazos de espera e de validade.
2. Conversar com creches e clínicas, e testar em um balcão real.
3. Revisão jurídica e de proteção de dados: termos, política de privacidade e prazo de guarda.
4. Hospedagem com HTTPS, cópia de segurança e monitoramento.
5. Recuperação de senha e mais de uma pessoa por casa.
6. Uma rotina para conferir CRMV sem depender de um comando.
7. Reavaliar os dados enviados à casa. A API devolve o microchip do pet, que a tela não usa.
8. Acompanhar o SinPatinhas, que pode virar a fonte oficial das vacinas.

**Limitações atuais**

- O CRMV é conferido por uma pessoa, com um comando no servidor.
- A assinatura é eletrônica simples. Não substitui atestado nem documento de viagem.
- O WhatsApp só abre com o texto pronto. Ninguém recebe nada automaticamente.
- Não há ligação com o SinPatinhas, o cadastro federal.
- Vermífugo e antipulgas, que as casas também pedem, ficaram de fora.
- Há uma conta por casa, sem perfis de equipe nem recuperação de senha por e-mail.
- Os prazos de fábrica vêm de regras publicadas por casas, sem revisão de um veterinário.
