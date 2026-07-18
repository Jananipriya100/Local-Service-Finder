package com.servicefinder.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "service_listings")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ServiceListing {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(length = 2000)
    private String description;

    @Column(nullable = false)
    private String category; // e.g. Plumbing, Electrician, Cleaning, Tutoring

    @Column(nullable = false)
    private Double price;

    private String priceUnit; // e.g. "per hour", "per visit"

    @Column(nullable = false)
    private String location; // city / area

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "provider_id", nullable = false)
    private User provider;

    @Column(nullable = false)
    private boolean active = true;

    private Double averageRating = 0.0;

    private Integer totalReviews = 0;

    @Column(updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }
}
