package com.servicefinder.service;

import com.servicefinder.dto.BookingRequest;
import com.servicefinder.dto.BookingResponse;
import com.servicefinder.exception.BadRequestException;
import com.servicefinder.exception.ResourceNotFoundException;
import com.servicefinder.model.Booking;
import com.servicefinder.model.BookingStatus;
import com.servicefinder.model.ServiceListing;
import com.servicefinder.model.User;
import com.servicefinder.repository.BookingRepository;
import com.servicefinder.repository.ReviewRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final ReviewRepository reviewRepository;
    private final ServiceListingService serviceListingService;

    private static final Set<String> VALID_STATUSES = Set.of("PENDING", "CONFIRMED", "REJECTED", "COMPLETED", "CANCELLED");

    public Booking create(BookingRequest request, User customer) {
        ServiceListing service = serviceListingService.getById(request.getServiceId());

        if (!service.isActive()) {
            throw new BadRequestException("This service is not currently available for booking");
        }
        if (service.getProvider().getId().equals(customer.getId())) {
            throw new BadRequestException("You cannot book your own service");
        }

        Booking booking = new Booking();
        booking.setService(service);
        booking.setCustomer(customer);
        booking.setProvider(service.getProvider());
        booking.setBookingDate(request.getBookingDate());
        booking.setTimeSlot(request.getTimeSlot());
        booking.setNotes(request.getNotes());
        booking.setStatus(BookingStatus.PENDING);

        return bookingRepository.save(booking);
    }

    public Booking updateStatus(Long bookingId, String newStatus, User requester) {
        Booking booking = getById(bookingId);

        String status = newStatus.toUpperCase();
        if (!VALID_STATUSES.contains(status)) {
            throw new BadRequestException("Invalid booking status: " + newStatus);
        }

        boolean isProvider = booking.getProvider().getId().equals(requester.getId());
        boolean isCustomer = booking.getCustomer().getId().equals(requester.getId());
        boolean isAdmin = requester.getRole().name().equals("ADMIN");

        if (status.equals("CANCELLED")) {
            if (!isCustomer && !isAdmin) {
                throw new BadRequestException("Only the customer can cancel a booking");
            }
        } else if (status.equals("CONFIRMED") || status.equals("REJECTED") || status.equals("COMPLETED")) {
            if (!isProvider && !isAdmin) {
                throw new BadRequestException("Only the provider can update this booking's status");
            }
        }

        booking.setStatus(BookingStatus.valueOf(status));
        return bookingRepository.save(booking);
    }

    public Booking getById(Long id) {
        return bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with id: " + id));
    }

    public List<Booking> getByCustomer(User customer) {
        return bookingRepository.findByCustomer(customer);
    }

    public List<Booking> getByProvider(User provider) {
        return bookingRepository.findByProvider(provider);
    }

    public List<Booking> getAll() {
        return bookingRepository.findAll();
    }

    public BookingResponse toDto(Booking b) {
        boolean reviewed = reviewRepository.findByBookingId(b.getId()).isPresent();
        return new BookingResponse(
                b.getId(),
                b.getService().getId(),
                b.getService().getTitle(),
                b.getCustomer().getId(),
                b.getCustomer().getName(),
                b.getCustomer().getPhone(),
                b.getProvider().getId(),
                b.getProvider().getName(),
                b.getProvider().getBusinessName(),
                b.getBookingDate(),
                b.getTimeSlot(),
                b.getNotes(),
                b.getStatus().name(),
                reviewed
        );
    }

    public List<BookingResponse> toDtoList(List<Booking> list) {
        return list.stream().map(this::toDto).collect(Collectors.toList());
    }
}
