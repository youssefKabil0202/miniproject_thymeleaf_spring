package com.hotel.reservation.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;

@Entity
@Table(name = "reservations")
public class Reservation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull(message = "La date d'arrivée est obligatoire")
    @Column(name = "check_in", nullable = false)
    private LocalDate checkIn;

    @NotNull(message = "La date de départ est obligatoire")
    @Column(name = "check_out", nullable = false)
    private LocalDate checkOut;

    @NotNull(message = "Le statut est obligatoire")
    @Enumerated(EnumType.STRING)
    private ReservationStatus statut = ReservationStatus.CONFIRMED;

    @Column(nullable = false)
    private BigDecimal total = BigDecimal.ZERO;

    @NotNull(message = "Le choix d'une chambre est obligatoire")
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "chambre_id", nullable = false)
    private Chambre chambre;

    @NotNull(message = "Le choix d'un client est obligatoire")
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "client_id", nullable = false)
    private Client client;

    // Default Constructor
    public Reservation() {}

    // Callback to automatically compute reservation total before saving/updating
    @PrePersist
    @PreUpdate
    public void calculateTotal() {
        if (checkIn != null && checkOut != null && chambre != null) {
            long days = ChronoUnit.DAYS.between(checkIn, checkOut);
            if (days > 0) {
                this.total = chambre.getPrixNuit().multiply(BigDecimal.valueOf(days));
            } else {
                this.total = BigDecimal.ZERO;
            }
        }
    }

    // Getters & Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public LocalDate getCheckIn() {
        return checkIn;
    }

    public void setCheckIn(LocalDate checkIn) {
        this.checkIn = checkIn;
    }

    public LocalDate getCheckOut() {
        return checkOut;
    }

    public void setCheckOut(LocalDate checkOut) {
        this.checkOut = checkOut;
    }

    public ReservationStatus getStatut() {
        return statut;
    }

    public void setStatut(ReservationStatus statut) {
        this.statut = statut;
    }

    public BigDecimal getTotal() {
        return total;
    }

    public void setTotal(BigDecimal total) {
        this.total = total;
    }

    public Chambre getChambre() {
        return chambre;
    }

    public void setChambre(Chambre chambre) {
        this.chambre = chambre;
    }

    public Client getClient() {
        return client;
    }

    public void setClient(Client client) {
        this.client = client;
    }
}
