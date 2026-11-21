-- =====================================================================
-- Cardápio Online - Schema inicial (PostgreSQL)
--
-- Áreas do sistema:
--   ADMIN   -> dono da plataforma (gerencia restaurantes e gestores)
--   GESTOR  -> gestor do restaurante (gerencia categorias e produtos)
--   Cliente -> consumidor final; só consome o cardápio público (sem login no MVP)
--
-- Convenções:
--   * PK uuid (gen_random_uuid); ids públicos não sequenciais
--   * Datas em timestamptz
--   * Enums como varchar + CHECK (evita acoplamento com tipo enum do PG e facilita o JPA)
--   * Dinheiro em numeric(10,2)
-- =====================================================================

-- ---------------------------------------------------------------------
-- Trigger genérico para manter atualizado_em
-- ---------------------------------------------------------------------
CREATE FUNCTION atualiza_atualizado_em() RETURNS trigger AS $$
BEGIN
    NEW.atualizado_em = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ---------------------------------------------------------------------
-- usuario: quem faz login (ADMIN ou GESTOR)
-- ---------------------------------------------------------------------
CREATE TABLE usuario (
    id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    nome           varchar(120) NOT NULL,
    email          varchar(180) NOT NULL,
    senha_hash     varchar(100) NOT NULL,              -- BCrypt
    perfil         varchar(20)  NOT NULL,
    ativo          boolean      NOT NULL DEFAULT true,
    criado_em      timestamptz  NOT NULL DEFAULT now(),
    atualizado_em  timestamptz  NOT NULL DEFAULT now(),
    CONSTRAINT ck_usuario_perfil CHECK (perfil IN ('ADMIN', 'GESTOR'))
);
CREATE UNIQUE INDEX uq_usuario_email ON usuario (lower(email));

-- ---------------------------------------------------------------------
-- restaurante: o cliente do dono da plataforma (tenant)
-- slug é usado na URL pública: /r/{slug}
-- ---------------------------------------------------------------------
CREATE TABLE restaurante (
    id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    nome           varchar(120) NOT NULL,
    slug           varchar(80)  NOT NULL,
    descricao      varchar(500),
    telefone       varchar(20),
    logo_url       varchar(500),
    cor_primaria   char(7),                            -- ex.: #E63946
    ativo          boolean      NOT NULL DEFAULT true,
    criado_em      timestamptz  NOT NULL DEFAULT now(),
    atualizado_em  timestamptz  NOT NULL DEFAULT now(),
    CONSTRAINT uq_restaurante_slug UNIQUE (slug),
    CONSTRAINT ck_restaurante_slug CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
    CONSTRAINT ck_restaurante_cor  CHECK (cor_primaria IS NULL OR cor_primaria ~ '^#[0-9A-Fa-f]{6}$')
);

-- ---------------------------------------------------------------------
-- restaurante_usuario: vínculo gestor <-> restaurante (N:N)
-- Um restaurante pode ter vários gestores e um gestor pode cuidar de
-- mais de um restaurante. ADMIN não precisa de vínculo.
-- ---------------------------------------------------------------------
CREATE TABLE restaurante_usuario (
    restaurante_id uuid        NOT NULL REFERENCES restaurante (id) ON DELETE CASCADE,
    usuario_id     uuid        NOT NULL REFERENCES usuario (id)     ON DELETE CASCADE,
    criado_em      timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (restaurante_id, usuario_id)
);
CREATE INDEX ix_restaurante_usuario_usuario ON restaurante_usuario (usuario_id);

-- ---------------------------------------------------------------------
-- categoria: agrupamento do cardápio (Lanches, Bebidas, Sobremesas...)
-- ---------------------------------------------------------------------
CREATE TABLE categoria (
    id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    restaurante_id uuid         NOT NULL REFERENCES restaurante (id) ON DELETE CASCADE,
    nome           varchar(80)  NOT NULL,
    descricao      varchar(300),
    ordem          integer      NOT NULL DEFAULT 0,
    ativo          boolean      NOT NULL DEFAULT true,
    criado_em      timestamptz  NOT NULL DEFAULT now(),
    atualizado_em  timestamptz  NOT NULL DEFAULT now(),
    CONSTRAINT uq_categoria_nome_por_restaurante UNIQUE (restaurante_id, nome),
    -- permite FK composta em produto, garantindo que categoria e produto são do mesmo restaurante
    CONSTRAINT uq_categoria_id_restaurante UNIQUE (id, restaurante_id)
);
CREATE INDEX ix_categoria_restaurante_ordem ON categoria (restaurante_id, ordem);

-- ---------------------------------------------------------------------
-- produto: item do cardápio
--   ativo       = existe no cardápio (soft delete / oculto pelo gestor)
--   disponivel  = está em falta hoje (aparece, mas marcado indisponível)
-- ---------------------------------------------------------------------
CREATE TABLE produto (
    id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    restaurante_id uuid          NOT NULL,
    categoria_id   uuid          NOT NULL,
    nome           varchar(120)  NOT NULL,
    descricao      varchar(1000),
    preco          numeric(10,2) NOT NULL,
    ordem          integer       NOT NULL DEFAULT 0,
    ativo          boolean       NOT NULL DEFAULT true,
    disponivel     boolean       NOT NULL DEFAULT true,
    criado_em      timestamptz   NOT NULL DEFAULT now(),
    atualizado_em  timestamptz   NOT NULL DEFAULT now(),
    CONSTRAINT ck_produto_preco CHECK (preco >= 0),
    CONSTRAINT fk_produto_restaurante FOREIGN KEY (restaurante_id)
        REFERENCES restaurante (id) ON DELETE CASCADE,
    CONSTRAINT fk_produto_categoria FOREIGN KEY (categoria_id, restaurante_id)
        REFERENCES categoria (id, restaurante_id),
    -- permite FK composta em produto_midia
    CONSTRAINT uq_produto_id_restaurante UNIQUE (id, restaurante_id)
);
CREATE INDEX ix_produto_categoria_ordem ON produto (categoria_id, ordem);
CREATE INDEX ix_produto_restaurante     ON produto (restaurante_id);

-- ---------------------------------------------------------------------
-- produto_midia: fotos (2D) e modelos (3D) de um produto
--   IMAGEM  -> jpg/png/webp
--   MODELO_GLB  -> glTF binário (web / Android)
--   MODELO_USDZ -> iOS AR Quick Look
-- ---------------------------------------------------------------------
CREATE TABLE produto_midia (
    id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    produto_id     uuid         NOT NULL REFERENCES produto (id) ON DELETE CASCADE,
    tipo           varchar(20)  NOT NULL,
    url            varchar(500) NOT NULL,
    tamanho_bytes  bigint,
    principal      boolean      NOT NULL DEFAULT false,
    ordem          integer      NOT NULL DEFAULT 0,
    criado_em      timestamptz  NOT NULL DEFAULT now(),
    CONSTRAINT ck_produto_midia_tipo CHECK (tipo IN ('IMAGEM', 'MODELO_GLB', 'MODELO_USDZ')),
    CONSTRAINT ck_produto_midia_tamanho CHECK (tamanho_bytes IS NULL OR tamanho_bytes >= 0)
);
CREATE INDEX ix_produto_midia_produto ON produto_midia (produto_id, ordem);
-- no máximo uma mídia principal por produto e tipo (ex.: 1 imagem principal, 1 GLB principal)
CREATE UNIQUE INDEX uq_produto_midia_principal ON produto_midia (produto_id, tipo) WHERE principal;

-- ---------------------------------------------------------------------
-- Triggers de atualizado_em
-- ---------------------------------------------------------------------
CREATE TRIGGER tg_usuario_atualizado     BEFORE UPDATE ON usuario     FOR EACH ROW EXECUTE FUNCTION atualiza_atualizado_em();
CREATE TRIGGER tg_restaurante_atualizado BEFORE UPDATE ON restaurante FOR EACH ROW EXECUTE FUNCTION atualiza_atualizado_em();
CREATE TRIGGER tg_categoria_atualizado   BEFORE UPDATE ON categoria   FOR EACH ROW EXECUTE FUNCTION atualiza_atualizado_em();
CREATE TRIGGER tg_produto_atualizado     BEFORE UPDATE ON produto     FOR EACH ROW EXECUTE FUNCTION atualiza_atualizado_em();
