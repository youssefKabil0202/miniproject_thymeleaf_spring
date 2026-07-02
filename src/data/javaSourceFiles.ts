export interface CodeFile {
  name: string;
  path: string;
  language: string;
  content: string;
}

export const SPRINGBOOT_SOURCE_FILES: CodeFile[] = [
  {
    name: "pom.xml",
    path: "/pom.xml",
    language: "xml",
    content: `<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>
    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.2.4</version>
    </parent>
    <groupId>com.hotel</groupId>
    <artifactId>reservation-system</artifactId>
    <version>1.0.0</version>
    <name>hotel-reservation-system</name>
    <description>Hotel Reservation System in Spring Boot</description>
    <properties>
        <java.version>17</java.version>
    </properties>
    <dependencies>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-jpa</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-thymeleaf</artifactId>
        </dependency>
        <dependency>
            <groupId>com.mysql</groupId>
            <artifactId>mysql-connector-j</artifactId>
            <scope>runtime</scope>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-validation</artifactId>
        </dependency>
    </dependencies>
</project>`
  },
  {
    name: "application.properties",
    path: "/src/main/resources/application.properties",
    language: "properties",
    content: `# MySQL Database Connection Settings
spring.datasource.url=jdbc:mysql://localhost:3306/hotel_db?useSSL=false&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=yourpassword

# Hibernate JPA Settings
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

# Thymeleaf Settings
spring.thymeleaf.cache=false`
  },
  {
    name: "Chambre.java",
    path: "/src/main/java.../model/Chambre.java",
    language: "java",
    content: `package com.hotel.reservation.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;

@Entity
@Table(name = "chambres")
public class Chambre {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Le numéro est obligatoire")
    @Column(unique = true, nullable = false)
    private String numero;

    @NotNull
    @Enumerated(EnumType.STRING)
    private RoomType type;

    @NotNull
    @DecimalMin(value = "0.0", inclusive = false)
    private BigDecimal prixNuit;

    private boolean disponible = true;

    // getters, setters, constructors
}`
  },
  {
    name: "Client.java",
    path: "/src/main/java.../model/Client.java",
    language: "java",
    content: `package com.hotel.reservation.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;

@Entity
@Table(name = "clients")
public class Client {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Le nom est obligatoire")
    private String nom;

    @NotBlank(message = "Le passeport est obligatoire")
    @Column(unique = true, nullable = false)
    private String passeport;

    // getters, setters, constructors
}`
  },
  {
    name: "Reservation.java",
    path: "/src/main/java.../model/Reservation.java",
    language: "java",
    content: `package com.hotel.reservation.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;

@Entity
@Table(name = "reservations")
public class Reservation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDate checkIn;
    private LocalDate checkOut;

    @Enumerated(EnumType.STRING)
    private ReservationStatus statut = ReservationStatus.CONFIRMED;

    private BigDecimal total = BigDecimal.ZERO;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "chambre_id", nullable = false)
    private Chambre chambre;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "client_id", nullable = false)
    private Client client;

    @PrePersist
    @PreUpdate
    public void calculateTotal() {
        if (checkIn != null && checkOut != null && chambre != null) {
            long days = ChronoUnit.DAYS.between(checkIn, checkOut);
            if (days > 0) {
                this.total = chambre.getPrixNuit().multiply(BigDecimal.valueOf(days));
            }
        }
    }
}`
  },
  {
    name: "ReservationRepository.java",
    path: "/src/main/java.../repository/ReservationRepository.java",
    language: "java",
    content: `package com.hotel.reservation.repository;

import com.hotel.reservation.model.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.time.LocalDate;
import java.util.List;

public interface ReservationRepository extends JpaRepository<Reservation, Long> {
    boolean existsByClientId(Long clientId);
    boolean existsByChambreId(Long chambreId);

    @Query("SELECT r FROM Reservation r WHERE r.chambre.id = :chambreId " +
           "AND r.statut != 'CANCELLED' " +
           "AND (:checkIn < r.checkOut AND :checkOut > r.checkIn)")
    List<Reservation> findOverlapping(@Param("chambreId") Long chambreId,
                                      @Param("checkIn") LocalDate checkIn,
                                      @Param("checkOut") LocalDate checkOut);

    @Query("SELECT r FROM Reservation r WHERE " +
           "(:statut IS NULL OR r.statut = :statut) AND " +
           "(:start IS NULL OR r.checkIn >= :start) AND " +
           "(:end IS NULL OR r.checkOut <= :end)")
    List<Reservation> filterReservations(@Param("statut") ReservationStatus statut,
                                         @Param("start") LocalDate start,
                                         @Param("end") LocalDate end);
}`
  },
  {
    name: "DashboardController.java",
    path: "/src/main/java.../controller/DashboardController.java",
    language: "java",
    content: `package com.hotel.reservation.controller;

import com.hotel.reservation.model.*;
import com.hotel.reservation.repository.*;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@Controller
public class DashboardController {
    // Collects rooms, calculates occupation rate, computes period occupancy intervals, RevPAR total rooms
}`
  },
  {
    name: "ReservationController.java",
    path: "/src/main/java.../controller/ReservationController.java",
    language: "java",
    content: `package com.hotel.reservation.controller;

import com.hotel.reservation.model.*;
import com.hotel.reservation.repository.*;
import jakarta.validation.Valid;
import org.springframework.stereotype.Controller;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@Controller
@RequestMapping("/reservations")
public class ReservationController {
    // Overlapping double booking validation checks, available rooms selection list for checkIn dates
}`
  }
];
