package com.servicefinder.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class BookingStatusUpdateRequest {
    @NotBlank
    private String status; // CONFIRMED, REJECTED, COMPLETED, CANCELLED
}
