---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: O programa achou que Porto Seguro era uma taxa
fonte: https://github.com/Valentine-OS/lurzzo-blog/pull/1
---

A transportadora cobrou o frete combinado? Para responder, alguém precisa achar a rota e a faixa de peso na tabela, comparar o peso real com o cubado, somar taxas e embutir o ICMS. O Cotejo refaz essa conta para cada documento de transporte e põe o cobrado ao lado do combinado, parcela por parcela. Depois escreve a contestação.

Tudo roda no navegador, porque tabela de frete é informação sigilosa.

![Tela do Cotejo com o valor cobrado em rosa e o combinado em amarelo](assets/telas/cotejo.webp "Em rosa, o cobrado. Em amarelo, o combinado. No meio, a diferença.")

## Planilha feita por gente

O documento fiscal tem formato padronizado. A planilha de preços, não. E foi ali que o programa mais tropeçou. O leitor confundiu Porto Seguro, a cidade baiana, com a taxa de seguro e a tirou da grade. Um frete certo de R$ 150,00 passou a aparecer com R$ 50,00 cobrados a mais.

Também houve o caso dos 20%, que o Excel guarda como 0,2 e o programa leu como vinte centavos. A revisão encontrou 11 falhas, oito delas nesse leitor, e todas foram corrigidas antes de o código entrar.

O cuidado virou parte do produto. Quando os documentos não provam o erro, o Cotejo pergunta em vez de acusar, e o valor em dúvida fica fora da carta.

## O que continua em aberto

Nenhum documento real foi testado, só exemplos fictícios. O programa não confere tabela por quilômetro ou por veículo e não envia o e-mail. O tamanho do problema também segue sem confirmação de quem trabalha com isso.
