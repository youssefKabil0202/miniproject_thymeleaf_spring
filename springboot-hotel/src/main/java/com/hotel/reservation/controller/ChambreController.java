package com.hotel.reservation.controller;

import com.hotel.reservation.model.Chambre;
import com.hotel.reservation.model.RoomType;
import com.hotel.reservation.repository.ChambreRepository;
import com.hotel.reservation.repository.ReservationRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.util.List;
import java.util.Optional;

@Controller
@RequestMapping("/chambres")
public class ChambreController {

    @Autowired
    private ChambreRepository chambreRepository;

    @Autowired
    private ReservationRepository reservationRepository;

    // Get list of Chambres with filtering (type, disponible)
    @GetMapping
    public String listChambres(
            @RequestParam(value = "type", required = false) RoomType type,
            @RequestParam(value = "disponible", required = false) Boolean disponible,
            Model model) {

        List<Chambre> chambres;

        if (type != null && disponible != null) {
            chambres = chambreRepository.findByTypeAndDisponible(type, disponible);
        } else if (type != null) {
            chambres = chambreRepository.findByType(type);
        } else if (disponible != null) {
            chambres = chambreRepository.findByDisponible(disponible);
        } else {
            chambres = chambreRepository.findAll();
        }

        model.addAttribute("chambres", chambres);
        model.addAttribute("types", RoomType.values());
        model.addAttribute("selectedType", type);
        model.addAttribute("selectedDisponible", disponible);
        return "chambres/list";
    }

    // Toggle availability directly
    @GetMapping("/toggle/{id}")
    public String toggleAvailability(@PathVariable("id") Long id, RedirectAttributes redirectAttributes) {
        Optional<Chambre> optional = chambreRepository.findById(id);
        if (optional.isPresent()) {
            Chambre chambre = optional.get();
            chambre.setDisponible(!chambre.isDisponible());
            chambreRepository.save(chambre);
            redirectAttributes.addFlashAttribute("success", "Statut de la chambre " + chambre.getNumero() + " mis à jour !");
        } else {
            redirectAttributes.addFlashAttribute("error", "Chambre introuvable !");
        }
        return "redirect:/chambres";
    }

    // New Chambre form
    @GetMapping("/creer")
    public String showCreateForm(Model model) {
        model.addAttribute("chambre", new Chambre());
        model.addAttribute("types", RoomType.values());
        return "chambres/form";
    }

    // Edit Chambre form
    @GetMapping("/modifier/{id}")
    public String showEditForm(@PathVariable("id") Long id, Model model, RedirectAttributes redirectAttributes) {
        Optional<Chambre> optional = chambreRepository.findById(id);
        if (optional.isPresent()) {
            model.addAttribute("chambre", optional.get());
            model.addAttribute("types", RoomType.values());
            return "chambres/form";
        } else {
            redirectAttributes.addFlashAttribute("error", "Chambre introuvable !");
            return "redirect:/chambres";
        }
    }

    // Save/Update Chambre
    @PostMapping("/enregistrer")
    public String saveChambre(@Valid @ModelAttribute("chambre") Chambre chambre, BindingResult result, Model model, RedirectAttributes redirectAttributes) {
        if (result.hasErrors()) {
            model.addAttribute("types", RoomType.values());
            return "chambres/form";
        }

        // Check if room number is unique (except when editing the same room)
        Optional<Chambre> existing = chambreRepository.findByNumero(chambre.getNumero());
        if (existing.isPresent() && (chambre.getId() == null || !existing.get().getId().equals(chambre.getId()))) {
            result.rejectValue("numero", "duplicate", "Ce numéro de chambre existe déjà !");
            model.addAttribute("types", RoomType.values());
            return "chambres/form";
        }

        chambreRepository.save(chambre);
        redirectAttributes.addFlashAttribute("success", "Chambre enregistrée avec succès !");
        return "redirect:/chambres";
    }

    // Delete Chambre
    @GetMapping("/supprimer/{id}")
    public String deleteChambre(@PathVariable("id") Long id, RedirectAttributes redirectAttributes) {
        if (reservationRepository.existsByChambreId(id)) {
            redirectAttributes.addFlashAttribute("error", "Impossible de supprimer cette chambre car elle possède des réservations !");
        } else {
            chambreRepository.deleteById(id);
            redirectAttributes.addFlashAttribute("success", "Chambre supprimée avec succès !");
        }
        return "redirect:/chambres";
    }
}
