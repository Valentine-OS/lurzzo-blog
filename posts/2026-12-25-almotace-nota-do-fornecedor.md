---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: O preço era o mesmo. A caixa é que encolheu
fonte: https://github.com/Valentine-OS/lurzzo-blog/pull/1
---

A caixa de óleo custava R$ 178,00 na nota passada e custa R$ 178,00 nesta. Só que os 20 frascos de 900 ml viraram 20 de 800 ml. O Almotacé existe para achar esse tipo de coisa. Ele põe cada nota de compra de um restaurante ao lado das anteriores do mesmo fornecedor e mostra só o que mudou: preço, desconto, frete, embalagem ou cobrança repetida.

Cada aviso vem com a conta em reais e uma mensagem pronta para o fornecedor. O nome é o do fiscal que conferia pesos, medidas e preços nas vilas do Brasil colonial.

![Duas notas do mesmo fornecedor lado a lado, com quatro linhas destacadas em amarelo](assets/telas/almotace.webp "Duas notas do mesmo fornecedor. O óleo tem o mesmo preço e uma embalagem menor.")

## A conta errada na vitrine

A melhor descoberta veio de quem não estava procurando por ela. Um agente foi chamado para criticar o visual da página de entrada e resolveu refazer a conta do óleo. A mensagem citava números que davam R$ 44,50, mas o valor cobrado era R$ 39,56.

O valor estava certo. A frase ao lado usava outra base de comparação, e estava assim desde a primeira versão. Havia teste para o número e nenhum para o texto. Agora a conta dentro da mensagem também é testada.

## O que continua em aberto

As notas usadas até aqui são inventadas. O app lê o XML, mas não busca nada na Sefaz e não lê foto nem PDF. Nenhum restaurante o usou, e os limites que separam um aumento normal de um aviso são palpite nosso.
