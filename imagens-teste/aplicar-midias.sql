-- Liga as fotos e os modelos 3D de teste aos produtos do "restaurante 1".
--
-- Os arquivos ficam nesta pasta (imagens/ e modelos/) e são servidos pelo front-end em /imagens-teste/...
-- Pode rodar quantas vezes quiser: não duplica nada (só insere o que ainda não existe).
--
-- Como aplicar (com o Docker Compose rodando, a partir da raiz do repositório):
--   Get-Content imagens-teste\aplicar-midias.sql | docker compose exec -T db psql -U cardapio -d cardapio_online
--
-- Para o 3D, só "macacheira frita", "fritas", "lasanha a bolonhesa" e "Prato Feito" têm modelo.

WITH midias(produto, tipo, url, ordem) AS (
    VALUES
        ('macacheira frita',     'IMAGEM',     '/imagens-teste/imagens/macacheira-frita.jpg',  0),
        ('macacheira frita',     'MODELO_GLB', '/imagens-teste/modelos/macacheira-frita.glb',  1),
        ('fritas',               'IMAGEM',     '/imagens-teste/imagens/fritas.jpg',            0),
        ('fritas',               'MODELO_GLB', '/imagens-teste/modelos/fritas.glb',            1),
        ('lasanha a bolonhesa',  'IMAGEM',     '/imagens-teste/imagens/lasanha-bolonhesa.jpg', 0),
        ('lasanha a bolonhesa',  'MODELO_GLB', '/imagens-teste/modelos/lasanha-bolonhesa.glb', 1),
        ('prato feito',          'IMAGEM',     '/imagens-teste/imagens/prato-feito.jpg',       0),
        ('prato feito',          'MODELO_GLB', '/imagens-teste/modelos/prato-feito.glb',       1),
        ('agua',                 'IMAGEM',     '/imagens-teste/imagens/agua.jpg',              0),
        ('coca-cola',            'IMAGEM',     '/imagens-teste/imagens/coca-cola.jpg',         0)
)
INSERT INTO produto_midia (produto_id, tipo, url, principal, ordem)
SELECT p.id,
       m.tipo,
       m.url,
       -- a primeira mídia de cada tipo vira a principal (no máximo uma por produto e tipo)
       NOT EXISTS (SELECT 1 FROM produto_midia x WHERE x.produto_id = p.id AND x.tipo = m.tipo AND x.principal),
       m.ordem
FROM midias m
JOIN produto p ON lower(translate(p.nome, 'ÁÀÂÃÉÊÍÓÔÕÚÇáàâãéêíóôõúç', 'AAAAEEIOOOUCaaaaeeioooUc')) = m.produto
JOIN restaurante r ON r.id = p.restaurante_id AND lower(r.nome) = 'restaurante 1'
WHERE NOT EXISTS (SELECT 1 FROM produto_midia x WHERE x.produto_id = p.id AND x.url = m.url);

-- conferência
SELECT p.nome AS produto, m.tipo, m.url, m.principal
FROM produto_midia m
JOIN produto p ON p.id = m.produto_id
JOIN restaurante r ON r.id = p.restaurante_id AND lower(r.nome) = 'restaurante 1'
ORDER BY p.nome, m.tipo;
