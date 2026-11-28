# MVP e validação de campo — Cardápio Online

**Equipe** — João, Rafael, Luan e Felipe.

## 1. MVP avaliado

O Cardápio Online é uma aplicação web para publicar e atualizar cardápios. O gestor cadastra categorias e produtos, edita preços e disponibilidade e disponibiliza o cardápio ativo por um QR Code do restaurante. O consumidor abre o cardápio no navegador e, quando o item tem modelo 3D e o aparelho é compatível, pode usar **Ver na minha mesa** para visualizar o prato em realidade aumentada (AR).

O piloto investigou se a atualização do cardápio é um problema recorrente, se o gestor consegue usar o MVP com autonomia e se a oferta de **R$ 29,90 por mês** desperta interesse. A demonstração de AR também gerou observações exploratórias sobre acesso e utilidade percebida. [Hipóteses e metas do Canvas](business_model_canvas_cardapio_digital_web.md#13-validação-do-mvp)

## 2. Público, procedimento e métricas

Participaram cinco estabelecimentos de perfis diferentes. Os registros vieram de dois proprietários, uma sócia e dois gestores. Os estabelecimentos e participantes foram identificados por letras para preservar sua privacidade.

1. **Entrevista.** Perguntou-se como o participante atualizava o cardápio, qual havia sido a última mudança e que dificuldades ocorreram.
2. **Teste observado.** O participante publicou um cardápio simples, alterou um preço, marcou um item como em falta e abriu o cardápio pelo QR Code. Foram registrados o tempo de publicação e os passos em que houve ajuda. A publicação foi considerada autônoma quando concluída sem ajuda nessa etapa. Para contar autonomia no fluxo inteiro, a abertura do QR Code também precisava ocorrer sem ajuda.
3. **Oferta.** Após conhecer o MVP, o participante respondeu à proposta de **R$ 29,90/mês**. As respostas foram registradas como “sim”, “depende” ou “não”, com as condições de cada estabelecimento.
4. **AR.** Os participantes com aparelho compatível experimentaram o recurso e deram estimativas de tamanho pela foto e em AR. A medida de referência do item mostrado a cada participante, a ordem das condições e a participação de consumidores finais ficaram sem registro.

## 3. Evidências por estabelecimento

| Estabelecimento | Processo atual e problema relatado | Publicação e teste | Resposta a R$ 29,90/mês |
|---|---|---|---|
| **A — Lanchonete** | Edita o PDF no Canva com ajuda de um familiar e manda imprimir. O último reajuste de um combo levou dois dias e ficou um preço incorreto no balcão. | **9 min**, com ajuda para ativar. Alterou o preço, marcou o item em falta e abriu o QR sozinho. Relatou que precisou recarregar a página. | **Depende.** A adesão depende de a atualização ser fácil ou exigir menos esforço próprio. |
| **B — Restaurante japonês** | Mantém o cardápio no Instagram e em PDF no iFood. Após adicionar um combo, os canais ficaram diferentes por quatro dias. | **6 min**, publicação sem ajuda. Alterou o preço e marcou o item em falta sozinha. Pediu ajuda para localizar o leitor de QR no celular. | **Sim**, condicionado a um cardápio com fotos bem apresentadas. Citou o tempo gasto sincronizando os canais. |
| **C — Padaria e confeitaria** | Usa cardápio impresso e plastificado. Riscou à mão um item retirado do cardápio. | **14 min**, com ajuda na maior parte da publicação. Precisou de apoio para alterar o preço e abrir a câmera. Marcou o item em falta sozinha. | **Não.** Citou dificuldade de operar o sistema sem apoio familiar. |
| **D — Bar/pub** | Usa planilha e QR Code gratuito. Na última troca de itens, o QR continuou exibindo o cardápio anterior por horas. | **4 min**, fluxo completo sem ajuda. Confirmou a atualização imediata no teste. | **Sim**, desde que o QR permaneça fixo e a atualização apareça na hora. |
| **E — Restaurante self-service** | Escreve o cardápio do dia em quadro e envia a foto pelo WhatsApp. Relatou divergências de preço entre quadro e caixa. | **7 min**, fluxo completo sem ajuda. Sugeriu aumentar o tamanho do QR impresso e perguntou sobre agendar alterações. | **Depende.** Quer ver o produto funcionando por uma semana com a equipe do caixa. |

| Estabelecimento | Estimativa pela foto | Estimativa com AR | Observação |
|---|---:|---:|---|
| A | 25 cm | 30 cm | Abriu sem ajuda e comentou que o tamanho em AR parecia exagerado. |
| B | 20 cm | 22 cm | Abriu o recurso, relatou demora no foco da câmera e viu utilidade para pratos caros. |
| C | — | — | Aparelho incompatível. Assistiu a uma demonstração em vídeo. |
| D | 30 cm | 28 cm | Abriu sem ajuda e usaria em pratos de destaque. |
| E | 18 cm | 20 cm | Abriu o recurso e viu pouca utilidade no self-service com mudanças diárias. |

**Fonte das evidências** — cinco registros de entrevista e teste fornecidos por João. As tabelas sintetizam o que foi relatado e observado em cada sessão.

## 4. Resultados e aprendizagem

| Indicador | Resultado |
|---|---|
| Entrevistas com responsáveis | **5 de 5** da meta. Houve participação de proprietários, uma sócia e gestores. |
| Estabelecimentos que testaram | **5 de 5** da meta. Todos chegaram à publicação, com diferentes níveis de ajuda. |
| Publicação sem ajuda | **3 de 5 (60%)**. B, D e E. Tempo mediano de **7 minutos** e intervalo de **4 a 14 minutos**, incluindo sessões com ajuda. |
| Fluxo completo sem ajuda | **2 de 5 (40%)**. D e E. B publicou sozinha, mas pediu ajuda com o leitor de QR. |
| Alteração de preço sem ajuda | **4 de 5 (80%)**. |
| Marcação de item em falta sem ajuda | **5 de 5 (100%)**. |
| Resposta à oferta de R$ 29,90/mês | **2 “sim” com condições, 2 “depende” e 1 “não”**. A meta de três aceites ficou em aberto. Os registros não incluem contratação ou pagamento. |
| Acesso à visualização em AR | **4 de 5 participantes**, incluindo todos os quatro com aparelho compatível. As estimativas mudaram nos quatro casos. |

Todos os entrevistados relataram uma situação concreta em que a atualização do cardápio gerou retrabalho ou divergência de informação. No MVP, a marcação de item em falta foi a ação mais autônoma. A ativação do cardápio e a abertura do leitor de QR concentraram as dificuldades. O relato de A indica uma atualização que exigiu recarregar a página naquela sessão. Sua causa técnica ainda precisa ser verificada.

As duas respostas positivas ao preço indicam interesse inicial. Fotos, atualização confiável do QR e adaptação da equipe pesaram nas respostas. No AR, B e D identificaram usos para pratos selecionados, enquanto E viu pouco benefício para um cardápio que muda todos os dias.

## 5. Limitações

- A amostra é pequena e reúne cinco perfis de estabelecimento. Os resultados descrevem as sessões e ainda não permitem escolher um segmento com confiança.
- Os tempos incluem sessões com ajuda e medem a publicação de cardápios simples. A autonomia em uso recorrente precisa ser observada no próprio estabelecimento.
- O teste de AR foi exploratório com responsáveis pelos estabelecimentos. Sem as medidas de referência e um teste com consumidores finais, não é possível concluir se a estimativa ficou mais precisa.
- As respostas ao preço foram declaradas durante as sessões. As condições dos dois “sim” ainda precisam ser acompanhadas em um piloto.

## 6. Decisão recomendada para o próximo ciclo

**Perseverar com a gestão autônoma do cardápio e o QR Code, ajustando a publicação antes de ampliar o piloto.** Os cinco testes mostram que o fluxo pode ser concluído. Os dois fluxos totalmente autônomos indicam que ainda há trabalho de usabilidade antes de sustentar a promessa de autonomia.

1. Dar mais destaque à ação de ativar o cardápio e melhorar a orientação para abrir e imprimir o QR. Reproduzir o relato de recarga da página antes de atribuir uma causa técnica.
2. Retestar com gestores e medir separadamente publicação e fluxo completo sem ajuda. Acompanhar B e D para verificar se as condições da oferta foram atendidas e oferecer a E a semana de teste que solicitou. Registrar a confirmação ao preço de R$ 29,90 separadamente de eventuais pagamentos.
3. Manter o AR como recurso opcional para itens de destaque. No próximo teste, registrar a medida real do prato, alternar a ordem entre foto e AR e comparar o erro absoluto das estimativas com consumidores finais.
