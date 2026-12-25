---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: Por que o [CPF_1] era perigoso
fonte: https://github.com/Valentine-OS/lurzzo-blog/pull/1
---

Um advogado quer resumir uma petição com IA e tem duas opções ruins: expor os dados do cliente ou trocar tudo à mão. O Biombo é uma extensão do Chrome que segura a colagem no ChatGPT, no Claude ou no Gemini e troca cada dado por um marcador, como [CPF_412]. Quando a resposta chega, o painel lateral a mostra com os dados verdadeiros de volta.

Tudo roda no navegador, sem conta nem servidor. A lista que liga cada marcador ao dado real fica só na memória.

![Uma petição fictícia dividida por um biombo, com os dados trocados por marcadores do lado direito](assets/telas/biombo.webp "À esquerda, o texto de quem escreve. À direita, o que a IA recebe.")

## Um bug encontrado antes de existir código

O plano original contava os marcadores a partir de 1 em cada sessão. Parece inofensivo. Mas uma conversa com a IA dura mais do que a memória do navegador. Quem voltasse a uma conversa antiga poderia ver o [CPF_1] preenchido com o CPF de outro cliente.

Um agente que recebeu a tarefa de quebrar o plano percebeu isso no papel. Agora a contagem começa em um número sorteado e nunca volta atrás. Em um produto de privacidade, o caminho de volta é tão perigoso quanto o de ida: devolver o dado errado é pior do que não devolver nada.

## O que continua em aberto

A extensão foi testada em réplicas dos três sites, não com contas reais. Ela não lê anexos nem imagens, e um nome incomum sem contexto pode passar. Trocar nomes por marcadores também não dispensa os cuidados da LGPD.
