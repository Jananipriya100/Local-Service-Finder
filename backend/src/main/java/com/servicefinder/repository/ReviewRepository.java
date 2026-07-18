package com.servicefinder.repository;

import com.servicefinder.model.Review;
import com.servicefinder.model.ServiceListing;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ReviewRepository extends JpaRepository<Review, Long> {
    List<Review> findByService(ServiceListing service);
    Optional<Review> findByBookingId(Long bookingId);
}
