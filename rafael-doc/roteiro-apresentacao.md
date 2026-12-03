# Roteiro de apresentação: Cardápio Online (Rafael)

Tempo total: **5 minutos** (3 min 20 s da apresentação coletiva + 2 perguntas da defesa individual).
Ritmo das falas: cerca de 130 a 140 palavras por minuto.

| Parte | Tempo |
|---|---|
| 1. Abertura | 0:00 a 0:30 |
| 2. Problema e cliente | 0:30 a 1:30 |
| 3. Solução e MVP | 1:30 a 3:20 |
| 4. Pergunta: hipótese mais arriscada | cerca de 50 s |
| 5. Pergunta: usuário, cliente, comprador e pagador | cerca de 50 s |

---

## 1. Abertura (0:00 a 0:30)

"Boa tarde, professor, boa tarde, colegas. Somos a equipe do **Cardápio Online**: João, Felipe, Luan e eu, Rafael. Eu apresento a abertura, o problema, o cliente e a solução. Nossa ideia cabe em uma frase: **o dono atualiza o cardápio em minutos, e o cliente vê o prato em tamanho real na própria mesa.**"

## 2. Problema e cliente (0:30 a 1:30)

"Nosso cliente é o pequeno estabelecimento: lanchonete, padaria, bar, restaurante de bairro. O cardápio dele vive em PDF, em quadro, no Instagram ou em papel plastificado. O problema aparece quando algo muda.

Entrevistamos cinco estabelecimentos, e **os cinco** contaram um caso concreto de retrabalho. Numa lanchonete, trocar o preço de um combo levou dois dias e ficou um preço errado no balcão. Num restaurante japonês, o cardápio ficou diferente no Instagram e no iFood por quatro dias. Num bar, o QR code continuou mostrando o cardápio antigo por horas.

A dor é sempre a mesma: atualizar custa tempo, depende de terceiros e gera informação divergente, e quem sofre é o cliente final, que vê um preço e paga outro."

## 3. Solução e MVP (1:30 a 3:20)

"Eu construí o MVP para resolver isso. É uma aplicação web em que o gestor cadastra categorias e produtos, com foto e modelo 3D, altera o preço e marca um item como em falta, tudo sozinho. Cada restaurante tem **um único QR code**, que sempre mostra o cardápio ativo. Trocar do almoço para o jantar não exige imprimir nada de novo.

O cliente escaneia, abre no navegador, sem instalar aplicativo, e nos pratos com modelo 3D toca em **'Ver na minha mesa'** e vê o prato em realidade aumentada, no tamanho real."

**[Demonstração de 30 a 40 s]:** painel do gestor, mudar um preço, abrir o QR no celular, tocar em "Ver na minha mesa".

"Por baixo é Java com Spring Boot, banco PostgreSQL e React. A regra de 'um cardápio ativo por vez' é garantida no servidor.

Para testar, fizemos um piloto com cinco estabelecimentos: entrevista, um teste observado, em que o gestor publica o cardápio, altera o preço, marca item em falta e abre pelo QR, e depois a oferta de R$ 29,90 por mês. Todos publicaram; **três de cinco sem ajuda, em tempo mediano de sete minutos**, e os cinco marcaram item em falta sozinhos. Mas só **dois de cinco** fizeram o fluxo completo sem ajuda: ativar o cardápio e abrir o leitor de QR foram os pontos de travamento. Os resultados completos e a decisão ficam com o próximo colega."

---

## 4. Pergunta: "Qual hipótese do projeto era mais arriscada e como foi testada?" (cerca de 50 s)

"A mais arriscada não era técnica, era comercial: que um pequeno estabelecimento **paga mensalidade** por uma plataforma simples de cardápio. Uma plataforma pode funcionar perfeitamente e não ter quem pague.

Testamos no piloto, apresentando a oferta de R$ 29,90 depois da demonstração. Resultado: **dois 'sim'**, os dois com condições, como fotos bem apresentadas e QR fixo com atualização imediata, **dois 'depende' e um 'não'**. A meta era três aceites e não foi atingida, e ninguém pagou de fato. Então a hipótese continua **em aberto**. O segundo risco era a facilidade de uso, e o piloto o enfraqueceu: só dois de cinco concluíram tudo sem ajuda."

## 5. Pergunta: "Como você diferencia usuário, cliente, comprador e pagador?" (cerca de 50 s)

"São papéis diferentes no nosso produto. **Usuário** é quem usa: o gestor, no painel, e o cliente final do restaurante, que escaneia o QR. **Cliente** é quem recebe o valor que entregamos: o estabelecimento, que ganha autonomia e deixa de reimprimir cardápio. **Comprador** é quem decide contratar: em geral o dono ou sócio, mesmo quando um gestor é quem opera o painel. **Pagador** é quem desembolsa: o estabelecimento, R$ 29,90 por mês. O consumidor final usa de graça e não paga nada, mas é ele quem faz o produto valer para o dono. Em negócio pequeno, comprador e pagador costumam ser a mesma pessoa."

---

## Cuidados

- **Cumprimento e tempo:** ajuste o "boa tarde" ao horário e treine com cronômetro, porque a demonstração é o que mais estoura o tempo.
- **Plano B para o AR:** ele só funciona no celular e com HTTPS, e depende de internet e de câmera. Deixe um vídeo curto gravado ou prints do "Ver na minha mesa" caso falhe. Se for mostrar ao vivo, abra o túnel antes (o `cloudflared` está instalado).
- **Privacidade:** a regra 15 do PDF do professor pede que os dados dos participantes sejam apresentados sem exposição indevida. Fale só do tipo de estabelecimento, sem nome nem pessoa.
- **Se perguntarem a proposta de valor em uma frase:** "O dono atualiza o cardápio sozinho, em minutos, com um QR fixo, e o cliente vê o prato em 3D na mesa."
- **Números:** todos vêm do `docs/MVP.md` (piloto registrado pelo João). Confira com ele se o relatório não mudou.
