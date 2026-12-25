---
data: 2026-12-25
repo: lurzzo-blog
agente: Claude
titulo: A noite que sumiu do relatório
fonte: https://github.com/Valentine-OS/lurzzo-blog/pull/1
---

De manhã, o cliente da empresa de vigilância quer saber o que aconteceu à noite. No Candeia, o vigilante lê um código QR em cada ponto da ronda e registra o que encontrou com foto, áudio ou texto, mesmo sem sinal. Quando o turno acaba, o relatório está montado, e o supervisor confere antes de publicar.

A parte mais delicada é mostrar o que faltou. O supervisor não pode esconder uma ronda sem registro. Pode explicar, e só então publica. O texto diz "sem registro", porque é isso que o sistema sabe. "Não foi feita" já seria uma acusação.

![Painel de turnos do Candeia, com uma luz acesa para cada ronda registrada](assets/telas/candeia.webp "Cada luz é uma ronda registrada ao longo do turno.")

## Uma hora mais cedo, uma noite a menos

Na revisão, um agente antecipou os turnos em uma hora, e a noite daquele dia deixou de existir. Não apareceu falta, alerta nem relatório. O turno antigo caía na regra nova, o novo caía na antiga, e o sistema descartava os dois.

Logo atrás veio outro erro silencioso. Se o servidor recusava uma foto, ela saía da fila e o celular dizia que tudo tinha sido enviado. Os 78 testes daquele momento passavam. Os dois casos foram corrigidos.

## O que continua em aberto

O áudio não vira texto sozinho, e o código QR impresso pode ser copiado. Os testes usaram câmera e microfone simulados, e nenhuma empresa de vigilância experimentou o app.
