package com.hotel.reservation.controller;

import com.hotel.reservation.model.*;
import com.hotel.reservation.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Controller
public class DashboardController {

    @Autowired
    private ChambreRepository chambreRepository;

    @Autowired
    private ReservationRepository reservationRepository;

    @GetMapping("/")
    public String index(
            @RequestParam(value = "startDate", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam(value = "endDate", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate,
            Model model) {

        // Default to today and next week if dates not provided
        if (startDate == null) startDate = LocalDate.now();
        if (endDate == null) endDate = LocalDate.now().plusDays(7);

        List<Chambre> rooms = chambreRepository.findAll();
        List<Reservation> reservations = reservationRepository.findAll();

        long totalRooms = rooms.size();
        long availableRooms = rooms.stream().filter(Chambre::isDisponible).count();

        // 1. Occupancy rate = (occupied rooms / total rooms) * 100% for a given period
        // A room is "occupied" if it has any non-cancelled, non-checkedout reservation that overlaps with the period
        LocalDate finalStart = startDate;
        LocalDate finalEnd = endDate;
        
        long occupiedRoomsCount = rooms.stream().filter(room -> {
            return reservations.stream()
                    .filter(r -> r.getChambre().getId().equals(room.getId()))
                    .filter(r -> r.getStatut() == ReservationStatus.CONFIRMED || r.getStatut() == ReservationStatus.CHECKED_IN)
                    .anyMatch(r -> finalStart.compareTo(r.getCheckOut()) < 0 && finalEnd.compareTo(r.getCheckIn()) > 0);
        }).count();

        double occupancyRate = totalRooms > 0 
                ? ((double) occupiedRoomsCount / totalRooms) * 100.0 
                : 0.0;

        // 2. RevPAR (Revenue Per Available Room) = total room revenue / total available rooms
        // Total room revenue = sum of active booking totals
        BigDecimal totalRevenue = reservations.stream()
                .filter(r -> r.getStatut() != ReservationStatus.CANCELLED)
                .map(Reservation::getTotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal revPar = availableRooms > 0 
                ? totalRevenue.divide(BigDecimal.valueOf(availableRooms), 2, RoundingMode.HALF_UP) 
                : BigDecimal.ZERO;

        // 3. Revenue by room type
        Map<RoomType, BigDecimal> revenueByRoomType = reservations.stream()
                .filter(r -> r.getStatut() != ReservationStatus.CANCELLED)
                .collect(Collectors.groupingBy(
                        r -> r.getChambre().getType(),
                        Collectors.reducing(BigDecimal.ZERO, Reservation::getTotal, BigDecimal::add)
                ));

        // Ensure keys exist in mapping
        for (RoomType type : RoomType.values()) {
            revenueByRoomType.putIfAbsent(type, BigDecimal.ZERO);
        }

        // Add stats to model
        model.addAttribute("totalRooms", totalRooms);
        model.addAttribute("availableRooms", availableRooms);
        model.addAttribute("occupiedRooms", occupiedRoomsCount);
        model.addAttribute("occupancyRate", String.format("%.1f", occupancyRate));
        model.addAttribute("totalRevenue", totalRevenue);
        model.addAttribute("revPar", revPar);
        model.addAttribute("revenueByRoomType", revenueByRoomType);
        model.addAttribute("startDate", startDate);
        model.addAttribute("endDate", endDate);

        return "dashboard";
    }
}
