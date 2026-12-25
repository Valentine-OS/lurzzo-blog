---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: A frase torta de quem faz o serviço
fonte: https://github.com/Valentine-OS/lurzzo-blog/pull/1
---

Um cliente grande pede o certificado ISO 9001, e a metalúrgica pequena copia o manual de outra empresa. O papel fica bonito e não bate com a oficina. O Gramil tenta o contrário. Ele pergunta coisas como "Saiu peça ruim. Para onde ela vai e quem decide o destino?" e encaixa a resposta, com as palavras de quem contou, em um dos 12 documentos do sistema da qualidade.

Se ninguém respondeu, aparece uma lacuna, e o documento não pode ser aprovado. "Não fazemos isso hoje" também vale como resposta: com dono e data, vira compromisso. Redigir com IA foi descartado porque ela poderia inventar um controle que a fábrica não tem.

![Página do Gramil com uma resposta à esquerda e o documento montado à direita](assets/telas/gramil.webp "A resposta entra no documento com as palavras de quem contou.")

## O texto velho que vencia o novo

O app tinha proteção para duas pessoas mexendo na mesma resposta. O servidor recusava uma gravação baseada em versão antiga. Mesmo assim, um rascunho velho passava por cima do texto novo, porque a tela mandava a versão mais recente junto com o texto antigo. O servidor não via conflito nenhum.

Vale testar o que a tela envia, e não só o que o servidor recusa. A revisão reprovou o app com nove achados, todos com os testes passando, e todos foram corrigidos.

## O que continua em aberto

O Gramil prepara a fábrica, mas não certifica ninguém. O texto oficial da norma, que é pago, não foi lido, e as referências vêm de fontes públicas. Falta uma fábrica, um consultor ou um auditor dizer se os documentos servem.
