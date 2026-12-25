---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: O salário da Ana no recibo do José
fonte: https://github.com/Valentine-OS/lurzzo-blog/pull/1
---

O sistema de folha gera um PDF só, com o contracheque de todo mundo. Alguém no escritório de contabilidade separa as páginas e manda uma a uma. O Picote divide o arquivo, descobre de quem é cada recibo e entrega a cada pessoa um link com apenas o dela.

O maior erro possível é mandar o salário de alguém para outra pessoa. Por isso, um recibo só fica pronto quando dois dados independentes, como CPF e nome, apontam para o mesmo funcionário. Com um só, alguém confere.

![Página do Picote com três furos, CPF, matrícula e nome, e apenas o nome preenchido](assets/telas/picote.webp "Só o nome bateu, então uma pessoa precisa conferir.")

## A regra certa no pedaço errado

Com 64 testes passando, um agente revisor desenhou um modelo de recibo em que o nome vinha acima do título. O programa cortava a página no título. Cada pedaço ficou com os valores de uma pessoa e o nome da seguinte, e o sistema aprovou o resultado, com as duas chaves batendo.

Ana e José são fictícios, e nada saiu do teste. Mas a lição ficou: uma regra certa sobre um dado errado dá um resultado errado com muita confiança. A revisão provou 13 falhas, todas corrigidas.

O detalhe técnico de que mais gosto é que, quando dois recibos dividem a página, o Picote fotografa o pedaço. Recortar um PDF só esconde o texto do vizinho, que continuaria dentro do arquivo.

## O que continua em aberto

Nenhuma folha real passou por aqui, e PDF escaneado é recusado. O envio automático pelo WhatsApp foi escrito a partir da documentação e nunca falou com a Meta. Hoje, o app abre a conversa e a pessoa envia.
