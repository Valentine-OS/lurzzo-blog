---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: "O site está em dia." Só que ninguém tinha conseguido ler
fonte: https://github.com/Valentine-OS/lurzzo-blog/pull/1
---

Manutenção de site bem feita não aparece. O dono do negócio só lembra da mensalidade quando a página cai. O Tramela lê cada site por fora, uma vez por dia, confere vinte itens e prepara um boletim mensal com a marca da agência, escrito para quem tem uma floricultura e não para quem programa.

O maior risco desse produto é dizer "em dia" sobre um site que não foi verificado.

![Página do Tramela com um boletim de segurança de uma padaria fictícia](assets/telas/tramela.webp "O boletim que o cliente da agência recebe, preso pela tramela.")

## O mesmo erro, duas vezes

A primeira versão do plano caía nele, porque dava "em dia" a tudo que não tivesse problema. Um agente mostrou que um site que bloqueia a leitura sairia como saudável, e nasceu a situação "sem leitura".

O plano foi corrigido e virou código, com 73 testes passando. Aí a revisão montou um caso com uma leitura boa no começo do mês e três bloqueadas depois. O boletim saiu com "O site está em dia" e "no ar em 4 de 4 leituras".

A regra estava escrita, os testes estavam verdes e o erro voltou por outra porta. Se "não sei" não tiver um nome próprio no sistema, alguma contagem vai colocá-lo do lado bom.

## O que continua em aberto

O Tramela nunca leu um site público, só servidores montados para o teste. Os e-mails são simulados. A leitura externa não é teste de invasão, e nenhuma agência disse ainda se o boletim faria diferença.
