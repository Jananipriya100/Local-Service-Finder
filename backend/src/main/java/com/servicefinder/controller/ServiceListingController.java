package com.servicefinder.controller;

import com.servicefinder.dto.ServiceListingRequest;
import com.servicefinder.dto.ServiceListingResponse;
import com.servicefinder.model.ServiceListing;
import com.servicefinder.security.UserPrincipal;
import com.servicefinder.service.ServiceListingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/services")
@RequiredArgsConstructor
public class ServiceListingController {

    private final ServiceListingService serviceListingService;

    @GetMapping
    public ResponseEntity<List<ServiceListingResponse>> search(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String location,
            @RequestParam(required = false) String keyword) {
        List<ServiceListing> results = serviceListingService.search(category, location, keyword);
        return ResponseEntity.ok(serviceListingService.toDtoList(results));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ServiceListingResponse> getOne(@PathVariable Long id) {
        return ResponseEntity.ok(serviceListingService.toDto(serviceListingService.getById(id)));
    }

    @GetMapping("/my-listings")
    public ResponseEntity<List<ServiceListingResponse>> myListings(@AuthenticationPrincipal UserPrincipal principal) {
        List<ServiceListing> listings = serviceListingService.getByProvider(principal.getUser());
        return ResponseEntity.ok(serviceListingService.toDtoList(listings));
    }

    @PostMapping
    public ResponseEntity<ServiceListingResponse> create(@Valid @RequestBody ServiceListingRequest request,
                                                           @AuthenticationPrincipal UserPrincipal principal) {
        ServiceListing created = serviceListingService.create(request, principal.getUser());
        return ResponseEntity.ok(serviceListingService.toDto(created));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ServiceListingResponse> update(@PathVariable Long id,
                                                           @Valid @RequestBody ServiceListingRequest request,
                                                           @AuthenticationPrincipal UserPrincipal principal) {
        ServiceListing updated = serviceListingService.update(id, request, principal.getUser());
        return ResponseEntity.ok(serviceListingService.toDto(updated));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<Void> setActive(@PathVariable Long id,
                                           @RequestParam boolean active,
                                           @AuthenticationPrincipal UserPrincipal principal) {
        serviceListingService.setActive(id, active, principal.getUser());
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id, @AuthenticationPrincipal UserPrincipal principal) {
        serviceListingService.delete(id, principal.getUser());
        return ResponseEntity.noContent().build();
    }
}
