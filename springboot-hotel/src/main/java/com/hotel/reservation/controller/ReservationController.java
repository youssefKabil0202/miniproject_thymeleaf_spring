package com.hotel.reservation.controller;

import com.hotel.reservation.model.*;
import com.hotel.reservation.repository.*;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Controller
@RequestMapping("/reservations")
public class ReservationController {

    @Autowired
    private ReservationRepository reservationRepository;

    @Autowired
    private ChambreRepository chambreRepository;

    @Autowired
    private ClientRepository clientRepository;

    // List all reservations with multi-filtering (Date range start & end, status)
    @GetMapping
    public String listReservations(
            @RequestParam(value = "statut", required = false) ReservationStatus statut,
            @RequestParam(value = "start", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate start,
            @RequestParam(value = "end", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate end,
            Model model) {

        List<Reservation> reservations = reservationRepository.filterReservations(statut, start, end);

        model.addAttribute("reservations", reservations);
        model.addAttribute("statuses", ReservationStatus.values());
        model.addAttribute("selectedStatus", statut);
        model.addAttribute("selectedStart", start);
        model.addAttribute("selectedEnd", end);
        return "reservations/list";
    }

    // New Booking Step 1: Form to enter dates first, which loads only available rooms!
    @GetMapping("/creer")
    public String showCreateForm(
            @RequestParam(value = "checkIn", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate checkIn,
            @RequestParam(value = "checkOut", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate checkOut,
            Model model) {

        Reservation reservation = new Reservation();
        
        // Default to today and tomorrow if null
        if (checkIn == null) checkIn = LocalDate.now();
        if (checkOut == null) checkOut = LocalDate.now().plusDays(1);
        
        reservation.setCheckIn(checkIn);
        reservation.setCheckOut(checkOut);

        // Fetch clients
        List<Client> clients = clientRepository.findAll();
        
        // Fetch only available rooms that have NO overlaps for these dates and are set to disponible = true
        LocalDate finalCheckIn = checkIn;
        LocalDate finalCheckOut = checkOut;
        List<Chambre> availableRooms = chambreRepository.findAll().stream()
                .filter(Chambre::isDisponible)
                .filter(chambre -> {
                    List<Reservation> overlaps = reservationRepository.findOverlapping(chambre.getId(), finalCheckIn, finalCheckOut);
                    return overlaps.isEmpty();
                })
                .collect(Collectors.toList());

        model.addAttribute("reservation", reservation);
        model.addAttribute("clients", clients);
        model.addAttribute("chambres", availableRooms);
        model.addAttribute("statuses", ReservationStatus.values());
        model.addAttribute("checkIn", checkIn);
        model.addAttribute("checkOut", checkOut);
        
        return "reservations/form";
    }

    // Edit Booking form
    @GetMapping("/modifier/{id}")
    public String showEditForm(@PathVariable("id") Long id, Model model, RedirectAttributes redirectAttributes) {
        Optional<Reservation> optional = reservationRepository.findById(id);
        if (optional.isPresent()) {
            Reservation reservation = optional.get();
            List<Client> clients = clientRepository.findAll();

            // Fetch rooms: include current room + other rooms that do not collide for these selected dates
            List<Chambre> availableRooms = chambreRepository.findAll().stream()
                    .filter(c -> c.isDisponible() || c.getId().equals(reservation.getChambre().getId()))
                    .filter(chambre -> {
                        List<Reservation> overlaps = reservationRepository.findOverlappingForUpdate(
                                chambre.getId(), reservation.getId(), reservation.getCheckIn(), reservation.getCheckOut()
                        );
                        return overlaps.isEmpty();
                    })
                    .collect(Collectors.toList());

            model.addAttribute("reservation", reservation);
            model.addAttribute("clients", clients);
            model.addAttribute("chambres", availableRooms);
            model.addAttribute("statuses", ReservationStatus.values());
            model.addAttribute("checkIn", reservation.getCheckIn());
            model.addAttribute("checkOut", reservation.getCheckOut());
            return "reservations/form";
        } else {
            redirectAttributes.addFlashAttribute("error", "Réservation introuvable !");
            return "redirect:/reservations";
        }
    }

    // Save/Update Reservation
    @PostMapping("/enregistrer")
    public String saveReservation(
            @Valid @ModelAttribute("reservation") Reservation reservation, 
            BindingResult result, 
            Model model, 
            RedirectAttributes redirectAttributes) {

        // Validations
        if (reservation.getCheckIn() != null && reservation.getCheckOut() != null) {
            if (!reservation.getCheckOut().isAfter(reservation.getCheckIn())) {
                result.rejectValue("checkOut", "invalid", "La date de départ doit être après la date d'arrivée !");
            }
        }

        // Check double booking overlap
        if (!result.hasErrors() && reservation.getChambre() != null) {
            List<Reservation> overlaps;
            if (reservation.getId() == null) {
                overlaps = reservationRepository.findOverlapping(
                        reservation.getChambre().getId(), reservation.getCheckIn(), reservation.getCheckOut()
                );
            } else {
                overlaps = reservationRepository.findOverlappingForUpdate(
                        reservation.getChambre().getId(), reservation.getId(), reservation.getCheckIn(), reservation.getCheckOut()
                );
            }

            if (!overlaps.isEmpty()) {
                result.rejectValue("chambre", "overlap", "Cette chambre est occupée pour les dates sélectionnées !");
            }
        }

        if (result.hasErrors()) {
            model.addAttribute("clients", clientRepository.findAll());
            // Safe room fallback binding
            model.addAttribute("chambres", chambreRepository.findAll());
            model.addAttribute("statuses", ReservationStatus.values());
            model.addAttribute("checkIn", reservation.getCheckIn());
            model.addAttribute("checkOut", reservation.getCheckOut());
            return "reservations/form";
        }

        // Force fetch room entity to ensure total calculation has access to price in @PrePersist/@PreUpdate
        Chambre dbChambre = chambreRepository.findById(reservation.getChambre().getId()).orElse(null);
        reservation.setChambre(dbChambre);

        reservationRepository.save(reservation);
        redirectAttributes.addFlashAttribute("success", "Réservation enregistrée avec succès !");
        return "redirect:/reservations";
    }

    // Quick Cancel Reservation directly from tracking index
    @GetMapping("/annuler/{id}")
    public String cancelReservation(@PathVariable("id") Long id, RedirectAttributes redirectAttributes) {
        Optional<Reservation> optional = reservationRepository.findById(id);
        if (optional.isPresent()) {
            Reservation reservation = optional.get();
            reservation.setStatut(ReservationStatus.CANCELLED);
            reservationRepository.save(reservation);
            redirectAttributes.addFlashAttribute("success", "La réservation #" + id + " a été ANNULÉE.");
        } else {
            redirectAttributes.addFlashAttribute("error", "Réservation introuvable !");
        }
        return "redirect:/reservations";
    }

    // Delete Reservation
    @GetMapping("/supprimer/{id}")
    public String deleteReservation(@PathVariable("id") Long id, RedirectAttributes redirectAttributes) {
        if (reservationRepository.existsById(id)) {
            reservationRepository.deleteById(id);
            redirectAttributes.addFlashAttribute("success", "Réservation supprimée avec succès !");
        } else {
            redirectAttributes.addFlashAttribute("error", "Réservation introuvable !");
        }
        return "redirect:/reservations";
    }
}
