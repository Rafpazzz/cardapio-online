package br.com.cardapioonline.cardapio.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.UUID;

/**
 * Categoria de um cardápio. O restaurante é referenciado só pelo id (o módulo cardapio não conhece a
 * entidade Restaurante); no banco, (cardapio_id, restaurante_id) é FK composta, então cardápio e
 * categoria são obrigatoriamente do mesmo restaurante.
 */
@Entity
@Table(name = "categoria")
public class Categoria {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "restaurante_id", nullable = false, updatable = false)
    private UUID restauranteId;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "cardapio_id", nullable = false, updatable = false)
    private Cardapio cardapio;

    @Column(nullable = false, length = 80)
    private String nome;

    @Column(length = 300)
    private String descricao;

    @Column(nullable = false)
    private int ordem;

    @Column(nullable = false)
    private boolean ativo = true;

    @Column(name = "criado_em", insertable = false, updatable = false)
    private Instant criadoEm;

    @Column(name = "atualizado_em", insertable = false, updatable = false)
    private Instant atualizadoEm;

    protected Categoria() {
    }

    public Categoria(Cardapio cardapio, String nome) {
        this.cardapio = cardapio;
        this.restauranteId = cardapio.getRestauranteId();
        this.nome = nome;
    }

    public UUID getId() { return id; }
    public UUID getRestauranteId() { return restauranteId; }
    public Cardapio getCardapio() { return cardapio; }
    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }
    public String getDescricao() { return descricao; }
    public void setDescricao(String descricao) { this.descricao = descricao; }
    public int getOrdem() { return ordem; }
    public void setOrdem(int ordem) { this.ordem = ordem; }
    public boolean isAtivo() { return ativo; }
    public void setAtivo(boolean ativo) { this.ativo = ativo; }
    public Instant getCriadoEm() { return criadoEm; }
    public Instant getAtualizadoEm() { return atualizadoEm; }
}
