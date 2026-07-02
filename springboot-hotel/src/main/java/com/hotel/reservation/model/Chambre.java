package com.hotel.reservation.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;

@Entity
@Table(name = "chambres")
public class Chambre {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Le numéro de chambre est obligatoire")
    @Column(unique = true, nullable = false)
    private String numero;

    @NotNull(message = "Le type de chambre est obligatoire")
    @Enumerated(EnumType.STRING)
    private RoomType type;

    @NotNull(message = "Le prix par nuit est obligatoire")
    @DecimalMin(value = "0.0", inclusive = false, message = "Le prix doit être supérieur à 0")
    private BigDecimal prixNuit;

    @Column(nullable = false)
    private boolean disponible = true;

    // Default Constructor
    public Chambre() {}

    // Convenience Constructor
    public Chambre(String numero, RoomType type, BigDecimal prixNuit, boolean disponible) {
        this.numero = numero;
        this.type = type;
        this.prixNuit = prixNuit;
        this.disponible = disponible;
    }

    // Getters & Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNumero() {
        return numero;
    }

    public void setNumero(String numero) {
        this.numero = numero;
    }

    public RoomType getType() {
        return type;
    }

    public void setType(RoomType type) {
        this.type = type;
    }

    public BigDecimal getPrixNuit() {
        return prixNuit;
    }

    public void setPrixNuit(BigDecimal prixNuit) {
        this.prixNuit = prixNuit;
    }

    public boolean isDisponible() {
        return disponible;
    }

    public void setDisponible(boolean disponible) {
        this.disponible = disponible;
    }
}
