DOSSIÊ INDIVIDUAL: CARDÁPIO ONLINE

Avaliação Prática Integrada · Empreendedorismo e Inovação


1. IDENTIFICAÇÃO DO ESTUDANTE E FUNÇÃO PRINCIPAL

Estudante: Rafael de Moura Paz
Projeto: Cardápio Online (plataforma de cardápio digital com visualização 2D e 3D/AR)
Função principal: desenvolvimento do MVP (back-end, front-end, banco de dados e ambiente de execução com Docker)
Repositório: https://github.com/Rafpazzz/cardapio-online

Dentro do grupo, fiquei responsável por transformar a proposta em um produto que funciona: uma plataforma em que o restaurante publica o cardápio e o cliente final o abre pelo celular, por QR code, vendo cada produto em foto (2D) e em modelo 3D, com realidade aumentada (AR) nos aparelhos que a suportam.

As decisões de arquitetura foram tomadas por mim, em conversa com o grupo: monolito modular em Java 21 com Spring Boot, banco PostgreSQL, login sem estado (JWT) e front-end em React com TypeScript. O monolito foi escolhido de propósito. Para um MVP, ele é mais barato de manter e de hospedar, e a divisão em módulos deixa o caminho aberto para separar serviços no futuro, se for preciso.


2. REGISTRO DE TAREFAS, VERSÕES E EVIDÊNCIAS DE AUTORIA

A autoria de cada entrega está registrada no histórico do Git do repositório, com data e mensagem de cada versão. Os commits do código são de minha autoria (usuário Rafpazzz). Os arquivos da pasta docs (Canvas, relatório de validação do MVP, análises e pitch deck) são produção coletiva do grupo, registrada nos commits de outros integrantes (João e Francisco Luan Magalhães Lima), e não são meus. Eu os usei como fonte de evidência.

2.1 Linha do tempo das entregas

- 21/11/2026 (versão 8cd31ca): API REST em Spring Boot (monolito modular) com login JWT, perfis ADMIN e GESTOR, CRUDs de restaurantes e gestores e banco PostgreSQL com migrações (Flyway).
- 21/11/2026 (versão d71cb12): reorganização dos módulos em subpacotes por função (controller, service, repository, entity, mapper e dto), documentação Swagger e README do back-end com diagramas (DER, classes e casos de uso).
- 21/11/2026 (versão 7aa35a6): troca de todos os identificadores por UUID, para que cardápios públicos não possam ser descobertos por tentativa, e API do cardápio público.
- 25/11/2026 (versão 5e71769): front-end inicial (login e cadastro), cadastro público restrito ao perfil gestor e Docker Compose com banco, back-end e front-end.
- 25/11/2026 (versão 259fb71): painel do admin com boas-vindas, menu lateral, gestão de restaurantes e de gestores, e arquitetura em composables e componentes.
- 25/11/2026 (versão 5744a0d): painel do gestor com restaurantes e cardápios, e a regra "um cardápio ativo por vez" validada no back-end.
- 26/11/2026 (versão 6a75239): cardápio público para o cliente final (foto 2D e modelo 3D/AR) e QR code no painel do gestor.
- 26/11/2026 (versão 3f3b5ed): edição do cardápio, com categorias e produtos no painel do gestor.
- 26/11/2026 (versão 0452048): envio de fotos e modelos 3D a partir do dispositivo do gestor e material de demonstração (pasta imagens-teste).
- 26/11/2026 (versão e3ac474): ajuste do modal de edição do produto, com formulário e mídias lado a lado.
- 28/11/2026 (versão c02ca02): realidade aumentada ("Ver na minha mesa", com posicionamento no piso e escala fixa), modelos 3D de teste regerados em tamanho real (metros) e correção do acesso pelo IP da rede ou por túnel HTTPS (proxy do Vite sem o cabeçalho Origin, que causava erro 403 de CORS).

2.2 Entregas por área

Back-end (Java 21, Spring Boot)
- Cinco módulos (restaurante, usuario, auth, cardapio e publico), mais um pacote comum e outro de configuração.
- Segurança: JWT, perfis por rota (admin, gestor e público) e conferência, a cada requisição, de que o gestor só acessa os restaurantes dele.
- Regras de negócio no servidor: um cardápio ativo por vez por restaurante (também garantido por índice único no banco), exclusão bloqueada para cardápio ativo ou com categorias, e respostas de erro padronizadas por campo.
- Upload de fotos e modelos 3D com conferência do formato pelo conteúdo do arquivo e limites de tamanho.

Front-end (React, TypeScript)
- Quatro áreas: login e cadastro, painel do admin, painel do gestor e cardápio público.
- Arquitetura em composables (lógica) e componentes (interface), sem regra de negócio no front: os erros exibidos vêm da API.
- Visualizador 3D/AR com model-viewer e QR code gerado e baixável para impressão.

Banco de dados (PostgreSQL)
- Modelo normalizado com identificadores UUID, migrações versionadas e restrições de integridade (por exemplo, uma mídia principal por produto e tipo).

Ambiente e documentação
- Docker Compose com banco, back-end e front-end, iniciado com um único comando.
- READMEs do projeto, do back-end (stack, estrutura e diagramas) e do front-end, além de um documento sobre a estrutura dos módulos.

2.3 Evidências verificáveis

- Histórico do Git: datas, autoria e mensagens de cada versão.
- Testes automatizados: 32 testes automatizados no back-end (regras de cardápio, cadastro, login e JWT, upload de arquivos) e 17 regras de arquitetura (ArchUnit) que impedem um módulo de depender de outro fora do combinado.
- Documentação técnica: diagramas entidade-relacionamento, de classes e de casos de uso no README do back-end.
- Demonstração: o restaurante de teste ("restaurante 1"), com seis produtos, fotos reais de licença livre (créditos no arquivo CREDITOS.md da pasta imagens-teste) e modelos 3D estilizados de quatro pratos.
- Capturas de tela: [ANEXAR: login, painel do gestor, edição do cardápio, cardápio público no celular e visualizador 3D].

2.4 Uso de ferramentas de IA

Usei uma ferramenta de IA apenas como auxílio na construção do MVP.


3. ANÁLISE INDIVIDUAL DE UM BLOCO DO CANVAS: ATIVIDADES E RECURSOS-CHAVE, COM A ESTRUTURA DE CUSTOS

Escolhi este recorte porque é o que conheço por ter construído o produto. A análise do grupo já cobre segmentos, proposta de valor e receitas. Aqui o foco é o que é preciso fazer e ter para entregar o produto, e quanto isso custa.

3.1 Hipótese

"Um monolito simples, com um único servidor e um banco PostgreSQL, é suficiente para atender os primeiros estabelecimentos e mantém o custo mensal baixo o bastante para sustentar o plano único de R$ 29,90 previsto pelo grupo."

Por trás dessa hipótese há duas premissas:

1. O uso de cada cardápio é leve: um restaurante pequeno recebe poucos acessos por dia, e as páginas são leves.
2. O maior custo variável é o armazenamento e a entrega de fotos e modelos 3D, não o processamento.

3.2 Evidências

A favor da hipótese (observadas no MVP):
- O sistema inteiro roda em três processos: um banco, a API e o front-end. Não depende de serviços pagos de terceiros para funcionar.
- O cardápio público é somente leitura e a API devolve o cache por 60 segundos, o que reduz a carga do banco nos horários de pico, quando muitos clientes abrem o mesmo cardápio.
- Fotos e modelos têm limite de tamanho (10 MB e 25 MB), o que limita o armazenamento por produto.
- A estimativa de custos do grupo (de R$ 204 a R$ 910 por mês) é compatível com essa infraestrutura. Essa estimativa é uma hipótese de planejamento e ainda não foi confirmada com um orçamento real de hospedagem.

A favor da hipótese (observadas no piloto de campo, docs/MVP.md): o MVP funcionou sem exigir infraestrutura além da prevista. Cinco estabelecimentos publicaram e abriram o cardápio pelo QR code. Não houve pedido de recursos que o monolito não atenda. O requisito mais citado foi a atualização imediata com QR fixo, que a arquitetura já entrega, porque o QR aponta para o restaurante e não para um cardápio. O piloto não mediu custo nem carga, então não confirma nem refuta a hipótese de custo.

Limites que o MVP ainda tem (também são evidência):
- Os arquivos enviados ficam no disco do servidor. Isso funciona para um servidor só, mas não para vários, e exige cópia de segurança própria.
- Os modelos 3D da demonstração são estilizados e foram gerados por código. Modelos fotorrealistas dos pratos reais de cada cliente custam tempo e dinheiro (escaneamento ou modelagem), e esse custo não está no Canvas.
- Ainda não há limite de tentativas no cadastro e no login, nem troca de senha pelo usuário.
- Nenhuma medição de carga foi feita. A capacidade do servidor é uma estimativa, não um resultado.

3.3 Viabilidade

- A tecnologia está ao alcance do grupo? Sim. O MVP funciona de ponta a ponta com ferramentas gratuitas e abertas (Java, PostgreSQL e React).
- O custo de infraestrutura cabe no plano? É plausível para poucos clientes, mas ainda não está confirmado. Falta obter um orçamento de hospedagem e de armazenamento.
- Qual é o maior risco do bloco? O custo de produzir o 3D de cada prato. A foto o cliente tira sozinho, o modelo 3D não.
- O que escala bem? O cardápio público (leitura) escala com cache e, se preciso, com uma CDN para fotos e modelos.

3.4 Decisão

1. Manter o monolito modular na fase de validação. Separar em serviços agora aumentaria o custo e o trabalho sem resolver nenhum problema que o grupo tenha hoje.
2. Migrar o armazenamento de arquivos para um serviço externo (S3 ou similar) quando houver os primeiros clientes pagando, antes de usar mais de um servidor.
3. Tratar o 3D como diferencial opcional na oferta inicial: o restaurante já ganha valor só com a foto, o QR code e a autonomia para editar o cardápio, e o 3D entra como destaque em alguns pratos. Isso protege a margem do plano de R$ 29,90.
4. Antes de definir o preço final, conseguir um orçamento real de hospedagem e estimar o custo de produção de um modelo 3D por prato.

Como saberei se a decisão estava certa: se, com o MVP no ar para os primeiros estabelecimentos, o custo mensal por cliente ficar abaixo de uma fração definida do plano e o dono do restaurante conseguir cadastrar um produto com foto sem ajuda. [DEFINIR: a fração do preço e o tempo-alvo de cadastro, combinados com o grupo.]


4. ANÁLISE DA PROPOSTA DE VALOR E DA VIABILIDADE

4.1 Quem é o cliente

O cliente que paga é o dono ou gestor de um pequeno estabelecimento alimentício independente, como lanchonete, cafeteria ou hamburgueria, que hoje usa cardápio impresso, PDF ou imagens em redes sociais. Há ainda o cliente final, que é quem escaneia o QR code e consulta o cardápio no celular. Ele não paga, mas é quem faz o produto ter valor para o dono, porque é ele quem vê o resultado.

4.2 Qual benefício é entregue

Para o dono, o benefício principal é a autonomia: ele cria e atualiza categorias, produtos, preços e fotos sozinho, sem reimprimir cardápio e sem depender de terceiros. Um mesmo QR code, impresso uma única vez, passa a mostrar sempre o cardápio ativo, e trocar de cardápio (por exemplo, de almoço para jantar) não exige nada novo na mesa. Marcar um produto como "em falta" também é imediato.

Para o cliente final, o benefício é abrir o cardápio no navegador, sem instalar aplicativo, e ver o prato em foto e, quando houver, em modelo 3D que pode girar e ser colocado sobre a mesa em realidade aumentada.

Esses benefícios aparecem no MVP funcionando. O piloto do grupo (cinco estabelecimentos, registrado em docs/MVP.md) já deu uma primeira medição para o lado do dono: todos publicaram o cardápio, 3 de 5 sem ajuda, em tempo mediano de 7 minutos, e 5 de 5 marcaram um item em falta sozinhos. Para o cliente final não há medição: o piloto não envolveu consumidores. O restante da análise trata esses benefícios como hipóteses parcialmente validadas.

4.3 O que há de diferente e o que não há

Cardápios digitais já existem, e muitos são gratuitos ou baratos. O diferencial que o MVP permite sustentar é a combinação de simplicidade para o dono (poucas telas, regras claras) com a visualização 3D e AR do prato. A simplicidade é mais fácil de provar, porque pode ser medida com um teste de uso. O 3D chama atenção, mas só vale se o cliente final realmente o usar e se isso influenciar o pedido. No piloto, 4 dos 5 participantes abriram o AR e dois (B e D) viram uso em pratos caros ou de destaque, enquanto E viu pouco valor num cardápio que muda todo dia. As medidas reais dos pratos não foram registradas e não houve consumidores finais, então o piloto não prova que o AR ajuda a estimar o tamanho. Ele só indica interesse pontual.

4.4 Quem paga e como o negócio se sustenta

Quem paga é o estabelecimento, por assinatura mensal. O grupo trabalha com a hipótese de um plano único de R$ 29,90 por mês. Do ponto de vista técnico, o que sustenta esse preço é um custo por cliente baixo: um servidor e um banco compartilhados entre vários restaurantes (todos os dados ficam separados por restaurante dentro do mesmo sistema), mais o armazenamento das mídias.

4.5 Principais custos

- Hospedagem do back-end e do front-end.
- Banco de dados PostgreSQL.
- Armazenamento e entrega de fotos e modelos 3D, que tende a ser o custo que mais cresce com o número de clientes.
- Domínio e certificado de segurança.
- Produção dos modelos 3D dos pratos, que hoje não está prevista no Canvas e pode ser o maior custo por cliente.
- Tempo de suporte e de captação de clientes, que não aparece na infraestrutura, mas pesa em um negócio de assinatura barata.

4.6 Premissas

1. Pequenos estabelecimentos estão dispostos a pagar uma mensalidade por uma plataforma simples de cardápio (é a hipótese central do grupo, ainda não confirmada).
2. O dono do restaurante consegue usar o painel sem treinamento.
3. O cliente final abre o QR code e o cardápio carrega bem em celulares comuns e com internet móvel normal.
4. O 3D aumenta o valor percebido o suficiente para justificar o esforço de produzi-lo.
5. O custo de infraestrutura por cliente cabe no preço do plano.

4.7 Avaliação de viabilidade

O que o piloto de campo já diz (docs/MVP.md, cinco estabelecimentos): todos relataram um caso concreto de retrabalho ao atualizar o cardápio, o que sustenta o problema. Sobre pagar, houve 2 respostas "sim" com condições (fotos bem apresentadas e QR fixo com atualização imediata), 2 "depende" e 1 "não". A meta de 3 aceites não foi atingida e nenhum pagamento foi registrado, então a premissa 1 continua em aberto. As dificuldades de uso se concentraram em ativar o cardápio e abrir o leitor de QR: só 2 de 5 concluíram o fluxo inteiro sem ajuda, o que enfraquece a premissa 2 (usar o painel sem treinamento). Um participante relatou precisar recarregar a página para ver uma atualização, e a causa ainda não foi investigada.

A viabilidade técnica está comprovada pelo MVP: o fluxo completo funciona, do cadastro do restaurante até o cliente ver o prato em 3D pelo QR code. A viabilidade econômica ainda não está comprovada. O risco mais forte é o concorrente gratuito: se o dono já tem um PDF ou uma página em rede social que resolve, a assinatura precisa entregar algo claramente melhor. Minha avaliação é que o caminho mais seguro é vender primeiro a autonomia e a facilidade, e usar o 3D como diferencial que atrai, e só depois medir quanto ele pesa na decisão de pagar.


5. REFLEXÃO: DIFICULDADE, APRENDIZAGEM E PRÓXIMO EXPERIMENTO

[REVISAR: rascunho para eu complementar com minhas palavras e minha vivência.]

5.1 Uma dificuldade

Tive duas dificuldades, uma técnica e uma de negócio, e as duas apontaram para o mesmo problema: o que funciona na minha máquina não é o que o cliente vai usar.

A primeira foi fazer a realidade aumentada funcionar no celular. No computador, o visualizador 3D funcionava, mas o botão "Ver na minha mesa" só aparece em aparelho compatível e exige HTTPS. Para testar no celular, abri o front-end pelo IP da rede e por túnel HTTPS, e o back-end passou a responder 403 por causa do CORS, porque o endereço de origem mudava. Resolvi com um ajuste no proxy do Vite, que remove o cabeçalho Origin, e documentei no README do front-end como repetir o teste. Os modelos também apareciam com tamanho errado na mesa, e tive que regerá-los em metros, centralizados e com a base no chão. O piloto confirmou que isso importa: um participante comentou que o prato em AR parecia exagerado.

A segunda foi o 3D como negócio. Não encontrei modelos 3D de pratos prontos com licença segura, e acabei gerando modelos estilizados por código. Para a demonstração bastou, mas mostrou que o 3D tem um custo de produção por prato que o Canvas não previa. A foto o dono tira sozinho, o modelo 3D não.

5.2 Uma aprendizagem

Aprendi que o MVP prova menos do que parece. Eu tinha o fluxo completo funcionando, do cadastro ao prato na mesa, e achava que o painel era simples. O piloto mostrou o contrário: só 2 de 5 gestores concluíram tudo sem ajuda, e as dificuldades estavam justamente nos passos que eu considerava óbvios, ativar o cardápio e abrir o leitor de QR. Funcionar não é o mesmo que ser usável sem treinamento, e isso só apareceu observando pessoas reais.

Aprendi também que o escopo do MVP é uma decisão de negócio. Deixei de fora pedidos, pagamento e aplicativo móvel para entregar completo o ciclo que testa a ideia (cadastrar, publicar, escanear e ver o prato), e foi esse ciclo que permitiu o piloto. E que dividir o sistema em módulos só vale se a divisão for verificada, por isso escrevi regras de arquitetura (ArchUnit) que falham se um módulo depender de outro fora do combinado.

5.3 Próximo experimento

Contexto: o piloto mostrou que o gargalo é a ativação do cardápio e a abertura do QR (só 2 de 5 fizeram o fluxo todo sem ajuda). Por isso, antes do experimento, vou ajustar o painel, dando mais destaque ao botão de ativar e orientando como abrir e imprimir o QR, e investigar o relato de um participante que precisou recarregar a página para ver uma atualização, cuja causa técnica ainda não foi verificada.

Experimento: repetir o teste observado com novos gestores, sem explicar o sistema antes, e medir separadamente a publicação e o fluxo completo (publicar, ativar, alterar preço, marcar em falta e abrir pelo QR). Incluir B e D para conferir se as condições deles para o "sim" foram atendidas (fotos bem apresentadas e QR fixo com atualização imediata) e oferecer a E a semana de teste que pediu.

Hipótese testada: depois dos ajustes, o gestor consegue usar o painel sem ajuda.

Métrica: proporção de gestores que concluem o fluxo completo sem ajuda e tempo até a publicação. Sucesso: pelo menos 4 de 5 sem ajuda, contra 2 de 5 no piloto. [DEFINIR a meta com o grupo.]

Segunda etapa, para o AR: registrar a medida real do prato, alternar a ordem entre foto e AR e comparar o erro absoluto das estimativas de consumidores finais, o que o piloto não conseguiu medir.

Decisão a partir do resultado: se o fluxo completo passar de 4 em 5, seguir para uma oferta de preço com cobrança real. Se continuar travando, simplificar o painel antes de qualquer outra coisa. Se o AR não melhorar a estimativa, mantê-lo só como destaque opcional e reforçar a autonomia como principal proposta.


6. DECLARAÇÃO DE PARTICIPAÇÃO DOS DEMAIS INTEGRANTES

[CONFIRMAR com cada integrante antes de entregar. O que o repositório comprova:]

- João: preparou a primeira versão do Business Model Canvas, conduziu e registrou as entrevistas e testes do piloto (MVP.md informa que os registros foram fornecidos por ele) e atualizou o pitch deck e o relatório do MVP (commit 32618a2).
- Francisco Luan Magalhães Lima: enviou arquivos ao repositório (commits d5dd13c e 6e903af). [CONFIRMAR o que são e qual foi a função dele.]
- Felipe: [PREENCHER: não há commit nem registro dele no repositório. Descrever a função que ele realmente teve.]
- Rafael de Moura Paz (eu): desenvolvimento do MVP, descrito na seção 2.
