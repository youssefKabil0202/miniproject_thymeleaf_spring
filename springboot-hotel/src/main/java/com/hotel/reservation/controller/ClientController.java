package com.hotel.reservation.controller;

import com.hotel.reservation.model.Client;
import com.hotel.reservation.repository.ClientRepository;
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
@RequestMapping("/clients")
public class ClientController {

    @Autowired
    private ClientRepository clientRepository;

    @Autowired
    private ReservationRepository reservationRepository;

    // List all clients
    @GetMapping
    public String listClients(Model model) {
        List<Client> clients = clientRepository.findAll();
        model.addAttribute("clients", clients);
        return "clients/list";
    }

    // New Client form
    @GetMapping("/creer")
    public String showCreateForm(Model model) {
        model.addAttribute("client", new Client());
        return "clients/form";
    }

    // Edit Client form
    @GetMapping("/modifier/{id}")
    public String showEditForm(@PathVariable("id") Long id, Model model, RedirectAttributes redirectAttributes) {
        Optional<Client> optional = clientRepository.findById(id);
        if (optional.isPresent()) {
            model.addAttribute("client", optional.get());
            return "clients/form";
        } else {
            redirectAttributes.addFlashAttribute("error", "Client introuvable !");
            return "redirect:/clients";
        }
    }

    // Save/Update Client
    @PostMapping("/enregistrer")
    public String saveClient(@Valid @ModelAttribute("client") Client client, BindingResult result, RedirectAttributes redirectAttributes) {
        if (result.hasErrors()) {
            return "clients/form";
        }

        // Validate unique passport
        Optional<Client> existing = clientRepository.findByPasseport(client.getPasseport());
        if (existing.isPresent() && (client.getId() == null || !existing.get().getId().equals(client.getId()))) {
            result.rejectValue("passeport", "duplicate", "Ce numéro de passeport est déjà enregistré !");
            return "clients/form";
        }

        clientRepository.save(client);
        redirectAttributes.addFlashAttribute("success", "Client enregistré avec succès !");
        return "redirect:/clients";
    }

    // Delete Client (Check for existing reservations first)
    @GetMapping("/supprimer/{id}")
    public String deleteClient(@PathVariable("id") Long id, RedirectAttributes redirectAttributes) {
        boolean hasReservations = reservationRepository.existsByClientId(id);

        if (hasReservations) {
            redirectAttributes.addFlashAttribute("error", "Impossible de supprimer ce client car il possède des réservations actives !");
        } else {
            clientRepository.deleteById(id);
            redirectAttributes.addFlashAttribute("success", "Client supprimé avec succès !");
        }
        return "redirect:/clients";
    }
}
