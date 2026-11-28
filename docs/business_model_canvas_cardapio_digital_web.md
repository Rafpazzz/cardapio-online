# Business Model Canvas — Cardápio Online

- **Equipe** — João, Rafael, Luan e Felipe.
- **Autoria inicial do Canvas** — João preparou a primeira versão para orientar o trabalho da equipe.
- **Modelo de negócio proposto** — SaaS B2B com assinatura mensal por estabelecimento.
- **Produto** — plataforma web para administrar cardápios acessíveis por link ou QR Code, com fotos e visualização 3D/AR nos itens com modelo disponível.

O objetivo é dar ao estabelecimento autonomia para atualizar seu cardápio e ajudar o consumidor a entender o que será servido. Os preços, custos e metas comerciais são hipóteses de planejamento. O MVP já oferece o fluxo de gestão, publicação e consulta. A validação com estabelecimentos ainda precisa ser documentada.

---

## 1. Visão geral dos nove blocos

| Bloco | Definição resumida |
|---|---|
| 1. Segmentos de clientes | Pequenos estabelecimentos de alimentação |
| 2. Proposta de valor | Gestão autônoma do cardápio e consulta por QR Code, com fotos e 3D/AR opcional |
| 3. Canais | Prospecção e demonstrações para gestores, link e QR Code para consumidores |
| 4. Relacionamento | Cadastro e publicação em autoatendimento, com acompanhamento humano no piloto |
| 5. Fontes de receita | Hipótese de assinatura mensal por estabelecimento |
| 6. Recursos principais | Aplicação web, API, banco, armazenamento, fotos, modelos 3D e equipe |
| 7. Atividades principais | Desenvolvimento, manutenção, suporte, prospecção e validação |
| 8. Parcerias principais | Estabelecimentos-piloto e potenciais parceiros de mídia, infraestrutura e distribuição |
| 9. Estrutura de custos | Hospedagem da aplicação e da API, banco, mídias, domínio, suporte e prospecção |

O autoatendimento sustenta a promessa de autonomia e pode reduzir o esforço de suporte. O QR Code leva o consumidor ao cardápio ativo, enquanto demonstrações e prospecção ajudam a alcançar quem decide pela contratação. A assinatura precisa cobrir infraestrutura, armazenamento e operação. O 3D/AR acrescenta valor se ajudar o consumidor a entender o prato e se o custo de produzir, publicar e carregar os modelos for compatível com o que o estabelecimento aceita pagar.

## 2. Segmentos de clientes

A primeira versão deve atender um nicho específico, em vez de tentar servir a todos os restaurantes.

| Segmento | Necessidade | Prioridade |
|---|---|---|
| Hamburguerias | Cardápio visual, combos e adicionais | Alta |
| Cafeterias | Preços e itens sazonais | Alta |
| Lanchonetes | Cardápio simples e rápido | Alta |
| Restaurantes pequenos | Organização de pratos, bebidas e categorias | Média |
| Bares | Bebidas, porções e preços | Média |
| Redes de restaurantes | Vários cardápios e unidades | Futura |

O cliente inicial proposto é um estabelecimento independente com aproximadamente 10 a 80 itens, alterações frequentes de preço e pouca familiaridade com sistemas complexos.

| Papel | Quem assume |
|---|---|
| Cliente e pagador esperado | O estabelecimento, que contrataria a assinatura por unidade |
| Comprador | O proprietário ou gerente autorizado a decidir pela contratação |
| Usuário do painel | O gestor que mantém o cardápio atualizado |
| Usuário do cardápio público | O consumidor que consulta itens, preços, fotos e modelos 3D |

**Estratégia geográfica:** começar em uma cidade, entrevistar donos e acompanhar pessoalmente os primeiros testes antes de expandir.

## 3. Proposta de valor

O gestor publica e atualiza o cardápio pelo navegador. O consumidor acessa o cardápio ativo por link ou QR Code e, nos itens com modelo disponível, pode girar o prato em 3D ou colocá-lo sobre uma superfície em realidade aumentada no celular compatível.

| Problema | Solução |
|---|---|
| Reimpressão após mudança de preços | Edição no painel web |
| Dificuldade para localizar produtos | Categorias e navegação simples |
| Fotos e preços desorganizados | Layout responsivo padronizado |
| Produtos esgotados sem indicação | Controle manual de disponibilidade com aviso de item em falta |
| PDF difícil de ler no celular | Página própria para telas pequenas |
| Dependência de terceiros para editar | Autonomia do proprietário |
| Dificuldade para entender o tamanho de um prato pela foto | Visualização em 3D e em AR na escala do modelo |

O piloto deve medir se o gestor consegue publicar e atualizar o cardápio com autonomia, se o consumidor entende melhor o tamanho do prato com o 3D/AR e se o estabelecimento aceita a mensalidade proposta.

**Mensagem comercial sugerida:** “Seu cardápio sempre atualizado, sem complicação.”

## 4. Canais de aquisição e distribuição

O MVP já disponibiliza ao gestor um link copiável e um QR Code em PNG para as mesas e o balcão. Os canais abaixo são propostas para adquirir clientes.

- **Site oficial:** landing page com demonstração, exemplos, preços e cadastro.
- **Google e conteúdo orgânico:** páginas voltadas a buscas como “cardápio digital para lanchonete” e “criar cardápio QR Code”.
- **Redes sociais:** demonstrações visuais e vídeos curtos de edição do cardápio.
- **Prospecção direta:** demonstrações presenciais ou pelo próprio site a estabelecimentos selecionados.
- **Indicações e parceiros:** designers, fotógrafos gastronômicos e prestadores que já atendem restaurantes.

**Primeira meta comercial:** conseguir dez estabelecimentos interessados em testar o produto e entender suas objeções antes de investir em aquisição em escala.

## 5. Relacionamento com clientes

- O gestor pode criar a conta, cadastrar o restaurante e publicar o cardápio em autoatendimento.
- O plano do piloto prevê contato humano para apoiar os gestores e registrar dificuldades de uso.
- Central de ajuda e formulário de suporte no painel são possibilidades para uma etapa posterior.

**Indicador-chave:** proporção de clientes que publicam o primeiro cardápio sem ajuda externa. A retenção depende de um painel que o próprio estabelecimento consiga usar.

## 6. Fontes de receita

O modelo proposto é assinatura por estabelecimento. O MVP tem cadastro de gestores e restaurantes. Contratação, cobrança e gestão de assinaturas ficam fora desta versão.

A oferta inicial recomendada é **um único plano de R$ 29,90/mês**, a ser testado com estabelecimentos. Os dois planos abaixo registram o cenário comercial estudado na versão inicial do Canvas.

| Plano hipotético | Preço | Recursos |
|---|---:|---|
| Essencial | R$ 19,90/mês | 1 cardápio, até 50 produtos, categorias, fotos, QR Code e link |
| Profissional | R$ 39,90/mês | Mais produtos, personalização visual, destaques e estatísticas básicas |

“Produtos ilimitados”, se anunciado, deve estar sujeito a limites razoáveis de armazenamento e uso, informados com clareza.

**Outras receitas possíveis:** plano anual com desconto, montagem inicial opcional, personalização avançada e cobrança por múltiplas unidades.

### Simulação financeira

Fórmula: `MRR = (clientes Essencial × 19,90) + (clientes Profissional × 39,90)`.

**Cenário ilustrativo:** 100 clientes, sendo 60 no Essencial e 40 no Profissional.

- Receita Essencial: 60 × R$ 19,90 = **R$ 1.194,00/mês**.
- Receita Profissional: 40 × R$ 39,90 = **R$ 1.596,00/mês**.
- **MRR total:** R$ 2.790,00.
- **Ticket médio:** R$ 27,90/mês.
- **Receita anual simples (12 meses sem alterações):** R$ 33.480,00.
- **Saldo simplificado com R$ 500 de despesas mensais:** R$ 2.290,00/mês.

Esse saldo **não é lucro líquido**: não inclui tributos, taxas, inadimplência, cancelamentos, remuneração dos fundadores ou reinvestimento.

No cenário de plano único, 100 estabelecimentos a R$ 29,90 corresponderiam a **R$ 2.990,00 de receita recorrente mensal**, antes dos custos. Os dois cenários são simulações.

## 7. Recursos principais

### Tecnologia

| Camada | Implementação | Função |
|---|---|---|
| Frontend | React + Vite + TypeScript | Cardápio público e painel |
| Estilos | CSS | Layout responsivo |
| Backend e autenticação | Java 21, Spring Boot, Spring Security e JWT | API REST, login, regras de negócio e permissões |
| Banco | PostgreSQL e Flyway | Usuários, vínculos, restaurantes, cardápios, categorias, produtos e mídias |
| Arquivos | Disco do servidor, com volume no Docker Compose | Armazenar as fotos e os modelos enviados |
| Ambiente de desenvolvimento e demonstração | Docker Compose | Subir frontend, backend e banco juntos |
| QR Code | Biblioteca `qrcode` | Gerar o QR Code do link público e disponibilizá-lo em PNG |
| Visualização 3D/AR | `<model-viewer>`, arquivo GLB e USDZ opcional | Girar, ampliar e posicionar o modelo em AR no celular compatível |

A API verifica os vínculos entre gestores e restaurantes. O acesso público é de leitura e usa o cardápio ativo do restaurante.

### Pessoas e ativos

A equipe cobre desenvolvimento, documentação e validação. Fotos e modelos 3D são recursos da demonstração. Adotar o 3D de forma recorrente exige obter ou produzir os modelos, conferir suas dimensões e disponibilizar os arquivos para acesso pelo celular.

## 8. Atividades principais

1. Desenvolver e melhorar o produto.
2. Manter a aplicação disponível e corrigir problemas.
3. Apresentar o serviço e conquistar estabelecimentos.
4. Acompanhar gestores no piloto e registrar solicitações e dificuldades.
5. Acompanhar custos de infraestrutura e de preparação de fotos e modelos 3D.
6. Entrevistar clientes e validar melhorias.

### Indicadores de desempenho

| Métrica | O que mostra |
|---|---|
| MRR | Receita recorrente mensal |
| Clientes pagantes ativos | Base de assinantes |
| Ativação | Percentual que publica o primeiro cardápio |
| Churn | Percentual que cancela |
| CAC | Custo médio de aquisição |
| Ticket médio | Receita média por cliente |
| Tempo até publicação | Facilidade de uso |

Ativação e tempo até a publicação podem ser medidos no piloto por observação. MRR, churn e CAC são indicadores para quando houver cobrança e aquisição recorrentes.

## 9. Parcerias principais

| Parceiro potencial | Papel |
|---|---|
| Estabelecimentos-piloto | Testar o painel com cardápios reais e dar retorno sobre a oferta |
| Provedor de hospedagem | Hospedar frontend, API, banco e mídias para uma operação contínua |
| Provedor de domínio | Endereço do serviço |
| Provedor de pagamentos (futuro) | Cobrança das assinaturas |
| Designers, fotógrafos e profissionais de 3D | Indicações e produção de fotos ou modelos sob demanda |
| Associações comerciais | Acesso a estabelecimentos |

O piloto pode testar a aceitação do preço por meio de uma oferta direta. Um provedor de pagamentos passa a ser relevante na etapa de cobrança.

## 10. Estrutura de custos

| Despesa | Estimativa mensal ilustrativa |
|---|---:|
| Hospedagem do frontend | R$ 0–100 |
| Banco e armazenamento | R$ 0–200 |
| Domínio (equivalente mensal) | R$ 4–10 |
| Marketing e prospecção | R$ 200–500 |
| Ferramentas e despesas diversas | R$ 0–100 |
| **Total do cenário inicial** | **R$ 204–910** |

A faixa é uma estimativa da versão inicial. O orçamento de operação deve incluir explicitamente a hospedagem da API, o armazenamento e o tráfego de fotos e modelos, além do tempo de preparação das mídias e de suporte. Tributos, taxas de pagamento, contabilidade e remuneração também ficaram fora da simulação inicial.

---

## 11. Escopo do MVP

### Funcionalidades implementadas

- [x] Cadastro e login do gestor.
- [x] Painel administrativo para gerenciar gestores, restaurantes e seus vínculos.
- [x] Cadastro do restaurante e gestão de vários cardápios, com no máximo um ativo por restaurante.
- [x] Cadastro e edição de categorias e produtos com nome, preço e descrição, além de exclusão de produtos.
- [x] Controle manual de disponibilidade e visibilidade dos produtos.
- [x] Inclusão de fotos e modelos 3D por upload ou URL.
- [x] Cardápio público responsivo, acessível sem login pelo link ou QR Code do restaurante.
- [x] Download do QR Code em PNG. O mesmo código continua apontando para o restaurante quando o cardápio ativo muda.
- [x] Visualização de itens em 2D e, quando existe um GLB, em 3D. Em celular compatível, com HTTPS e um modelo dimensionado em metros, o botão **Ver na minha mesa** permite posicioná-lo em AR com escala fixa.

### Fora do MVP

Contratação e cobrança de assinaturas, carrinho, pedidos online, pagamentos, controle de estoque, delivery, relatórios avançados, IA, WhatsApp, n8n, automações e aplicativo nativo.

**Objetivo do MVP:** o estabelecimento deve conseguir publicar e atualizar seu cardápio com autonomia.

## 12. Arquitetura de software

```text
Consumidor, gestor e administrador (navegador)
                       |
                       v
        Frontend React + TypeScript + Vite
           Cardápio público e painéis
                       |
                       v
              API REST Spring Boot
         Spring Security, JWT e permissões
              |                     |
              v                     v
     PostgreSQL + Flyway     Arquivos em disco
                              Fotos e modelos 3D
```

### Estrutura de dados do MVP

| Tabela | Responsabilidade |
|---|---|
| `usuario` | Conta e perfil ADMIN ou GESTOR |
| `restaurante` | Dados e identificação do estabelecimento |
| `restaurante_usuario` | Vínculos entre gestores e restaurantes |
| `cardapio` | Cardápios do restaurante e estado de publicação |
| `categoria` | Organização dos itens dentro do cardápio |
| `produto` | Nome, descrição, preço, disponibilidade e visibilidade |
| `produto_midia` | Referências às fotos e aos modelos 3D por produto |

A hierarquia é restaurante → cardápio → categoria → produto → mídia. O gestor administra os restaurantes aos quais está vinculado. O QR Code usa a rota `/r/{codigo}`, com o UUID público do restaurante, e abre o cardápio ativo. A API e o banco garantem o limite de um cardápio ativo por restaurante.

A versão inicial do Canvas previa o Supabase. O MVP foi implementado com API própria em Spring Boot, PostgreSQL e arquivos em disco. A hospedagem para operação comercial ainda precisa ser definida.

Para os detalhes técnicos, consulte a documentação do [frontend e AR](../frontend/README.md), do [backend e API](../backend/README.md), da [migração de cardápios](../backend/src/main/resources/db/migration/V2__cardapio.sql) e do [ambiente de demonstração](../docker-compose.yml).

## 13. Validação do MVP

O principal risco comercial é que o gestor consiga resolver o problema com opções gratuitas ou de baixo custo. O piloto proposto usa o MVP já implementado para observar a autonomia de gestão e testar a aceitação da oferta.

| Hipótese | Experimento | O que registrar |
|---|---|---|
| Atualizar o cardápio é um problema frequente | Entrevistar proprietários sobre a última mudança de preço ou de item e sobre as ferramentas que usam hoje | Frequência das mudanças, dificuldades, tempo gasto e soluções atuais |
| O gestor consegue publicar e atualizar o cardápio com autonomia | Observar o gestor publicar um cardápio, alterar um preço e escanear o QR Code para conferir a atualização | Conclusão sem ajuda, tempo, erros e etapas em que precisou de apoio |
| O 3D/AR ajuda a estimar o tamanho do prato | Usar um prato com largura medida e pedir ao consumidor que estime o tamanho pela foto e em AR. Alternar a ordem entre participantes e revelar a medida ao fim | Erro absoluto em centímetros em cada condição e dificuldades para abrir ou posicionar o modelo |
| O estabelecimento aceita pagar R$ 29,90 por mês | Apresentar a mensalidade após a demonstração e convidar o decisor para um piloto com o preço explícito | Aceites de participação pelo preço, recusas e objeções |

### Metas experimentais

- **5 entrevistas** com proprietários.
- **5 estabelecimentos** testando o MVP.
- **3 estabelecimentos** aceitando participar do piloto pelo valor apresentado, com o aceite registrado.

O aceite ao preço é um sinal de disposição a pagar. Uma contratação ou um pagamento, se ocorrer, deve ser registrado separadamente. A decisão de perseverar ou pivotar deve considerar esses sinais, a conclusão das tarefas sem ajuda, as dificuldades observadas e o custo de preparar as mídias. Os resultados e as limitações do piloto devem ser registrados no [relatório do MVP](MVP.md).

## 14. Riscos e mitigação

| Risco | Resposta proposta |
|---|---|
| Concorrência gratuita | Nicho bem definido e experiência superior |
| Resistência à mensalidade | Testar preço, plano anual e configuração opcional |
| Cadastro trabalhoso | Formulários rápidos e edição simples |
| Cancelamentos | Entender causas e melhorar valor percebido |
| Armazenamento caro | Limitar e otimizar imagens |
| Poucos clientes novos | Vendas diretas, demonstrações e indicações |
| Custo ou demora para preparar modelos 3D | Começar com poucos itens do piloto e registrar o tempo e o custo por modelo |
| AR indisponível ou modelo fora de escala | Testar por HTTPS em celulares compatíveis e conferir a escala dos modelos. Manter a consulta por foto |

## 15. Etapas de execução e evidências

| Etapa | Situação | Evidência ou ação |
|---|---|---|
| Estruturar o negócio | Documentado | Canvas inicial de João e análises de Canvas e proposta de valor |
| Implementar o MVP | Implementado | Painéis, API, cardápio público, QR Code, fotos e visualização 3D/AR no repositório |
| Validar com estabelecimentos e consumidores | Resultados pendentes de documentação | Guardar registros de entrevistas, tarefas, testes em celulares e aceites ou recusas da oferta |
| Consolidar a entrega | Pendente | Atualizar o relatório do MVP, registrar a decisão do grupo e incorporar as evidências ao PDF coletivo |

## 16. Decisões e hipóteses em aberto

1. **Implementação adotada** — aplicação web em React, API Spring Boot e PostgreSQL. A gestão do cardápio e sua consulta por QR Code formam o fluxo principal. O 3D/AR foi incluído para itens com modelo disponível.
2. **Foco do piloto** — testar com pequenos estabelecimentos independentes, começando por hamburguerias, cafeterias e lanchonetes. As entrevistas devem orientar a escolha do primeiro nicho comercial.
3. **Monetização a testar** — plano único de R$ 29,90/mês por estabelecimento.
4. **Próxima decisão do grupo** — usar as evidências do piloto para decidir se mantém o segmento, a oferta e o 3D/AR na proposta comercial ou se ajusta algum deles.

## 17. Conclusão

O **Cardápio Online** já permite que um gestor publique e atualize um cardápio e que o consumidor o consulte por QR Code. O piloto deve esclarecer se essa autonomia resolve um problema importante para o estabelecimento, se o 3D/AR melhora a consulta dos pratos e se os benefícios justificam a mensalidade proposta.
