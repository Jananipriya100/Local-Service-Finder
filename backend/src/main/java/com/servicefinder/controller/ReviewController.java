package com.servicefinder.controller;

import com.servicefinder.dto.ReviewRequest;
import com.servicefinder.dto.ReviewResponse;
import com.servicefinder.model.Review;
import com.servicefinder.model.ServiceListing;
import com.servicefinder.security.UserPrincipal;
import com.servicefinder.service.ReviewService;
import com.servicefinder.service.ServiceListingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewService reviewService;
    private final ServiceListingService serviceListingService;

    @PostMapping
    public ResponseEntity<ReviewResponse> create(@Valid @RequestBody ReviewRequest request,
                                                  @AuthenticationPrincipal UserPrincipal principal) {
        Review review = reviewService.create(request, principal.getUser());
        return ResponseEntity.ok(reviewService.toDto(review));
    }

    @GetMapping("/service/{serviceId}")
    public ResponseEntity<List<ReviewResponse>> getByService(@PathVariable Long serviceId) {
        ServiceListing service = serviceListingService.getById(serviceId);
        List<Review> reviews = reviewService.getByService(service);
        return ResponseEntity.ok(reviewService.toDtoList(reviews));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id, @AuthenticationPrincipal UserPrincipal principal) {
        reviewService.delete(id, principal.getUser());
        return ResponseEntity.noContent().build();
    }
}
