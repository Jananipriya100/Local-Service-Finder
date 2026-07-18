package com.servicefinder.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ServiceListingResponse {
    private Long id;
    private String title;
    private String description;
    private String category;
    private Double price;
    private String priceUnit;
    private String location;
    private boolean active;
    private Double averageRating;
    private Integer totalReviews;
    private Long providerId;
    private String providerName;
    private String providerBusinessName;
    private String providerPhone;
}
