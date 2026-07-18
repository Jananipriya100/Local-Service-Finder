package com.servicefinder.controller;

import com.servicefinder.dto.BookingRequest;
import com.servicefinder.dto.BookingResponse;
import com.servicefinder.dto.BookingStatusUpdateRequest;
import com.servicefinder.model.Booking;
import com.servicefinder.security.UserPrincipal;
import com.servicefinder.service.BookingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;

    @PostMapping
    public ResponseEntity<BookingResponse> create(@Valid @RequestBody BookingRequest request,
                                                    @AuthenticationPrincipal UserPrincipal principal) {
        Booking booking = bookingService.create(request, principal.getUser());
        return ResponseEntity.ok(bookingService.toDto(booking));
    }

    @GetMapping("/my-bookings")
    public ResponseEntity<List<BookingResponse>> myBookings(@AuthenticationPrincipal UserPrincipal principal) {
        List<Booking> bookings = bookingService.getByCustomer(principal.getUser());
        return ResponseEntity.ok(bookingService.toDtoList(bookings));
    }

    @GetMapping("/provider-bookings")
    public ResponseEntity<List<BookingResponse>> providerBookings(@AuthenticationPrincipal UserPrincipal principal) {
        List<Booking> bookings = bookingService.getByProvider(principal.getUser());
        return ResponseEntity.ok(bookingService.toDtoList(bookings));
    }

    @GetMapping("/{id}")
    public ResponseEntity<BookingResponse> getOne(@PathVariable Long id) {
        return ResponseEntity.ok(bookingService.toDto(bookingService.getById(id)));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<BookingResponse> updateStatus(@PathVariable Long id,
                                                          @Valid @RequestBody BookingStatusUpdateRequest request,
                                                          @AuthenticationPrincipal UserPrincipal principal) {
        Booking updated = bookingService.updateStatus(id, request.getStatus(), principal.getUser());
        return ResponseEntity.ok(bookingService.toDto(updated));
    }
}
