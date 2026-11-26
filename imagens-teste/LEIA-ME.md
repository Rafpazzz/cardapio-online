# imagens-teste

Fotos e modelos 3D de **demonstração**, separados do código da aplicação. Servem para apresentar o MVP com o
restaurante de teste ("restaurante 1"). Nada aqui é usado pelo sistema em produção.

```
imagens-teste/
├── imagens/               fotos dos produtos (JPG, 700 px) do Wikimedia Commons
├── modelos/               modelos 3D (.glb) gerados por código
├── ferramentas/
│   └── gerar-modelos.js   gera os .glb (node, sem dependências)
├── aplicar-midias.sql     liga as fotos e os modelos aos produtos no banco
├── CREDITOS.md            autor e licença de cada foto
└── LEIA-ME.md             este arquivo
```

## O que tem

| Produto | Foto | Modelo 3D |
|---|---|---|
| macacheira frita | sim | sim |
| fritas | sim | sim |
| lasanha a bolonhesa | sim | sim |
| Prato Feito | sim | sim |
| Água | sim | não |
| Coca-Cola | sim | não |

Os modelos 3D são **estilizados** (formas simples e cores sólidas), feitos para demonstrar o visualizador 3D/AR. Não
são escaneamentos reais dos pratos.

## Como aparece no sistema

O front-end serve esta pasta em `http://localhost:5173/imagens-teste/...` durante o desenvolvimento (o Vite faz isso;
no Docker Compose a pasta é montada em `/imagens-teste`). As mídias dos produtos apontam para esses endereços, por
exemplo `/imagens-teste/modelos/fritas.glb`.

> Isso vale só para o servidor de desenvolvimento. Num servidor de produção, esses arquivos precisariam ser hospedados
> (upload no sistema ou um armazenamento de arquivos), pois o build do front-end não inclui esta pasta.

## Aplicar no banco

Com o Docker Compose rodando, a partir da raiz do repositório:

```powershell
Get-Content imagens-teste\aplicar-midias.sql | docker compose exec -T db psql -U cardapio -d cardapio_online
```

O script só mexe nos produtos do "restaurante 1", reconhece os produtos pelo nome e pode ser repetido sem duplicar nada.
Para desfazer, remova as mídias pela tela de edição do produto ou apague as linhas de `produto_midia` com URL que
começa por `/imagens-teste/`.

## Regerar os modelos 3D

```powershell
node imagens-teste\ferramentas\gerar-modelos.js
```

O resultado é sempre o mesmo. Para mudar cores e formas, edite as funções de cada prato no próprio script.

## Usar modelos reais

Troque os arquivos de `modelos/` por `.glb` escaneados (Polycam, Luma AI, Kiri Engine) ou modelados no Blender, mantendo
os mesmos nomes, e o sistema passa a mostrá-los sem nenhuma outra mudança. Se usar material de terceiros, registre a
fonte e a licença no `CREDITOS.md`.
