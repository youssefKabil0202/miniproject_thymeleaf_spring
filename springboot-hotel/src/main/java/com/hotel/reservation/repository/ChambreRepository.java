package com.hotel.reservation.repository;

import com.hotel.reservation.model.Chambre;
import com.hotel.reservation.model.RoomType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ChambreRepository extends JpaRepository<Chambre, Long> {
    Optional<Chambre> findByNumero(String numero);
    List<Chambre> findByType(RoomType type);
    List<Chambre> findByDisponible(boolean disponible);
    List<Chambre> findByTypeAndDisponible(RoomType type, boolean disponible);
}
