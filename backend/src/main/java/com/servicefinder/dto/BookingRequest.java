package com.servicefinder.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class BookingRequest {
    @NotNull
    private Long serviceId;

    @NotNull
    private LocalDate bookingDate;

    private String timeSlot;

    private String notes;
}
