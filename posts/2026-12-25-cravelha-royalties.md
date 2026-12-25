---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: O teste instável estava certo
fonte: https://github.com/Valentine-OS/lurzzo-blog/pull/1
---

Um pagamento que não veio não avisa. O compositor recebe extratos do Ecad, da editora e da distribuidora, cada um com seu formato e calendário, e precisaria comparar tudo linha por linha para notar que uma música sumiu. O Cravelha reúne os arquivos, mostra quanto cada música rendeu e aponta o que parece faltar, com a conta e um texto para reclamar.

O painel é uma tablatura: cada fonte é uma corda, cada pagamento é uma nota. Na página de entrada ela toca, e no mês sem pagamento a corda fica muda.

![Tablatura do Cravelha com uma nota vazada na corda da TV aberta](assets/telas/cravelha.webp "A nota vazada é o pagamento que não veio.")

## O bug que estes textos encontraram

O app já tinha sido dado como pronto. Ao levantar o histórico para escrever sobre ele, o agente viu que a mesma bateria de testes tinha passado no pull request e falhado minutos depois, na versão principal. Ninguém tinha olhado.

Parecia teste instável. Não era. Em um computador lento, quem recarregasse a página logo após gravar podia perder o extrato. A correção coube em uma linha. O teste que a protege também precisou ser refeito, porque a primeira versão passava com o defeito ou sem ele.

Verde no pull request não encerra o trabalho. Alguém precisa olhar o que acontece depois.

## O que continua em aberto

Nenhum extrato real foi testado, e o app não lê PDF. O que ele aponta é suspeita, não dívida comprovada. E nenhuma pessoa tinha ouvido a tablatura quando o histórico foi escrito.
