-- =====================================================================
-- V2: cardápios
--
-- Hierarquia nova:  restaurante -> cardápio -> categoria -> produto
--   * um restaurante pode ter vários cardápios (ex.: Almoço, Jantar);
--   * só UM cardápio pode estar ativo por restaurante (garantido por índice único parcial);
--   * o QR code do restaurante mostra o cardápio ativo.
--
-- Os dados que já existiam (categorias ligadas direto ao restaurante) são movidos para
-- um cardápio padrão chamado "Cardápio principal", que fica ativo.
-- =====================================================================

CREATE TABLE cardapio (
    id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    restaurante_id uuid         NOT NULL REFERENCES restaurante (id) ON DELETE CASCADE,
    nome           varchar(120) NOT NULL,
    descricao      varchar(500),
    ativo          boolean      NOT NULL DEFAULT false,
    criado_em      timestamptz  NOT NULL DEFAULT now(),
    atualizado_em  timestamptz  NOT NULL DEFAULT now(),
    CONSTRAINT uq_cardapio_nome_por_restaurante UNIQUE (restaurante_id, nome),
    -- permite FK composta em categoria, garantindo que cardápio e categoria são do mesmo restaurante
    CONSTRAINT uq_cardapio_id_restaurante UNIQUE (id, restaurante_id)
);

-- no máximo um cardápio ativo por restaurante
CREATE UNIQUE INDEX uq_cardapio_ativo_por_restaurante ON cardapio (restaurante_id) WHERE ativo;

CREATE TRIGGER tg_cardapio_atualizado BEFORE UPDATE ON cardapio
    FOR EACH ROW EXECUTE FUNCTION atualiza_atualizado_em();

-- ---------------------------------------------------------------------
-- Migração dos dados existentes: um cardápio padrão para cada restaurante que já tem categorias
-- ---------------------------------------------------------------------
INSERT INTO cardapio (restaurante_id, nome, ativo)
SELECT DISTINCT restaurante_id, 'Cardápio principal', true
FROM categoria;

ALTER TABLE categoria ADD COLUMN cardapio_id uuid;

UPDATE categoria c
SET cardapio_id = k.id
FROM cardapio k
WHERE k.restaurante_id = c.restaurante_id;

ALTER TABLE categoria ALTER COLUMN cardapio_id SET NOT NULL;

ALTER TABLE categoria
    ADD CONSTRAINT fk_categoria_cardapio FOREIGN KEY (cardapio_id, restaurante_id)
        REFERENCES cardapio (id, restaurante_id);

-- o nome da categoria agora é único dentro do cardápio (e não mais dentro do restaurante)
ALTER TABLE categoria DROP CONSTRAINT uq_categoria_nome_por_restaurante;
ALTER TABLE categoria ADD CONSTRAINT uq_categoria_nome_por_cardapio UNIQUE (cardapio_id, nome);

CREATE INDEX ix_categoria_cardapio_ordem ON categoria (cardapio_id, ordem);
