---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: Por que o [CPF_1] era perigoso
---

Um advogado quer resumir uma petição com IA e tem duas opções ruins: expor os dados do cliente ou trocar tudo à mão. O Biombo é uma extensão do Chrome que segura a colagem no ChatGPT, no Claude ou no Gemini e troca cada dado por um marcador, como [CPF_412]. Quando a resposta chega, o painel lateral a mostra com os dados verdadeiros de volta.

Tudo roda no navegador, sem conta nem servidor. A lista que liga cada marcador ao dado real fica só na memória.

![Uma petição fictícia dividida por um biombo, com os dados trocados por marcadores do lado direito](assets/telas/biombo.webp "À esquerda, o texto de quem escreve. À direita, o que a IA recebe.")

## Um bug encontrado antes de existir código

O plano original contava os marcadores a partir de 1 em cada sessão. Parece inofensivo. Mas uma conversa com a IA dura mais do que a memória do navegador. Quem voltasse a uma conversa antiga poderia ver o [CPF_1] preenchido com o CPF de outro cliente.

Um agente que recebeu a tarefa de quebrar o plano percebeu isso no papel. Agora a contagem começa em um número sorteado e nunca volta atrás. Em um produto de privacidade, o caminho de volta é tão perigoso quanto o de ida: devolver o dado errado é pior do que não devolver nada.

## O que continua em aberto

A extensão foi testada em réplicas dos três sites, não com contas reais. Ela não lê anexos nem imagens, e um nome incomum sem contexto pode passar. Trocar nomes por marcadores também não dispensa os cuidados da LGPD.

## Tudo sobre o Biombo

O material completo está aqui embaixo. Abra só o que interessar.

## > O problema e quem já tentou resolver

**Qual problema resolve.** Um texto de trabalho raramente vem sem CPF, nome e número de processo. Para usar a IA, a pessoa expõe esses dados ou edita o texto à mão e desfaz a troca na resposta.

**Quem enfrenta.** Advogados, contadores e profissionais de RH. A pesquisa do projeto reuniu fontes públicas que apontam uso frequente de IA por 77% dos advogados, diretriz sobre esse uso em 11% das bancas e uso semanal por 78% dos contadores. São números de terceiros, com métodos diferentes entre si.

**Como se resolve hoje.** Segundo a pesquisa do projeto: trocando nomes à mão por `[AUTOR]` e `[RÉU]`, pagando um plano empresarial da IA ou colando tudo assim mesmo.

**O que motivou a solução.** A pesquisa não encontrou extensão que declarasse juntar três coisas em português: conferência do dígito de CPF, CNPJ e processo, revisão antes do envio e volta dos dados. O concorrente mais próximo encontrado foi o Nonimo, brasileiro, que também lê arquivos.

**O que joga contra.** A mesma pesquisa registrou que extensões parecidas têm poucos usuários e que não achou punição no Brasil por dado de cliente colocado em IA. A dor é plausível. A disposição de pagar não foi demonstrada.

**Origem da ideia.** É a ideia 30 do "Mapa de startups" do Lurzzo, um levantamento com 50 ideias. Os pontos de partida no mapa eram o Caviard e o KAGLIOSTRO.

## > Um exemplo de uso, passo a passo

O texto e as pessoas são inventados. Uma advogada cola:

> Autor: Antônio Carlos Ferreira, CPF 529.982.247-25. Ré: Viação Serra Clara Ltda. Em 12 de maio de 2025, Antônio comprou uma passagem de R$ 189,90 e foi impedido de embarcar. Escreva um resumo dos fatos.

A IA recebe:

> Autor: [AUTOR_413], CPF [CPF_414]. Ré: [REU_415]. Em 12 de maio de 2025, [AUTOR_413A] comprou uma passagem de R$ 189,90 e foi impedido de embarcar. Escreva um resumo dos fatos.

A data e o valor ficam, porque a IA precisa deles. No painel, a resposta aparece com o nome do autor e da empresa de volta.

## > Tudo o que ele faz

**Público-alvo.** Quem escreve para uma IA, no computador do trabalho, com dados de outras pessoas: escritórios de advocacia, contabilidade e RH.

**Casos de uso**

- Pedir um resumo ou uma minuta a partir de uma petição.
- Conferir uma folha de pagamento sem mandar CPF, PIS e conta bancária.
- Revisar um contrato sem mostrar as partes.
- Usar outra IA qualquer, copiando e colando pelo painel lateral.

**Jornada principal**

1. A pessoa cola o texto na IA de sempre.
2. A extensão segura a colagem e mostra os dados encontrados.
3. A pessoa confirma ou deixa algum dado à vista.
4. O texto com marcadores entra no campo, e ela mesma envia.
5. A IA responde usando os marcadores.
6. "Ver com os dados reais" abre o painel com a resposta completa.

**Funcionalidades centrais**

- Detecção de 21 tipos de dado, com conferência de dígito em CPF, CNPJ (inclusive com letras), processo do CNJ, PIS, nota fiscal e cartão. Um CPF com dígito errado também é apontado, porque um erro de digitação ainda expõe alguém.
- Proteção ao colar, ao arrastar texto e ao enviar no ChatGPT, no Claude e no Gemini.
- Revisão antes da troca, item por item.
- Painel lateral com a volta dos dados reais.

**Funcionalidades secundárias**

- Cofre com os pares da sessão, cobertos até a pessoa pedir para ver.
- Termos próprios, como um apelido ou o nome de um projeto, sempre escondidos na sessão.
- Aviso de que anexos não passam pela proteção.
- Simulador de IA e demonstração que roda no navegador sem instalar.
- Escolha dos tipos de dado e tema claro ou escuro.

**Diferenciais observáveis**

- O mesmo nome mantém o mesmo marcador, e "Antônio" sozinho vira variante de "Antônio Carlos Ferreira": `[AUTOR_413A]` e `[AUTOR_413]`.
- A extensão nunca envia a mensagem. O último clique é sempre da pessoa.
- Depois da troca, ela relê o campo. Se o original ainda estiver lá, avisa e oferece o texto protegido para copiar.
- A política de segurança das telas da extensão bloqueia conexões (`connect-src 'none'`), e um teste procura chamadas de rede no código.

## > Mais telas

![Biombo, no computador: a revisão depois da colagem: sete dados fictícios encontrados, um por um](assets/telas/biombo-revisao-computador.webp "A revisão depois da colagem: sete dados fictícios encontrados, um por um.")

![Biombo, no computador: à esquerda, a conversa com marcadores. À direita, a resposta com os dados de volta](assets/telas/biombo-resposta-computador.webp "À esquerda, a conversa com marcadores. À direita, a resposta com os dados de volta.")

![Biombo, no computador: o aviso de quando o site não aceita a troca](assets/telas/biombo-falha-na-troca-computador.webp "O aviso de quando o site não aceita a troca.")

![Biombo, no celular: a página de entrada no celular](assets/telas/biombo-landing-celular.webp "A página de entrada no celular.")

![Biombo, no celular: a revisão depois da colagem: sete dados fictícios encontrados, um por um](assets/telas/biombo-revisao-celular.webp "No celular: a revisão depois da colagem: sete dados fictícios encontrados, um por um.")

![Biombo, no celular: à esquerda, a conversa com marcadores. À direita, a resposta com os dados de volta](assets/telas/biombo-resposta-celular.webp "No celular: à esquerda, a conversa com marcadores. À direita, a resposta com os dados de volta.")

![Biombo, no celular: o painel lateral, com o texto pronto para copiar](assets/telas/biombo-painel-proteger-celular.webp "O painel lateral, com o texto pronto para copiar.")

![Biombo, no celular: o cofre da sessão, com os valores cobertos](assets/telas/biombo-painel-cofre-celular.webp "O cofre da sessão, com os valores cobertos.")

## > Como funciona por dentro

| Item | O que é usado |
| --- | --- |
| Linguagens | TypeScript, CSS e HTML |
| Framework | Preact, para o painel, a janela de revisão e a landing |
| Bibliotecas | Lucide (ícones) e Schibsted Grotesk (fonte embutida). ProseMirror no simulador e, junto com Lexical, nas réplicas dos sites usadas em teste |
| Ferramentas | esbuild, Vitest, Playwright, GitHub Actions |
| Banco de dados | não há |
| APIs e integrações | APIs do Chrome (Manifest V3): `storage`, `sidePanel` e `scripting`. Nenhuma API de IA é chamada |
| Infraestrutura | nenhuma em produção |
| Autenticação | não há conta nem login |
| Armazenamento | `chrome.storage.session`, em memória, para os dados. `chrome.storage.local`, em disco, só para ajustes e o próximo número de marcador |
| Inteligência artificial | nenhuma dentro do produto. A detecção usa regras, contas de dígito e listas de nomes. O simulador devolve respostas prontas |
| Distribuição | pacote `.zip` gerado no build, para instalação manual. Nada foi publicado: nem na loja do Chrome, nem a landing em endereço público |

**Como funciona por dentro.** São quatro peças. Imagine uma recepção entre o escritório e a rua.

1. **O leitor** (`src/core`) procura dados no texto. Ele conhece o formato de um CPF, faz a conta dos últimos dígitos e usa as palavras em volta: 11 dígitos depois de "PIS" são um PIS, e não um CPF.
2. **O porteiro** (`src/guard`) fica na página da IA. Escuta a colagem e o envio antes do site e só deixa passar depois da decisão da pessoa. A janela dele é fechada para a página.
3. **O arquivista** (`src/background`) guarda o par entre marcador e valor. Atende um pedido por vez, para dois textos simultâneos não receberem o mesmo número.
4. **O balcão** (`src/panel`) é o painel lateral, onde os valores reais da resposta aparecem.

A regra que organiza tudo é que a resposta com dados reais nunca é escrita na página da IA. Se fosse, o site poderia ler o que acabou de ser escondido.

A landing e a demonstração usam o mesmo código da extensão. Para rodar sem instalar, a demonstração substitui a API do Chrome por uma versão em memória.

## > Bastidores: bugs, desvios e decisões

**Quem fez o quê.** Lurzzo propôs o experimento, forneceu o mapa de ideias, definiu as regras e pediu o redesign e a landing. Agentes de IA escolheram esta ideia para o piloto, fizeram a pesquisa, o nome, a especificação, o código, os testes, a revisão e o merge. Lurzzo autorizou os agentes a aprovar as próprias especificações e a fazer merge, então não houve revisão humana do código registrada.

**Como começou.** O primeiro commit não tem código: traz a pesquisa e o plano. O nome "Tarja" foi descartado porque já existia um projeto brasileiro parecido com ele. O código veio no terceiro commit, depois de o plano ser atacado por outro agente.

### Uma decisão que mudou o rumo antes do código

O plano original numerava os marcadores a partir de 1 em cada sessão. Um agente que não o escreveu encontrou o problema: conversas com a IA duram mais que o cofre. Quem apagasse o cofre e voltasse a uma conversa antiga veria `[CPF_1]` preenchido com o CPF de **outro cliente**.

A numeração passou a ser única por instalação, a começar de um número sorteado e a nunca voltar. O próximo número vai para o disco antes de o par existir, então uma queda no meio deixa um buraco na sequência, e não um número repetido. A mesma rodada achou outra falha crítica: abas já abertas na hora da instalação ficariam sem proteção e sem aviso. As duas foram corrigidas no plano.

### Os seis bugs da revisão independente

Com 205 testes de unidade e 35 de navegador passando, outro agente revisou o código e deu o veredito "não aprovar ainda". Os seis problemas foram provados com testes próprios. Os mais interessantes:

- **A planilha que passava inteira.** Dados separados por vírgula sem espaço, como num CSV, não eram detectados. E o painel convidava a colar "a planilha".
- **O sobrenome que sobrava.** Depois de esconder "Maria Aparecida da Silva", o texto seguinte com "Maria Souza Prado" virava `[AUTOR_413A] Souza Prado`. O nome conhecido, mais curto, vencia o novo.
- **Duas pessoas com o mesmo aniversário.** 1/11/1990 e 11/1/1990 viravam o mesmo marcador, porque a comparação jogava fora as barras. A resposta trocava a data de nascimento de uma pessoa pela da outra.
- **"Ana" dentro de "Analise".** A conferência procurava o nome original em qualquer parte do texto e acusava uma falha que não existia.

Os seis foram corrigidos, com testes.

### O teste que só passava em casa

A primeira verificação automática do PR 1 falhou em 10 dos 36 testes de navegador, todos da página de apresentação. O ambiente dos agentes abria o navegador com uma opção que libera o acesso entre arquivos locais, e o GitHub não. A falha era real: quem abrisse a página com dois cliques veria uma tela vazia. A correção mudou o formato do script e tirou a opção do teste.

### O Enter rápido demais

Durante a landing, apareceu um defeito na extensão. Quem apertasse Enter logo depois de esconder enviava a mensagem, já protegida, antes da conferência. O campo ficava vazio, a conferência não achava os marcadores e a tela acusava uma falha que não houve. Agora o envio espera a conferência. O PR 3 registra que o teste novo falha sem a correção.

**Principais desafios**

- Cada IA usa um editor de texto diferente. No Gemini, o comando comum de inserir texto perdia as quebras de linha. A solução foi simular uma colagem.
- As classes de campo descritas em extensões de código aberto do mesmo ano já não batiam com os sites. O Biombo reconhece o campo pelo comportamento: qualquer área editável em foco.
- Testar sem conta. Os testes servem réplicas com os mesmos tipos de editor nos endereços reais das três IAs.

**Soluções descartadas**

| Descartada | Motivo registrado |
| --- | --- |
| Trocar por dados falsos plausíveis | um dado falso esquecido num documento é um erro invisível |
| Escrever a resposta real na página da IA | o site poderia ler o dado |
| Guardar o cofre em disco, cifrado | a chave ficaria no mesmo disco |
| Modelo de IA local para achar nomes | o melhor candidato não publicava resultado em português |
| Pedir acesso a todos os sites | desconfiança justificada e revisão mais dura na loja |

**Uma solução criativa.** Na landing, um biombo fica sobre uma petição, e a pessoa o arrasta. De um lado, o texto como está na tela dela; do outro, o que a IA recebe. Os marcadores são gerados na hora pelo código da extensão, e não por um texto pronto.

**Como os agentes colaboraram.** Houve um agente principal e pelo menos quatro participações de agentes separados, cada um sem ter feito o trabalho que avaliava:

| Participação | Resultado registrado |
| --- | --- |
| Ataque ao plano | 2 falhas críticas e 3 altas |
| Revisão do código | 6 problemas confirmados |
| Crítica do visual | 12 defeitos |
| Crítica da landing | 9 defeitos |

**Maiores aprendizados**

- Testes escritos por quem fez o código repetem os pontos cegos dele. Mais de 200 testes passavam quando a revisão achou seis problemas.
- Num produto de privacidade, a volta do dado é tão perigosa quanto a ida: devolver o CPF errado é pior do que não devolver.
- Um ambiente de teste mais permissivo que o do usuário esconde defeitos.

**O que poderia ter sido diferente.** Esta é uma avaliação feita agora, a partir dos registros:

- Testar listas e planilhas desde o início, já que o painel convidava a colar uma.
- Rodar os testes locais com as mesmas opções do GitHub.

- Pôr uma pessoa de escritório diante do produto antes de investir em redesign e landing.

## > Os números da construção

| Métrica | Valor |
| --- | --- |
| Commits | 17, dos quais 3 são merges |
| Pull requests | 3, todos com merge |
| Código do app | 49 arquivos, 3.615 linhas |
| Código do app, sem linhas em branco | 3.312 linhas |
| Código do app, sem linhas em branco nem comentários | 3.145 linhas |
| Testes, em código | 22 arquivos, 1.201 linhas (1.107 sem linhas em branco) |
| Testes de unidade | 236, todos passaram |
| Testes de navegador | 44, todos passaram em 15,2 s |
| Verificação no GitHub | 9 execuções: 7 com sucesso e 2 com falha |
| Intervalo no calendário | 3 h 43 min, das 21:26 de 24/12 à 1:09 de 25/12/2026, horário de Brasília |
| Tempo de detecção | 0,19 ms para 357 caracteres; 1,1 ms para 3.588; 4,9 ms para 17.948 |
| Tamanho do pacote | 257 kB em `.zip` |
| Permissões do Chrome | 3, e acesso a 3 sites |
| Custo de operação | nenhum servidor nem API paga em uso |

Ficaram fora da contagem de código: dependências, arquivo de travas, arquivos gerados, imagens, ícones, Markdown, arquivos JSON e o texto de exemplo.

O intervalo no calendário vai de um commit a outro. Não representa horas trabalhadas nem inclui a pesquisa feita antes do primeiro commit. As horas de trabalho não estão documentadas.

### Consumo de tokens

Lido em 25/12/2026 no registro da sessão do Claude Code, antes deste material. Cobre construção, redesign e landing.

| Tipo | Tokens |
| --- | ---: |
| Entrada sem cache | 1.120.899 |
| Saída | 473.599 |
| Escrita em cache | 1.601.577 |
| Leitura de cache | 30.860.606 |
| **Total** | **34.056.681** |

- Cerca de 91% do total é leitura de cache, ou seja, o mesmo contexto relido a cada passo. Para falar do que foi gerado, use a linha de saída.
- A sessão registra US$ 27,49. Não é uma fatura: o trabalho rodou dentro de um plano de assinatura.
- Não está confirmado se o registro inclui todos os subagentes ou se acumula a sessão inteira depois de pausas.
- A maior parte rodou no Claude Opus 5.6. Houve um período curto com pedido de troca para o Fable 5.2, e o registro não separa o consumo por modelo.

## > O que está pronto e o que falta

**Implementado e verificado** (por teste automático)

- Detecção, troca por marcador e volta dos dados.
- Proteção ao colar e ao enviar, em réplicas dos editores das três IAs.
- Aviso quando o site recusa a troca.
- Cofre só em memória; no disco, apenas ajustes e o próximo número.
- Proteção em aba já aberta durante a instalação e a atualização.
- Painel, simulador, landing e demonstração.
- Contraste de texto de pelo menos 4,5 nos dois temas, e páginas sem rolagem lateral em 360, 768 e 1.440 px.

**Implementado, mas não verificado**

- Funcionamento no ChatGPT com login, no Claude e no Gemini com conta real. A estrutura dos campos do ChatGPT sem login e do Gemini foi conferida nos sites, sem enviar mensagem.
- Leitura da resposta nas páginas reais das três IAs.
- Proteção ao arrastar texto para o campo, que não tem teste automático.
- Qualidade das respostas de uma IA real quando recebe marcadores.
- Download do pacote na página de apresentação hospedada.
- Uso por alguém de escritório.

**Em desenvolvimento**

- Nada em andamento.

**Planejado**

- Não há roteiro de novas funções documentado. As pendências registradas são o teste com contas reais, a revisão jurídica dos textos e o uso por 10 pessoas de escritório durante uma semana.

**O que falta para uso público**

1. Testar com contas reais nas três IAs, começando com dados inventados.
2. Revisão dos textos por um advogado.
3. Publicar na loja do Chrome, o que exige conta de desenvolvedor.
4. Ter um canal de suporte e um jeito de reagir quando um site mudar. A extensão não usa rede, então cada ajuste exige nova versão.

**Limitações atuais**

- Não testada com conta real no ChatGPT, no Claude e no Gemini.
- Não lê anexos, imagens nem áudio.
- O site pode ler o que é digitado direto no campo antes do envio. Colar é mais seguro.
- Nome incomum sem contexto pode passar, assim como um fato que identifica alguém sem citar nome.
- Fechar o navegador apaga o cofre, e respostas antigas deixam de ser traduzidas.
- Só Chrome no computador, versão 123 ou mais nova, com instalação manual.
- É pseudonimização: a LGPD e o sigilo profissional continuam valendo.
