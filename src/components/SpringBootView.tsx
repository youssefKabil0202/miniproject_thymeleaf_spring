import React, { useState } from 'react';
import { FileCode, Folder, FileText, Copy, ArrowDownRight } from 'lucide-react';

interface CodeFile {
  name: string;
  path: string;
  content: string;
}

const SPRINGBOOT_SOURCE_FILES: CodeFile[] = [
  {
    name: "Chambre.java",
    path: "/src/main/java/com/palace/hotel/entity/Chambre.java",
    content: `package com.palace.hotel.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import lombok.*;

@Entity
@Table(name = "chambres")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Chambre {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    @NotBlank(message = "Le numéro est obligatoire")
    private String numero;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TypeChambre type;

    @Column(name = "prix_nuit", nullable = false)
    @DecimalMin(value = "0.0", inclusive = false)
    private BigDecimal prixNuit;

    @Column(nullable = false)
    private boolean disponible = true;
}`
  },
  {
    name: "Client.java",
    path: "/src/main/java/com/palace/hotel/entity/Client.java",
    content: `package com.palace.hotel.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

@Entity
@Table(name = "clients")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Client {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    @NotBlank(message = "Le nom du client est obligatoire")
    private String nom;

    @Column(unique = true, nullable = false)
    @NotBlank(message = "Le numéro de passeport est obligatoire")
    private String passeport;
}`
  },
  {
    name: "Reservation.java",
    path: "/src/main/java/com/palace/hotel/entity/Reservation.java",
    content: `package com.palace.hotel.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;
import java.time.LocalDate;
import lombok.*;

@Entity
@Table(name = "reservations")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Reservation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull(message = "Le check-in est obligatoire")
    private LocalDate checkIn;

    @NotNull(message = "Le check-out est obligatoire")
    private LocalDate checkOut;

    @Enumerated(EnumType.STRING)
    private StatutReservation statut;

    @Column(name = "total")
    private BigDecimal total;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "chambre_id", nullable = false)
    private Chambre chambre;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "client_id", nullable = false)
    private Client client;
}`
  },
  {
    name: "ReservationController.java",
    path: "/src/main/java/com/palace/hotel/controller/ReservationController.java",
    content: `package com.palace.hotel.controller;

import com.palace.hotel.entity.Reservation;
import com.palace.hotel.service.ReservationService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

@Controller
@RequestMapping("/reservations")
public class ReservationController {
    private final ReservationService reservationService;

    public ReservationController(ReservationService reservationService) {
        this.reservationService = reservationService;
    }

    @GetMapping
    public String index(Model model) {
        model.addAttribute("reservations", reservationService.findAll());
        return "reservations/index";
    }

    @PostMapping("/save")
    public String save(@Valid @ModelAttribute Reservation r, BindingResult binding, Model model) {
        if (binding.hasErrors()) {
            return "reservations/form";
        }
        reservationService.save(r);
        return "redirect:/reservations";
    }
}`
  }
];

export default function SpringBootView() {
  const [selectedFile, setSelectedFile] = useState<CodeFile>(SPRINGBOOT_SOURCE_FILES[0]);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Description Panel */}
      <div className="bg-slate-900 border border-slate-800 text-white p-6 rounded-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="bg-[#D4AF37]/10 p-2.5 rounded-xl border border-[#D4AF37]/20">
              <FileCode className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <div>
              <h1 className="font-serif font-medium text-xl text-white">Architecture & Schéma Spring Boot</h1>
              <p className="text-slate-400 text-xs mt-0.5 font-serif italic">Consultez les fichiers d'entités Hibernate JPA et contrôleurs MVC Thymeleaf prêts à être compilés.</p>
            </div>
          </div>

          <span className="text-[9px] font-bold font-mono text-[#D4AF37] tracking-wider bg-[#D4AF37]/10 border border-[#D4AF37]/30 px-3 py-1.5 rounded-lg shrink-0">
            BLUEPRINT ORM MYSQL
          </span>
        </div>
      </div>

      {/* Explorer layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-slate-900 rounded-2xl overflow-hidden border border-slate-800">
        
        {/* Left selector rail */}
        <div className="md:col-span-4 bg-slate-950/40 py-4 border-r border-slate-800 flex flex-col">
          <div className="px-4 pb-3 border-b border-slate-800 mb-3 flex items-center space-x-2 text-xs font-mono tracking-widest text-[#D4AF37]" id="springboot-sidebar-label">
            <Folder className="w-4 h-4 text-[#D4AF37]" />
            <span>SPRING-BOOT/</span>
          </div>

          <nav className="space-y-0.5 px-2">
            {SPRINGBOOT_SOURCE_FILES.map((file) => (
              <button
                key={file.name}
                onClick={() => setSelectedFile(file)}
                id={`btn-file-${file.name.replace('.', '-')}`}
                className={`w-full text-left px-3 py-2.5 rounded-xl font-mono text-xs flex items-center justify-between transition-all cursor-pointer ${
                  selectedFile.name === file.name 
                    ? 'bg-[#1E293B] text-[#D4AF37] font-bold border-l-2 border-[#D4AF37]' 
                    : 'text-slate-400 hover:bg-slate-800/30 hover:text-white'
                }`}
              >
                <span className="flex items-center space-x-2 truncate">
                  <FileText className={`w-3.5 h-3.5 shrink-0 ${selectedFile.name === file.name ? 'text-[#D4AF37]' : 'text-slate-500'}`} />
                  <span className="truncate">{file.name}</span>
                </span>
              </button>
            ))}
          </nav>
        </div>

        {/* Right viewer screen */}
        <div className="md:col-span-8 flex flex-col h-[480px] bg-slate-950 relative">
          <div className="p-4 bg-slate-950/60 border-b border-slate-800 flex items-center justify-between text-xs">
            <div>
              <span className="block text-[9px] text-slate-500 uppercase tracking-widest font-mono">Chemin de classe</span>
              <span className="font-mono text-slate-300 truncate block max-w-[320px]">{selectedFile.path}</span>
            </div>

            <button
              onClick={handleCopy}
              id="btn-copy-code"
              className="bg-slate-900 border border-slate-800 text-[#D4AF37] px-3.5 py-2 rounded-lg font-semibold flex items-center gap-1.5 hover:bg-slate-800 transition-all cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              {copied ? "Copié !" : "Copier le code"}
            </button>
          </div>

          {/* Textarea code terminal */}
          <div className="p-5 overflow-auto flex-grow font-mono text-xs text-slate-300 leading-relaxed bg-slate-950 select-text">
            <pre className="whitespace-pre">{selectedFile.content}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}
