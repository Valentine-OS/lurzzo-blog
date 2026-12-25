---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: Um cavalo, três donos e um milissegundo
fonte: https://github.com/Valentine-OS/lurzzo-blog/pull/1
---

Zéfiro é um cavalo fictício com três sócios. Quando ele é ferrado por R$ 240,00, a conta precisa virar três, e os centavos têm de fechar. A Cernelha faz isso para haras e hípicas que hospedam cavalos de outras pessoas. O serviço é registrado uma vez no corredor, a cobrança nasce dali e cada dono abre um link para ver de onde veio cada valor.

O nome é o do ponto mais alto do dorso, de onde se mede a altura do cavalo.

![Página da Cernelha com dez cavalos em baias numeradas](assets/telas/cernelha.webp "Cada cavalo na sua baia, com o que está para vencer.")

## O aviso que dependia do relógio

Quando alguém registra um serviço sem preço, o sistema deve avisar. Para isso, o código gravava o cuidado com a hora exata e depois procurava por essa mesma hora, lendo o relógio de novo. Se o milissegundo virasse entre uma leitura e outra, o serviço ficava sem preço e sem aviso.

Os testes de regra usavam um relógio parado e nunca veriam isso. Quem pegou foi um teste no navegador, com o relógio de verdade, que falhou duas vezes seguidas. A correção parou de perguntar as horas: a função que cobra agora diz se faltou preço. Também nasceu um teste em que o relógio anda a cada leitura.

## O que continua em aberto

O Pix é estático e a baixa é manual. Não há boleto nem nota fiscal. A pesquisa foi toda feita em fontes escritas, sem conversar com quem administra um haras.
