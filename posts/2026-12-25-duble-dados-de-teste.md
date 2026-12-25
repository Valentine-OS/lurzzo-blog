---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: Cem pedidos errados, e a conferência aprovou todos
fonte: https://github.com/Valentine-OS/lurzzo-blog/pull/1
---

Gerar um CPF válido é fácil. Difícil é inventar uma loja inteira em que o total do pedido seja a soma dos itens, o pagamento cubra o valor e a entrega venha depois do envio. O Dublê recebe a descrição das tabelas de um sistema e preenche tudo com brasileiros fictícios, para ninguém precisar testar com uma cópia dos dados dos clientes.

Antes de liberar o arquivo, uma segunda parte do programa refaz as contas. Parecia uma boa rede de segurança.

![Página do Dublê mostrando a soma de um pedido e as datas de cada etapa](assets/telas/duble.webp "Um pedido inventado em que a conta e as datas precisam fechar.")

## Dois olhos com o mesmo ponto cego

O agente revisor trocou o nome de uma tabela. Em vez de itens_pedido, usou pedido_produtos. O gerador não percebeu que as duas estavam ligadas, e os 100 pedidos do teste saíram com total diferente da soma. A conferência aprovou os 100, porque também não reconheceu a ligação.

Separar gerador e verificador não adianta se os dois partem da mesma suposição. Agora, quando o programa não consegue ligar um total aos itens, ele diz isso em voz alta. Os três modelos de exemplo nunca mostrariam o problema: eles usavam os nomes que o autor já tinha imaginado.

## O que continua em aberto

Um CPF ou telefone sorteado pode coincidir com o de alguém, e a tela avisa. O Dublê só lê PostgreSQL e MySQL. Parte das faixas de CEP foi escrita de memória pelo agente e ainda precisa ser conferida em fonte oficial.
