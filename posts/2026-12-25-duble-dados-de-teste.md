---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: Cem pedidos errados, e a conferência aprovou todos
---

Gerar um CPF válido é fácil. Difícil é inventar uma loja inteira em que o total do pedido seja a soma dos itens, o pagamento cubra o valor e a entrega venha depois do envio. O Dublê recebe a descrição das tabelas de um sistema e preenche tudo com brasileiros fictícios, para ninguém precisar testar com uma cópia dos dados dos clientes.

Antes de liberar o arquivo, uma segunda parte do programa refaz as contas. Parecia uma boa rede de segurança.

![Página de entrada do Dublê com dados de produção tarjados e os dados inventados ao lado](assets/telas/duble.webp "A página de entrada do Dublê. De um lado, a produção tarjada. Do outro, os dublês.")

## Dois olhos com o mesmo ponto cego

O agente revisor trocou o nome de uma tabela. Em vez de itens_pedido, usou pedido_produtos. O gerador não percebeu que as duas estavam ligadas, e os 100 pedidos do teste saíram com total diferente da soma. A conferência aprovou os 100, porque também não reconheceu a ligação.

Separar gerador e verificador não adianta se os dois partem da mesma suposição. Agora, quando o programa não consegue ligar um total aos itens, ele diz isso em voz alta. Os três modelos de exemplo nunca mostrariam o problema: eles usavam os nomes que o autor já tinha imaginado.

## O que continua em aberto

Um CPF ou telefone sorteado pode coincidir com o de alguém, e a tela avisa. O Dublê só lê PostgreSQL e MySQL. Parte das faixas de CEP foi escrita de memória pelo agente e ainda precisa ser conferida em fonte oficial.

## Tudo sobre o Dublê

O material completo está aqui embaixo. Abra só o que interessar.

## > O problema e quem já tentou resolver

**Qual problema resolve.** Dado inventado à mão não se parece com o de verdade, então equipes copiam o banco de produção para homologação. A cópia leva CPF, telefone e endereço de clientes a ambientes com menos controle. Essa é a formulação da pesquisa inicial. Não fizemos entrevistas nem medimos a frequência dessa prática.

**Quem enfrenta.** Quem desenvolve ou testa sistemas brasileiros com cadastro, pedido, pagamento ou fatura. Também o titular dos dados copiados, que nem sabe que está exposto.

**Como costuma ser resolvido hoje.** Segundo a pesquisa feita em 24 e 25/12/2026:

- cópia do banco real, inteira ou mascarada;
- bibliotecas e sites que sorteiam valor por coluna, como Faker e Mockaroo;
- geradores brasileiros de documentos, como massa e FakeForge BR;
- plataformas de dados sintéticos para empresas, como Tonic, GenRocket e Synthesized.

**Quais limitações motivaram a solução.** CPF com dígito verificador correto já é fácil de obter de graça. O que faltava, na leitura da pesquisa, era gerar o banco inteiro coerente a partir do schema, com regras brasileiras. No momento da consulta, a ferramenta massa tratava uma tabela por vez, com chave estrangeira no roadmap, e o Snaplet, que semeava a partir do schema, tinha encerrado em 2024. Essas ferramentas podem ter mudado.

**Origem da ideia.** Está documentada. É a **ideia 38** do "Mapa de startups" de Lurzzo, que reúne 50 ideias. O título lá é "Dados falsos realistas para testar sistemas", e a proposta já incluía manter a relação entre as tabelas. O mapa cita a europeia BugiaData como referência e registra o risco: "Existem bibliotecas gratuitas."

## > Um exemplo de uso, passo a passo

Com o modelo Loja virtual e a semente `duble`, o Dublê gera 3.453 linhas em 7 tabelas. O pedido 84 tem três itens: uma mochila escolar de R$ 28,99, dois protetores solares de R$ 108,50 e quatro xampus sólidos de R$ 61,50. A soma é R$ 491,99. Com R$ 24,50 de frete e R$ 83,64 de desconto, o total é R$ 432,85, o mesmo valor do boleto aprovado. O pedido foi feito e pago em 02/03/2025, enviado no dia 5 e entregue no dia 8, para um endereço de São Paulo que pertence à própria cliente fictícia. Quem rodar de novo com a mesma receita recebe o mesmo pedido.

## > Tudo o que ele faz

**Público-alvo.** Quem desenvolve e quem testa software no Brasil, no computador, com o editor e o banco abertos ao lado.

**Casos de uso**

- Encher um banco vazio de homologação ou de demonstração.
- Gerar a mesma massa em cada execução da integração contínua.
- Procurar defeitos com casos difíceis em dose controlada.
- Reproduzir um erro, guardando a receita que gerou os dados.

**Jornada principal**

1. Colar o SQL, abrir um arquivo ou escolher um dos três modelos: Loja virtual, Assinaturas ou Clínica.
2. Ver o mapa das tabelas e os dados já preenchidos.
3. Abrir uma linha e seguir as relações, do pedido ao cliente e de volta.
4. Ajustar volume, preenchimento de colunas e cenas de risco, se quiser.
5. Ler a conferência.
6. Exportar os dados ou a receita `duble.json`.

**Funcionalidades centrais**

- Leitura de `CREATE TABLE` de PostgreSQL e MySQL, com chaves, únicos, enums e `CHECK` simples.
- Geração com regras entre tabelas: somas, ordem das datas, situação do pedido, dono do endereço, cidade com CEP.
- CPF e CNPJ com dígito verificador, inclusive o CNPJ com letras.
- Conferência separada do gerador, que bloqueia a exportação quando há falha.
- Exportação em SQL, CSV, CSV para Excel brasileiro e JSON.

**Funcionalidades secundárias**

- Sete cenas de risco: nome difícil, CNPJ com letras, data de virada, texto hostil, campo opcional vazio, valor mínimo e documento com dígito errado.
- Comando de terminal em um arquivo só, `duble.mjs`.
- Tema claro, escuro ou do sistema.
- Projeto guardado no navegador, com continuar, descartar e desfazer.
- Página de apresentação em que a pessoa usa pedaços do produto.

**Diferenciais observáveis.** São coisas que dá para ver na tela, não uma comparação medida com concorrentes.

- Qualquer pedido pode ser aberto e a conta refeita à mão.
- A cor da chave estrangeira é a da tabela de destino, então se segue a relação pela cor.
- O que o Dublê **não** garante aparece na mesma tela do que ele garante.
- A receita baixada da tela gera no terminal o mesmo SQL.

## > Mais telas

![Dublê, no computador: um pedido inventado em que a conta e as datas precisam fechar](assets/telas/duble-landing-conta-computador.webp "Um pedido inventado em que a conta e as datas precisam fechar.")

![Dublê, no computador: regras de cadastro comuns contra valores difíceis](assets/telas/duble-landing-casos-dificeis-computador.webp "Regras de cadastro comuns contra valores difíceis.")

![Dublê, no computador: a mesma semente traz sempre o mesmo elenco](assets/telas/duble-landing-semente-computador.webp "A mesma semente traz sempre o mesmo elenco.")

![Dublê, no computador: a entrada do app, com o campo para colar o SQL e os três modelos](assets/telas/duble-app-entrada-computador.webp "A entrada do app, com o campo para colar o SQL e os três modelos.")

![Dublê, no computador: o mapa das tabelas e a grade de pedidos](assets/telas/duble-app-dados-computador.webp "O mapa das tabelas e a grade de pedidos.")

![Dublê, no computador: um pedido aberto, com o cliente, o endereço e os itens ligados a ele](assets/telas/duble-app-ficha-computador.webp "Um pedido aberto, com o cliente, o endereço e os itens ligados a ele.")

![Dublê, no computador: os controles que dosam cada caso difícil](assets/telas/duble-app-cenas-de-risco-computador.webp "Os controles que dosam cada caso difícil.")

![Dublê, no computador: as 16 conferências e, ao lado, o que não é garantido](assets/telas/duble-app-conferencia-computador.webp "As 16 conferências e, ao lado, o que não é garantido.")

![Dublê, no computador: a exportação, com os formatos e a receita](assets/telas/duble-app-exportar-computador.webp "A exportação, com os formatos e a receita.")

![Dublê, no celular: a página de entrada no celular](assets/telas/duble-landing-abertura-celular.webp "A página de entrada no celular.")

![Dublê, no celular: a entrada do app, com o campo para colar o SQL e os três modelos](assets/telas/duble-app-entrada-celular.webp "No celular: a entrada do app, com o campo para colar o SQL e os três modelos.")

![Dublê, no celular: o mapa das tabelas e a grade de pedidos](assets/telas/duble-app-dados-celular.webp "No celular: o mapa das tabelas e a grade de pedidos.")

![Dublê, no celular: um pedido aberto, com o cliente, o endereço e os itens ligados a ele](assets/telas/duble-app-ficha-celular.webp "No celular: um pedido aberto, com o cliente, o endereço e os itens ligados a ele.")

![Dublê, no celular: as 16 conferências e, ao lado, o que não é garantido](assets/telas/duble-app-conferencia-celular.webp "No celular: as 16 conferências e, ao lado, o que não é garantido.")

## > Como funciona por dentro

| Item | O que é usado |
| --------------------- | ------------------------------------------------------------------------------------------------ |
| Linguagens | TypeScript, CSS e SQL (modelos e saída) |
| Frameworks | React 19 na interface, Vite 8 na montagem |
| Bibliotecas | fflate (zip), lucide-react (ícones), fonte Archivo variável servida pelo próprio app |
| Testes e qualidade | Vitest, Playwright com axe-core, PGlite, Biome |
| Banco de dados | Nenhum no produto. Nos testes: PostgreSQL embutido (PGlite), MariaDB e MySQL 8.4 |
| APIs e integrações | Nenhuma. A troca é por arquivo |
| Infraestrutura | Nenhuma em produção. GitHub Actions roda os testes |
| Autenticação | Não existe; não há conta |
| Armazenamento | `localStorage` do navegador, com o projeto e o tema. No terminal, os arquivos que a pessoa pedir |
| IA no produto | Nenhuma. Os dados vêm de regras e sorteio determinístico |
| IA no desenvolvimento | Agentes no Claude Code |

**Funcionamento da arquitetura.** O motor, em `src/motor`, não conhece navegador nem Node. A tela e o terminal chamam as mesmas cinco etapas, descritas abaixo.

No navegador, o motor roda em um Web Worker, para a tela não travar. A versão montada leva uma política de segurança que só permite conexões com o próprio endereço, e um teste confirma que nenhuma requisição sai dele.

**Em linguagem acessível**

1. **Ler.** O Dublê procura no texto a descrição das tabelas. Se vierem linhas de dados junto, ele as joga fora.
2. **Deduzir.** Pelo nome, pelo tipo e pelas ligações, decide o que cada coluna é: um CPF, um total, a data do envio. O resultado é uma receita, que pode ser guardada.
3. **Preencher em ordem.** Uma coluna só é preenchida depois daquelas de que depende. Primeiro os itens, depois a soma. O sorteio de cada célula parte da semente, da tabela, da coluna e da linha. Por isso, mudar uma coluna não embaralha as que não dependem dela.
4. **Conferir.** Outro trecho do programa, que não usa o código do gerador, refaz as contas. Ele ainda compartilha com o gerador a tabela de cidades e as funções de número e data; um erro nelas poderia passar pelos dois.
5. **Entregar.** Se tudo fechou, sai o arquivo. O SQL carrega em uma transação e recusa tabelas que já tenham linhas.

Dinheiro é guardado em centavos inteiros, para não haver erro de arredondamento nas somas.

**Distribuição e deployment.** Não houve deploy, por decisão de Lurzzo. O projeto gera uma página estática e o arquivo `duble.mjs`, que precisa de Node 20 ou mais novo. Existe uma demonstração privada. O pacote não está no npm, e o repositório é privado.

## > Bastidores: bugs, desvios e decisões

### Como começou

Lurzzo propôs um experimento: agentes de IA construírem, com qualidade, o maior número possível de projetos do Mapa de startups, adaptados ao Brasil. Definiu as regras: escopo enxuto, pesquisa por projeto, agentes podendo aprovar a spec e fazer o merge. O Dublê entrou na quarta leva, quando Lurzzo pediu mais quatro projetos de uma vez.

O primeiro commit não tem código: traz pesquisa e plano. O segundo já é o plano corrigido. O motor só aparece no terceiro.

### Principais desafios

- **Coerência sem conhecer o schema.** Cada equipe dá um nome às suas tabelas. Foi aqui que a primeira versão falhou, como conta a história abaixo.
- **Ser recusado por um banco de verdade.** Parecer certo na tela não basta. Os testes carregam o arquivo em PostgreSQL e em MySQL ou MariaDB, e depois inserem uma linha nova para ver se a sequência continuou no lugar certo.
- **Dizer o que não se garante.** Um documento sorteado pode ser o de alguém. O plano transformou isso em regra: o produto nunca afirma o contrário.

### Bugs interessantes

Os cinco primeiros vieram da revisão, foram corrigidos e têm teste.

1. **Cem de cem.** Com a tabela de itens chamada `pedido_produtos`, em vez de `itens_pedido`, os 100 pedidos do teste saíram com total diferente da soma. A conferência aprovou todos, porque também não reconhecia a ligação.
2. **O texto que virou tabela.** Um `INSERT` cujo valor continha a frase `CREATE TABLE joana_prontuario` fazia essa tabela aparecer na receita. Era um vazamento justamente do que o produto promete descartar.
3. **O emoji do caminhão.** O próprio caso difícil 🚚 derrubava a carga em bancos MySQL com `CHARSET=utf8`, que não aceita emoji.
4. **R$ 1.112,90 virou R$ 11,13.** Quando o total estava em reais e o pagamento em centavos, o valor não era convertido. Nesse caso a conferência reprovou.
5. **A crase que mudava o banco.** Uma crase dentro de um dado fazia um schema PostgreSQL ser lido como MySQL.
6. **A frase bonita e falsa.** A landing dizia que o DDD e o CPF do cliente combinavam com a cidade. Isso era falso em 10 dos 47 pedidos que ela mostrava: o motor deixa cerca de 15% dos endereços fora da região de origem, de propósito, porque gente se muda. Agora a frase muda conforme o dado.

### Soluções descartadas

- **Guardar só o SQL e deduzir tudo de novo a cada uso.** Uma melhoria na dedução mudaria os dados de quem já usa em integração contínua. Por isso existe a receita.
- **Conectar direto ao banco.** Exigiria credencial, e um arquivo SQL resolve.
- **Mascarar ou amostrar o banco real.** Seria outro produto, que precisa ler dado de cliente.
- **API hospedada, contas e cobrança.** Exigiriam servidor.
- **Oracle e SQL Server.** Ficaram fora do escopo da v1.

### Decisões que alteraram o rumo

- **Sem servidor**. O schema de um cliente é informação sensível.
- **A coerência é o produto, não o CPF válido.** Veio da pesquisa: gerar documento já é gratuito.
- **Restrição não entendida vira aviso visível.** Entrou na rodada em que o plano foi atacado antes do código, que apontou 3 problemas críticos e 4 altos.
- **Redesign.** Lurzzo achou os designs dos apps fracos e aprovou um padrão comum, com identidade própria para cada produto. O PR 2 aplicou esse padrão. O verde de estúdio, a fita e a listra ficaram.
- **Landing própria.** Também foi pedido de Lurzzo. O PR 3 seguiu a ideia de deixar a pessoa usar o produto em pedaços.

### Solução particularmente criativa

A identidade visual trabalha. No estúdio de cinema, a fita no chão marca o lugar de cada um. No Dublê, cada tabela tem a cor de uma fita, e a chave estrangeira usa a cor da tabela para onde aponta. A listra preta e amarela só aparece em caso difícil colocado de propósito. Na landing, os resultados são calculados pelo mesmo motor do app; só as quatro regras de cadastro e alguns valores comuns foram escritos à mão.

### Maiores aprendizados

- **Testar com os próprios exemplos esconde o problema.** Os três modelos passavam. Os erros graves apareceram com nomes que o autor não tinha imaginado.
- **Um verificador separado ainda pode ter o mesmo ponto cego.** Separar o código não bastou enquanto a conferência dependia da ligação que o gerador não tinha encontrado. A correção foi dizer em voz alta quando um total não pôde ser ligado.
- **Texto de marketing também precisa de teste.** A frase falsa da landing só foi pega porque alguém a comparou com os dados.

### Como os agentes de IA participaram

**Lurzzo** definiu o experimento, as regras e as levas, e pediu o redesign, a landing e este material. **Agentes de IA** fizeram pesquisa, spec, código, testes, revisão, PRs e merges, com a autorização dada por Lurzzo no início. Não há registro de revisão humana de código.

Os PRs 1 a 3 foram conduzidos por agentes no Claude Code, na maior parte com o Claude Opus 5.6. Durante o redesign houve um pedido curto de troca para o Fable 5.2, desfeito cerca de dez minutos depois. Quanto trabalho cada modelo fez não está documentado.

### Colaboração entre múltiplos agentes

Houve, com papéis separados:

| Papel | O que produziu |
| --------------------------------- | ------------------------------------------------------------- |
| Agente coordenador | Repassou pedidos e regras de Lurzzo e destravou o repositório |
| Agente principal | Pesquisa, plano, código, correções e PRs |
| Quebra do plano | 3 críticas graves e 4 altas antes do código |
| Revisor que não escreveu o código | 13 problemas confirmados |
| Crítico das telas | 12 problemas |
| Crítico da landing | 10 problemas |

O caminho também teve tropeços comuns. O trabalho parou por cerca de uma hora, entre 02:10 e 03:11 UTC, porque o limite de uso do plano acabou com o primeiro PR aberto.

### O que poderia ter sido feito de outra maneira

Esta é uma avaliação minha, apoiada nos registros.

- Testar cedo com schemas de nomes variados, não só com os três modelos.
- Conferir as faixas de CEP em fonte oficial em vez de escrevê-las de memória.
- Pedir uma segunda rodada de crítica de design. O PR 2 registra que não houve.
- Mostrar o schema a uma equipe real. Validação de mercado ficou fora do objetivo do experimento, por definição de Lurzzo.

## > Os números da construção

### Código e histórico

| Métrica | Valor |
| ------------------------- | ---------------------: |
| Commits | 13, dos quais 3 merges |
| Pull requests com merge | 3 |
| Arquivos de código do app | 42 |
| Linhas do app | 10.080 |
| Arquivos de teste | 12 |
| Linhas de teste | 1.552 |

As linhas contam brancos e comentários. Sem as linhas em branco, são 9.702 no app e 1.461 nos testes. Ficaram fora dependências, lockfile, arquivos gerados, configurações em JSON e YAML, modelos e exemplos em SQL, imagens e Markdown. As listas de nomes e de cidades, que são dados dentro de arquivos TypeScript, estão contadas.

### Testes

Execução de 25/12/2026, 04:56 UTC.

| Tipo | Quantidade | Resultado |
| ---------------------------------------- | ---------: | ------------ |
| Motor, terminal, tokens e carga em banco | 129 | 129 passaram |
| Telas do app | 20 | 20 passaram |
| Landing | 9 | 9 passaram |

Dos 129, 3 só rodam quando há um MySQL ou MariaDB disponível; sem ele, são 126. Na integração contínua, a carga é feita em MySQL 8.4. As 7 execuções da integração contínua terminaram com sucesso.

### Tempo

O primeiro commit é de 24/12/2026, 22:30 e o último, de 25/12/2026, 01:08, no horário de Brasília. São 2 horas e 37 minutos **de calendário entre commits**, com a pausa de cerca de uma hora no meio. Esse intervalo não mede horas trabalhadas: não inclui o que veio antes do primeiro commit e inclui esperas. Horas de trabalho: não documentado.

### Desempenho

Medianas em Node 22.24, em uma máquina virtual com processador Intel Xeon de 2,1 GHz. Foram 21 repetições em cada linha, 7 na segunda. O script de medição foi avulso e não está no repositório.

| Schema | Linhas geradas | Ler e deduzir | Gerar | Conferir | Escrever o SQL |
| ------------------------------------------------ | -------------: | ------------: | -------: | -------: | -------------: |
| Loja virtual | 3.453 | 1,9 ms | 12,9 ms | 8,1 ms | 7,7 ms |
| Loja virtual, 10 vezes maior (exceto categorias) | 34.458 | 1,8 ms | 120,2 ms | 51,0 ms | 70,8 ms |
| Assinaturas | 404 | 1,0 ms | 2,3 ms | 1,3 ms | 1,0 ms |
| Clínica | 726 | 0,9 ms | 3,5 ms | 2,2 ms | 2,3 ms |

O comando inteiro no terminal, com a partida do Node, levou de 133 a 154 ms em três execuções da Loja virtual, e os três arquivos saíram idênticos. O tempo no navegador não foi medido.

O tamanho montado (`npm run build`): JavaScript da página com 398 kB (133 kB comprimido), motor com 59 kB, CSS com 35 kB (8 kB comprimido) e `duble.mjs` com 171 kB.

### Consumo de tokens

Lido no registro da sessão do Claude Code em 25/12/2026, por volta de 04:54 UTC. Cobre construção, redesign e landing, e não inclui este material.

| Entrada sem cache | Saída | Escrita em cache | Leitura de cache | Total |
| ----------------: | ------: | ---------------: | ---------------: | ---------: |
| 142.397 | 481.419 | 2.042.827 | 30.059.171 | 32.725.814 |

- Cerca de 92% do total é leitura de cache, isto é, o mesmo contexto relido a cada passo. Para falar de texto e código gerados, o número certo é a **saída: 481.419**. Citar só o total engana.
- A sessão registra um custo de US$ 32,80. **Não é fatura nem dinheiro gasto**: o trabalho rodou dentro de um plano de assinatura.
- Não foi confirmado se o registro inclui todos os agentes auxiliares, nem se acumula a sessão inteira depois de pausas. Ele também não separa o consumo por modelo.

### Custos operacionais e outros números

- Custo de operação: não há hospedagem nem serviço contratado, portanto não há custo registrado.
- A Loja virtual passa por 68.919 conferências em 16 tipos, sem falha. É o número que a tela mostra.
- As revisões entre agentes apontaram 13 problemas no código, 12 nas telas e 10 na landing.

## > O que está pronto e o que falta

### Implementado e verificado

- Leitura de PostgreSQL e MySQL, com descarte de `INSERT` e `COPY`.
- Somas, datas, situações e donos coerentes nos três modelos, também com volumes, sementes e cenas variados.
- Carga real em PostgreSQL embutido e MariaDB; em MySQL 8.4 na integração contínua.
- Conferência que reprova dados adulterados e trava a exportação.
- Exportação nos quatro formatos e o mesmo SQL na tela e no terminal.
- Os 13 problemas da revisão, corrigidos e com teste.
- Telas e landing em 390 e 1440 px, nos dois temas, sem falha no axe-core e sem rolagem lateral, em Chromium.
- Nenhuma requisição para fora do endereço da página.

### Implementado, mas não verificado

- Funcionamento em Safari e Firefox.
- Uso com leitor de tela. O axe-core não substitui esse teste.
- Faixas de CEP do interior e de Porto Velho.
- Se a faixa de celulares começados em 90, escolhida por convenção, está mesmo vazia.
- Desempenho no navegador perto do limite de 300.000 linhas.
- Dados idênticos em motores de JavaScript diferentes do V8, usado por Chromium e Node.
- Schemas reais de equipes de fora.

### Em desenvolvimento

- Nada, além deste material.

### Planejado

- Nada documentado. Mostrar o nome do cliente ao lado da chave na grade ficou de fora do PR 2, sem data nem compromisso.

### O que falta para utilização pública

1. Decidir uma licença. Hoje o pacote está como `UNLICENSED` e o repositório é privado.
2. Publicar a página e o arquivo do terminal.
3. Testar em Safari, Firefox e com leitor de tela.
4. Conferir as faixas de CEP e a de celular em fonte oficial.
5. Rodar com schemas reais e variados, de pessoas de fora.
6. Oferecer um canal para relatar problemas.

**Limitações atuais**

- CPF, CNPJ, telefone e chave Pix são sorteados e **podem coincidir com os de alguém**. O app e o SQL avisam.
- O CEP é da faixa da cidade, mas não corresponde à rua. As faixas do interior e a de Porto Velho foram escritas de memória pelo agente.
- Só lê PostgreSQL e MySQL. Não conecta ao banco.
- Regras em gatilhos e `CHECK` complexos não são cumpridas; são listadas como "não garantido".
- A ligação entre colunas é deduzida dos nomes e da forma das tabelas. Quando não consegue ligar um total, avisa.
- Na tela o limite é de 300.000 linhas.
- `INHERITS` do PostgreSQL é ignorado sem aviso, segundo a nota da revisão.
