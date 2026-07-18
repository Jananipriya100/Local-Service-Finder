package com.servicefinder.service;

import com.servicefinder.dto.ReviewRequest;
import com.servicefinder.dto.ReviewResponse;
import com.servicefinder.exception.BadRequestException;
import com.servicefinder.exception.ResourceNotFoundException;
import com.servicefinder.model.Booking;
import com.servicefinder.model.BookingStatus;
import com.servicefinder.model.Review;
import com.servicefinder.model.ServiceListing;
import com.servicefinder.model.User;
import com.servicefinder.repository.BookingRepository;
import com.servicefinder.repository.ReviewRepository;
import com.servicefinder.repository.ServiceListingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final BookingRepository bookingRepository;
    private final ServiceListingRepository serviceListingRepository;

    public Review create(ReviewRequest request, User customer) {
        Booking booking = bookingRepository.findById(request.getBookingId())
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with id: " + request.getBookingId()));

        if (!booking.getCustomer().getId().equals(customer.getId())) {
            throw new BadRequestException("You can only review your own bookings");
        }
        if (booking.getStatus() != BookingStatus.COMPLETED) {
            throw new BadRequestException("You can only review a booking after the service is completed");
        }
        if (reviewRepository.findByBookingId(booking.getId()).isPresent()) {
            throw new BadRequestException("You have already reviewed this booking");
        }

        Review review = new Review();
        review.setService(booking.getService());
        review.setCustomer(customer);
        review.setBooking(booking);
        review.setRating(request.getRating());
        review.setComment(request.getComment());
        Review saved = reviewRepository.save(review);

        recalculateRating(booking.getService());

        return saved;
    }

    private void recalculateRating(ServiceListing service) {
        List<Review> reviews = reviewRepository.findByService(service);
        double avg = reviews.stream().mapToInt(Review::getRating).average().orElse(0.0);
        service.setAverageRating(Math.round(avg * 10.0) / 10.0);
        service.setTotalReviews(reviews.size());
        serviceListingRepository.save(service);
    }

    public List<Review> getByService(ServiceListing service) {
        return reviewRepository.findByService(service);
    }

    public List<Review> getAll() {
        return reviewRepository.findAll();
    }

    public void delete(Long reviewId, User requester) {
        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new ResourceNotFoundException("Review not found with id: " + reviewId));
        boolean isOwner = review.getCustomer().getId().equals(requester.getId());
        boolean isAdmin = requester.getRole().name().equals("ADMIN");
        if (!isOwner && !isAdmin) {
            throw new BadRequestException("You do not have permission to delete this review");
        }
        ServiceListing service = review.getService();
        reviewRepository.delete(review);
        recalculateRating(service);
    }

    public ReviewResponse toDto(Review r) {
        return new ReviewResponse(
                r.getId(),
                r.getService().getId(),
                r.getService().getTitle(),
                r.getCustomer().getId(),
                r.getCustomer().getName(),
                r.getRating(),
                r.getComment(),
                r.getCreatedAt()
        );
    }

    public List<ReviewResponse> toDtoList(List<Review> list) {
        return list.stream().map(this::toDto).collect(Collectors.toList());
    }
}
