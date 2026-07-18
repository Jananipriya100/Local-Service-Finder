package com.servicefinder.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class BookingResponse {
    private Long id;
    private Long serviceId;
    private String serviceTitle;
    private Long customerId;
    private String customerName;
    private String customerPhone;
    private Long providerId;
    private String providerName;
    private String providerBusinessName;
    private LocalDate bookingDate;
    private String timeSlot;
    private String notes;
    private String status;
    private boolean reviewed;
}
