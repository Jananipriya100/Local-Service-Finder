package com.servicefinder.controller;

import com.servicefinder.dto.BookingResponse;
import com.servicefinder.dto.ServiceListingResponse;
import com.servicefinder.dto.UserSummaryDto;
import com.servicefinder.model.Booking;
import com.servicefinder.model.Role;
import com.servicefinder.model.ServiceListing;
import com.servicefinder.model.User;
import com.servicefinder.repository.BookingRepository;
import com.servicefinder.repository.ReviewRepository;
import com.servicefinder.repository.ServiceListingRepository;
import com.servicefinder.repository.UserRepository;
import com.servicefinder.service.BookingService;
import com.servicefinder.service.ServiceListingService;
import com.servicefinder.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final UserService userService;
    private final ServiceListingService serviceListingService;
    private final BookingService bookingService;
    private final UserRepository userRepository;
    private final ServiceListingRepository serviceListingRepository;
    private final BookingRepository bookingRepository;
    private final ReviewRepository reviewRepository;

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> stats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalUsers", userRepository.count());
        stats.put("totalCustomers", userRepository.findByRole(Role.CUSTOMER).size());
        stats.put("totalProviders", userRepository.findByRole(Role.PROVIDER).size());
        stats.put("totalServices", serviceListingRepository.count());
        stats.put("totalBookings", bookingRepository.count());
        stats.put("totalReviews", reviewRepository.count());
        return ResponseEntity.ok(stats);
    }

    @GetMapping("/users")
    public ResponseEntity<List<UserSummaryDto>> allUsers() {
        List<User> users = userService.getAllUsers();
        return ResponseEntity.ok(users.stream().map(userService::toDto).collect(Collectors.toList()));
    }

    @PatchMapping("/users/{id}/status")
    public ResponseEntity<UserSummaryDto> setUserEnabled(@PathVariable Long id, @RequestParam boolean enabled) {
        User user = userService.setEnabled(id, enabled);
        return ResponseEntity.ok(userService.toDto(user));
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/services")
    public ResponseEntity<List<ServiceListingResponse>> allServices() {
        List<ServiceListing> services = serviceListingService.getAll();
        return ResponseEntity.ok(serviceListingService.toDtoList(services));
    }

    @GetMapping("/bookings")
    public ResponseEntity<List<BookingResponse>> allBookings() {
        List<Booking> bookings = bookingService.getAll();
        return ResponseEntity.ok(bookingService.toDtoList(bookings));
    }
}
