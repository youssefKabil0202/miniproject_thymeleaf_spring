package com.hotel.reservation.repository;

import com.hotel.reservation.model.Reservation;
import com.hotel.reservation.model.ReservationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface ReservationRepository extends JpaRepository<Reservation, Long> {

    // Simple check if a customer has any bookings
    boolean existsByClientId(Long clientId);

    // Simple check if a room has any bookings
    boolean existsByChambreId(Long chambreId);

    // SQL/JPQL overlap checks: Starts before existing check-out AND ends after existing check-in
    @Query("SELECT r FROM Reservation r WHERE r.chambre.id = :chambreId " +
           "AND r.statut != 'CANCELLED' " +
           "AND (:checkIn < r.checkOut AND :checkOut > r.checkIn)")
    List<Reservation> findOverlapping(@Param("chambreId") Long chambreId,
                                      @Param("checkIn") LocalDate checkIn,
                                      @Param("checkOut") LocalDate checkOut);

    // Overlap checks for update operations: Exclude current reservation ID from collision check
    @Query("SELECT r FROM Reservation r WHERE r.chambre.id = :chambreId " +
           "AND r.id != :resId " +
           "AND r.statut != 'CANCELLED' " +
           "AND (:checkIn < r.checkOut AND :checkOut > r.checkIn)")
    List<Reservation> findOverlappingForUpdate(@Param("chambreId") Long chambreId,
                                               @Param("resId") Long resId,
                                               @Param("checkIn") LocalDate checkIn,
                                               @Param("checkOut") LocalDate checkOut);

    // Dynamic filtration query for reservations by date range (checkIn >= start) AND (checkOut <= end) and status
    @Query("SELECT r FROM Reservation r WHERE " +
           "(:statut IS NULL OR r.statut = :statut) AND " +
           "(:start IS NULL OR r.checkIn >= :start) AND " +
           "(:end IS NULL OR r.checkOut <= :end)")
    List<Reservation> filterReservations(@Param("statut") ReservationStatus statut,
                                         @Param("start") LocalDate start,
                                         @Param("end") LocalDate end);
}
