---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: Um QR contra falsificação se copia com uma foto
---

Colocar um QR no rótulo e chamar de antifalsificação tem um problema: quem copia o rótulo copia o QR. A Ourela parte dessa fraqueza. Cada pote de suplemento ou cosmético leva dois códigos, um à vista e outro sob uma raspadinha. O segundo vale uma ativação. Se ele aparece de novo em outro aparelho, há cópia circulando.

Quem abriu depois vê a tela vermelha, com "Alguém ativou antes". O app não aponta qual dos dois potes é o falso, porque não tem como saber. E nunca escreve "original" só porque o rótulo foi lido.

![Página de entrada da Ourela com dois potes idênticos e o título Um destes potes é cópia](assets/telas/ourela.webp "A página de entrada da Ourela. Um dos dois potes é cópia, e o rótulo não conta qual.")

## A fita que saía cortada

O elemento mais bonito do projeto também tinha uma função. O número de cada unidade gera o desenho de uma fita, que aparece na etiqueta e no celular para a pessoa comparar. Só que, na etiqueta, ela saía cortada na largura. As duas não batiam, e a razão de a fita existir se perdia.

O defeito passou pela primeira revisão e só caiu quando o visual foi refeito. Havia teste para gerar a fita, mas nenhum para a comparação. Se um desenho tem função, a função também precisa de teste.

## O que continua em aberto

Se a cópia for ativada primeiro, ela confere, e o conflito só aparece na vez seguinte. Um pote verdadeiro enchido de novo também passa. Nenhuma marca usou a Ourela, e nenhuma gráfica testou a raspadinha.

## Tudo sobre a Ourela

O material completo está aqui embaixo. Abra só o que interessar.

## > O problema e quem já tentou resolver

**Qual problema resolve?** Quem compra suplemento ou cosmético pela internet não tem como saber se a unidade que recebeu é verdadeira. A marca média costuma descobrir a cópia por reclamação.

**Quem enfrenta?** Compradores, sobretudo em marketplaces, e as equipes de qualidade e atendimento das marcas. A pesquisa reuniu estes sinais públicos:

- O Anuário da Falsificação 2026, da ABCF, estima perdas de R$ 10 bilhões em suplementos e R$ 11,5 bilhões em higiene e cosméticos em 2025. A matéria consultada não traz a metodologia.
- As denúncias de suplementos falsificados ou contrabandeados recebidas pela associação do setor passaram de 40, em 2022, para 78, em 2023.
- Em agosto de 2026, a Anvisa mandou apreender um lote falsificado de um suplemento. Quem denunciou foi a própria fabricante, que não reconhecia o lote impresso.

**Como costuma ser resolvido hoje?** Com comunicado da Anvisa depois do fato, QR por unidade com alerta de leitura repetida, ou impressão especial que se degrada ao ser copiada. A Diageo lançou no Brasil, em setembro de 2026, um selo que combina QR e um segundo identificador.

**Quais limitações motivaram a solução?** Contar leituras do mesmo QR falha com os primeiros compradores da cópia: até o limite ser atingido, todos veem "original". Um fornecedor do setor, a Scantrust, relata um caso em que o código só foi marcado depois de 234 leituras feitas por 163 aparelhos.

**Qual é a origem da ideia?** É a ideia 24 do "Mapa de startups" de Lurzzo, uma lista de 50 ideias. O mapa propunha avisar quando o mesmo código fosse lido várias vezes. Os dois códigos por unidade surgiram na pesquisa feita pelo agente.

## > Um exemplo de uso, passo a passo

Com dados inventados.

Bia compra um pote de Whey Murundu em um marketplace. Lê o QR, abre a tampa, raspa e digita o código. A tela fica verde: "Confere.". Dias depois, Caio compra outro pote do mesmo sabor, mais barato, com o mesmo rótulo e a mesma raspadinha, porque alguém comprou uma unidade verdadeira e copiou os dois códigos. Ele digita o código e a tela fica vermelha: "Alguém ativou antes.". Caio toca em "Não, acabei de abrir" e informa onde comprou. A equipe da Murundu encontra um caso no painel, com a segunda ativação e a denúncia juntas, e bloqueia o código. Quando Bia reabre a página dela, lê que há cópias daquele código e como falar com a marca. A Ourela não diz qual dos dois potes é o falso, porque não tem como saber.

## > Tudo o que ele faz

**Público-alvo.** Marcas médias de suplementos e cosméticos, que pagariam pelo serviço, e seus compradores, que usam sem pagar. Nenhum dos dois foi entrevistado.

**Casos de uso**

- Conferir um pote recém-aberto e ficar com a posse dele.
- Descobrir que outra pessoa já ativou o mesmo código e denunciar.
- Receber, como marca, sinais de cópia e bloquear o código.
- Recolher um lote e avisar quem abrir a página da unidade, inclusive quem já ativou.
- Pedir garantia com protocolo e comprar de novo na loja da marca.

**Jornada principal do comprador**

1. Lê o QR e vê "Falta o código de dentro.", sem promessa de originalidade.
2. Abre a embalagem, raspa e digita seis caracteres.
3. Lê "Confere." e recebe um link que prova a posse.
4. Se o código já tinha dono, lê "Alguém ativou antes." e escolhe entre "Fui eu" e "Não, acabei de abrir", que abre a denúncia.

**Jornada da marca.** Cadastra o produto, emite o lote, baixa o arquivo da gráfica ou imprime a folha, registra a saída e passa a decidir os casos que chegam.

**Funcionalidades centrais**

- Emissão de lotes de até 50 mil unidades, com QR no padrão GS1 Digital Link.
- Ativação única, que só a primeira pessoa consegue.
- Sete sinais de cópia: código de dentro reutilizado, denúncia, leitura antes de o lote sair, código nunca emitido, leituras em estados distantes, tentativas de adivinhar e aparelhos demais.
- Casos agrupados por unidade, com uma decisão só.
- Bloqueio de código e recolhimento de lote, ambos reversíveis.

**Funcionalidades secundárias**

- Garantia com protocolo, aceita também fora do prazo da marca, com aviso.
- Recompra e previsão de término do produto.
- Passagem de posse e link novo para quem perdeu o antigo.
- Página da unidade que imprime como dossiê.
- Verificação da marca por um operador, por linha de comando.
- Temas claro e escuro.

**Diferenciais observáveis**

- O rótulo sozinho nunca recebe "confere".
- A cor da tela do comprador é o veredito, e o título diz a mesma coisa em palavras.
- Cada unidade tem uma fita tecida própria, igual no rótulo e na tela.
- A landing page tem uma seção "O que a Ourela não faz".

## > Mais telas

![Ourela, no computador: o primeiro pote raspado: confere](assets/telas/ourela-raspadinha-confere-computador.webp "O primeiro pote raspado: confere.")

![Ourela, no computador: o segundo pote com o mesmo código recebe a tela vermelha](assets/telas/ourela-raspadinha-copia-computador.webp "O segundo pote com o mesmo código recebe a tela vermelha.")

![Ourela, no computador: o painel da marca, com os casos que pedem decisão](assets/telas/ourela-painel-inicio-computador.webp "O painel da marca, com os casos que pedem decisão.")

![Ourela, no computador: uma unidade suspeita, com a denúncia e a linha do tempo](assets/telas/ourela-painel-unidade-computador.webp "Uma unidade suspeita, com a denúncia e a linha do tempo.")

![Ourela, no computador: os lotes, com unidades emitidas, lidas e ativadas](assets/telas/ourela-painel-lotes-computador.webp "Os lotes, com unidades emitidas, lidas e ativadas.")

![Ourela, no computador: as etiquetas de fora e de dentro, prontas para imprimir](assets/telas/ourela-folha-de-etiquetas-computador.webp "As etiquetas de fora e de dentro, prontas para imprimir.")

![Ourela, no celular: a página de entrada no celular](assets/telas/ourela-apresentacao-celular.webp "A página de entrada no celular.")

![Ourela, no celular: o primeiro pote raspado: confere](assets/telas/ourela-raspadinha-confere-celular.webp "No celular: o primeiro pote raspado: confere.")

![Ourela, no celular: o segundo pote com o mesmo código recebe a tela vermelha](assets/telas/ourela-raspadinha-copia-celular.webp "No celular: o segundo pote com o mesmo código recebe a tela vermelha.")

![Ourela, no celular: a página do comprador antes de abrir a embalagem](assets/telas/ourela-comprador-falta-codigo-celular.webp "A página do comprador antes de abrir a embalagem.")

![Ourela, no celular: a primeira ativação](assets/telas/ourela-comprador-confere-celular.webp "A primeira ativação.")

![Ourela, no celular: o código que já tinha dono](assets/telas/ourela-comprador-ja-ativado-celular.webp "O código que já tinha dono.")

![Ourela, no celular: o que o primeiro dono lê quando surge uma cópia](assets/telas/ourela-comprador-apareceu-outra-celular.webp "O que o primeiro dono lê quando surge uma cópia.")

![Ourela, no celular: um lote recolhido pela marca](assets/telas/ourela-comprador-lote-recolhido-celular.webp "Um lote recolhido pela marca.")

![Ourela, no celular: o painel da marca, com os casos que pedem decisão](assets/telas/ourela-painel-inicio-celular.webp "No celular: o painel da marca, com os casos que pedem decisão.")

## > Como funciona por dentro

| Item | O que é usado |
| --- | --- |
| Linguagens | TypeScript, SQL e CSS |
| Frameworks | Hono 5 na API, React 19 nas telas, Vite 8 na construção |
| Bibliotecas relevantes | `@noble/hashes` (HMAC, SHA-256 e scrypt), `qrcode-generator`, `lucide-react`, `sql.js` (só na demonstração) |
| Banco de dados | SQLite, pelo módulo nativo do Node |
| APIs e integrações | Nenhuma API externa. O QR segue o padrão GS1 Digital Link. O estado do visitante viria de um cabeçalho da Cloudflare. |
| Infraestrutura | Um processo Node 22.18 ou mais novo e um arquivo de banco. GitHub Actions para a verificação automática. |
| Autenticação | Marca: e-mail e senha, com scrypt e sessão em cookie. Comprador: sem conta, com cookie do aparelho ou link de posse. |
| Armazenamento | Tudo no SQLite. Sem arquivos enviados por usuários. |
| Inteligência artificial | Nenhuma no produto. Agentes de IA participaram só da construção. |
| Testes e qualidade | Vitest, Playwright e Biome |

**Funcionamento da arquitetura.** As regras puras ficam em `src/dominio`, as rotas em `src/api`, o banco em `src/banco` e as telas em `src/web`. A tela não decide regra: envia o código e mostra o veredito. Cada ativação lê o estado e grava na mesma transação, para que duas pessoas não fiquem com a mesma unidade.

**Em linguagem acessível.** Pense em um cartório com uma receita secreta. Quando a marca emite um lote, a Ourela sorteia um número para cada pote e o anota. O código da raspadinha não é anotado: ele é calculado misturando o número do pote com um segredo que só o servidor conhece. Quando alguém digita o código, o servidor refaz a conta e compara. Assim, quem roubasse só o banco de dados não levaria os códigos escondidos. O preço é que perder o segredo inutiliza todas as etiquetas impressas, e por isso o servidor se recusa a ligar com um segredo diferente.

**Privacidade.** Cada leitura guarda um identificador embaralhado do aparelho, o estado e a hora, e é apagada depois de 12 meses. O endereço IP não é gravado no banco. Denúncias e pedidos de garantia guardam o contato que a pessoa informa.

**Distribuição e deployment.** Não há deploy. O servidor entrega a API e as telas no mesmo endereço. Existe também uma demonstração em um único arquivo HTML, que roda a mesma API dentro do navegador, com banco em memória e dados fictícios.

## > Bastidores: bugs, desvios e decisões

**Quem fez o quê.** Lurzzo definiu o experimento, as regras, as levas de projetos e os pedidos de redesign e de landing page. Também autorizou os agentes a aprovar specs e fazer merge. Agentes de IA fizeram a pesquisa, o nome, a spec, o código, a revisão e o merge.

**Como começou?** O trabalho neste app começou em 25/12/2026, às 01:26, a partir da ideia 24 do mapa. Um minuto depois o agente já pedia o repositório com o nome Ourela, que é a borda do tecido, onde o fabricante tece a própria marca. O PR 1, com o produto inteiro, recebeu merge às 01:59.

**Principais desafios**

- Dizer a verdade ao comprador sem assustar nem prometer demais. A regra de nunca escrever "original" ou "autêntico" virou decisão registrada e tem teste.
- Avisar sobre a cópia sem trancar o dono verdadeiro. Tentativas erradas limitam o endereço de rede de quem errou, nunca a unidade.
- Fazer a mesma aplicação rodar no servidor e em uma aba sem servidor.

**Bugs interessantes**

- **A fita cortada.** A fita impressa na etiqueta saía cortada na largura e não batia com a da tela, embora a comparação entre as duas fosse a razão de ela existir. O defeito passou pela primeira revisão independente e só foi corrigido no redesign.
- **A garantia que herdava o passado.** Se o dono anterior tivesse cinco pedidos abertos, o novo dono era recusado no primeiro pedido, por um limite que ele nem conseguia ver na página.
- **O alerta que não voltava.** Depois de "falso alarme", um sinal novo do mesmo aparelho era ignorado, embora a tela prometesse o contrário.
- **A denúncia que apagava a outra.** Uma segunda denúncia do mesmo aparelho em 24 horas sobrescrevia a primeira, e o link do anúncio se perdia.
- **O mouse que errava a raspadinha.** O teste automático media a posição da raspadinha enquanto a página ainda rolava, e raspava no lugar errado. O defeito era do teste, que passou a esperar a rolagem parar.

**Soluções descartadas**

| Descartada | Motivo |
| --- | --- |
| Só contar leituras do QR | Os primeiros compradores da cópia veriam "original" |
| Imagem que se degrada quando copiada | Exige impressão especial e fornecedor próprio |
| Número de série sequencial | Deixaria adivinhar códigos válidos |
| Gravar o código de dentro no banco | Um vazamento entregaria todos |
| Conta com senha para o comprador | Aposta do agente: ninguém criaria conta para conferir um pote |
| Next.js e Postgres | O primeiro não rodaria inteiro na aba da demonstração; o segundo pediria serviço externo |

**Decisões que alteraram o rumo**

- Trocar um código por dois, ainda na pesquisa.
- Exigir marca verificada para liberar um lote. Uma crítica feita à spec, antes do código, apontou que um falsificador poderia se cadastrar com o nome da marca.
- Refazer o visual. Lurzzo achou os designs "bem fracos" e aprovou um padrão comum aos apps, com identidade própria para cada um. Na Ourela, isso trouxe tema escuro, menu lateral e o agrupamento de alertas em casos.
- Colocar a landing page em `/marcas`, e não na raiz. O endereço raiz sai impresso no rótulo, e quem chega por ele tem um pote na mão.

**Solução particularmente criativa.** A fita. O número de cada unidade gera um desenho de 13 por 26 pontos, espelhado como fita tecida, impresso no rótulo e mostrado no celular. Ela não é uma trava contra cópia, porque quem copia o rótulo copia a fita. Ela ajuda a notar um QR trocado, que abre a página de outra unidade.

**Maiores aprendizados**

- Revisar a spec antes do código rendeu: a crítica apontou 4 falhas críticas e 5 altas, todas tratadas no plano.
- Testes verdes não bastaram. A revisão achou 6 problemas confirmados quando 37 testes de regra e API passavam.
- Um elemento visual com função precisa de teste dessa função. A fita tinha teste de geração e saiu errada na etiqueta.

**Como os agentes de IA participaram?** Um agente principal conduziu o app do começo ao fim. A maior parte rodou no Claude Opus 5.6. Durante o redesign houve um pedido curto de troca para o Claude Fable 5.2, desfeito minutos depois.

**Houve colaboração entre múltiplos agentes?** Sim, em papéis separados, sempre com um agente que não tinha feito o trabalho avaliado:

| Papel | Resultado |
| --- | --- |
| Tentar quebrar a spec | 4 falhas críticas e 5 altas |
| Revisar o código | 6 problemas confirmados, todos corrigidos |
| Criticar as telas do redesign | 12 defeitos, todos corrigidos |
| Criticar a landing page | 11 apontamentos, 10 corrigidos e 1 recusado |

O apontamento recusado sugeria trocar a chamada principal por "Criar conta". O pedido de Lurzzo era que a página levasse ao login. Um agente coordenador, comum aos 22 apps, distribuiu as tarefas.

**O que poderia ter sido diferente?**

- Conversar com uma marca e uma gráfica antes de construir. Custo da raspadinha e disposição do comprador para raspar seguem desconhecidos.
- Pedir uma segunda revisão depois das correções. As críticas de design não tiveram uma segunda rodada, e não há registro de outra revisão do código.
- Tratar as observações menores da revisão, que ficaram anotadas sem correção no PR 1.
- Preservar a história na branch principal. O merge condensou 8 commits em 3, e os detalhes só aparecem nos PRs.

## > Os números da construção

| Métrica | Valor |
| --- | ---: |
| Commits na main | 4, nenhum de merge |
| Commits dentro dos PRs | 8 (6, 1 e 1) |
| Pull requests | 3, todos com merge |
| Arquivos de código do app | 45 |
| Linhas de código do app | 8.525, ou 8.209 sem linhas em branco |
| Arquivos de teste | 11 |
| Linhas de teste | 895, ou 824 sem linhas em branco |
| Testes de regra, API e design | 44, todos passaram |
| Execuções no navegador | 4, todas passaram: 2 roteiros, em computador e celular |
| Contrastes de cor conferidos | 86 |
| Critérios de aceite na spec | 42 |

**Sobre as linhas.** Comentários contam nos dois totais. São 2.586 linhas em `.ts`, 3.537 em `.tsx` e 2.402 em `.css`. Ficam fora dependências, lockfile, configuração, HTML, imagens e Markdown.

**Tempo documentado.** O primeiro commit é de 25/12/2026, 01:32:52, e o último de 04:06:33. São 2 horas e 34 minutos de intervalo de calendário. Isso não mede horas trabalhadas: houve pausas entre as etapas, e parte da pesquisa veio antes do primeiro commit.

**Desempenho.** Medido agora em uma máquina de 4 núcleos com Node 22.24, banco em memória, cinco repetições, sem rede:

- Emitir 50 mil unidades: de 315 a 481 ms.
- Gerar o arquivo da gráfica com 50 mil linhas: de 564 a 684 ms.

O JavaScript principal da versão de servidor tem 333 kB, ou 105 kB comprimido (`npm run build`). Não há medição com usuários simultâneos nem em celular real.

**Consumo de tokens**

| Tipo | Tokens |
| --- | ---: |
| Entrada sem cache | 209.527 |
| Saída | 372.075 |
| Escrita em cache | 1.591.037 |
| Leitura de cache | 23.827.051 |
| **Total** | **25.999.690** |

O número que representa texto e código gerados é o da saída. Cerca de 92% do total é leitura de cache, ou seja, o mesmo contexto relido a cada passo. A sessão registra US$ 26,27, mas isso não é fatura nem dinheiro gasto: o trabalho rodou em um plano de assinatura. A leitura foi feita em 25/12/2026, por volta de 04:54, no registro da sessão. Não está confirmado se ela inclui todos os subagentes ou se acumula a sessão inteira depois de pausas. Este material está fora da conta.

**Custos operacionais.** Não documentados. Não há servidor no ar, e o custo da raspadinha por unidade não foi levantado.

**Outros números**

- O código de dentro tem 6 caracteres de um alfabeto de 32, o que dá 1.073.741.824 combinações.
- Depois de 10 erros na mesma unidade, um endereço de rede espera a janela de 15 minutos passar.
- O alfabeto exclui 0, O, 1 e I, que se confundem no rótulo.

## > O que está pronto e o que falta

**Implementado e verificado** (por teste que rodou ou conferência registrada)

- Conta, cadastro de produto e emissão de lote.
- Arquivo da gráfica e folha com 12 pares por página, como arquivo e tela.
- Conferência, ativação única e link de posse.
- Os sete sinais de cópia, "falso alarme" e bloqueio.
- Recolhimento de lote e sua reversão.
- Garantia, previsão de término e recompra.
- Verificação de marca pelo operador e passagem de posse.
- Isolamento entre marcas: uma não alcança dados de outra.
- Apagamento de leituras com mais de 12 meses.
- Demonstração sem servidor, da landing page ao painel.
- Contraste de cores por cálculo e ausência de rolagem lateral nos tamanhos conferidos.

**Implementado, mas não verificado**

- Impressão real das etiquetas e uso do arquivo por uma gráfica.
- Leitura do QR impresso por celulares variados.
- Estado do visitante vindo da Cloudflare em produção.
- Uso com muitos acessos simultâneos.
- Textos de privacidade e garantia, que nenhum advogado leu.
- Uso com leitor de tela. Não há registro desse teste.

**Em desenvolvimento.** Nada além deste material.

**Planejado**

- Rastreio por distribuidor, citado no PRD como segunda etapa.
- Não há outro item com data ou compromisso. Convite de várias pessoas por marca, recuperação de senha por e-mail e verificação automática por CNPJ ficaram fora do escopo.

**O que falta para uso público**

1. Uma gráfica que imprima e teste raspadinha e QR, com custo por unidade.
2. Uma marca disposta a um lote de teste, para medir quantos compradores raspam.
3. Hospedagem com domínio definitivo, cópia de segurança do banco e guarda da chave. Endereço e chave não podem mudar depois da impressão.
4. Leitura jurídica dos textos de privacidade e garantia.
5. Recuperação de senha e mais de uma pessoa por marca.
6. Revisão de segurança dedicada. A que existe foi uma revisão geral do código.

**Limitações atuais**

- Confere a embalagem, não o conteúdo. Pote verdadeiro enchido de novo passa.
- Se alguém copiar os dois códigos e a cópia for ativada primeiro, ela confere. O conflito só aparece na ativação seguinte.
- Um falsificador pode imprimir um QR que leve a um site falso dele. A defesa é o endereço escrito no rótulo e a digitação do código na página inicial.
- A raspadinha e a impressão dependem de uma gráfica, e nenhuma testou o arquivo.
- O estado de quem lê é aproximado e depende de um cabeçalho da Cloudflare que não foi visto com acesso real do Brasil.
- Cada marca tem um usuário só, e não há recuperação de senha por e-mail.
- Os limites dos alertas (8 aparelhos em 30 dias, 3 estados em 7 dias) são palpite inicial. A marca pode ajustá-los.
