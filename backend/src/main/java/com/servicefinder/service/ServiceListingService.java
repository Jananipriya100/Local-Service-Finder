package com.servicefinder.service;

import com.servicefinder.dto.ServiceListingRequest;
import com.servicefinder.dto.ServiceListingResponse;
import com.servicefinder.exception.BadRequestException;
import com.servicefinder.exception.ResourceNotFoundException;
import com.servicefinder.model.ServiceListing;
import com.servicefinder.model.User;
import com.servicefinder.repository.ServiceListingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ServiceListingService {

    private final ServiceListingRepository serviceListingRepository;

    public ServiceListing create(ServiceListingRequest request, User provider) {
        ServiceListing listing = new ServiceListing();
        listing.setTitle(request.getTitle());
        listing.setDescription(request.getDescription());
        listing.setCategory(request.getCategory());
        listing.setPrice(request.getPrice());
        listing.setPriceUnit(request.getPriceUnit());
        listing.setLocation(request.getLocation());
        listing.setProvider(provider);
        listing.setActive(true);
        return serviceListingRepository.save(listing);
    }

    public ServiceListing update(Long id, ServiceListingRequest request, User provider) {
        ServiceListing listing = getById(id);
        if (!listing.getProvider().getId().equals(provider.getId())) {
            throw new BadRequestException("You can only edit your own service listings");
        }
        listing.setTitle(request.getTitle());
        listing.setDescription(request.getDescription());
        listing.setCategory(request.getCategory());
        listing.setPrice(request.getPrice());
        listing.setPriceUnit(request.getPriceUnit());
        listing.setLocation(request.getLocation());
        return serviceListingRepository.save(listing);
    }

    public void setActive(Long id, boolean active, User requester) {
        ServiceListing listing = getById(id);
        boolean isOwner = listing.getProvider().getId().equals(requester.getId());
        boolean isAdmin = requester.getRole().name().equals("ADMIN");
        if (!isOwner && !isAdmin) {
            throw new BadRequestException("You do not have permission to modify this listing");
        }
        listing.setActive(active);
        serviceListingRepository.save(listing);
    }

    public void delete(Long id, User requester) {
        ServiceListing listing = getById(id);
        boolean isOwner = listing.getProvider().getId().equals(requester.getId());
        boolean isAdmin = requester.getRole().name().equals("ADMIN");
        if (!isOwner && !isAdmin) {
            throw new BadRequestException("You do not have permission to delete this listing");
        }
        serviceListingRepository.delete(listing);
    }

    public ServiceListing getById(Long id) {
        return serviceListingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Service listing not found with id: " + id));
    }

    public List<ServiceListing> getByProvider(User provider) {
        return serviceListingRepository.findByProvider(provider);
    }

    public List<ServiceListing> getAllActive() {
        return serviceListingRepository.findByActiveTrue();
    }

    public List<ServiceListing> getAll() {
        return serviceListingRepository.findAll();
    }

    public List<ServiceListing> search(String category, String location, String keyword) {
        String cat = (category == null || category.isBlank()) ? null : category;
        String loc = (location == null || location.isBlank()) ? null : location;
        String kw = (keyword == null || keyword.isBlank()) ? null : keyword;
        return serviceListingRepository.searchServices(cat, loc, kw);
    }

    public ServiceListingResponse toDto(ServiceListing s) {
        User p = s.getProvider();
        return new ServiceListingResponse(
                s.getId(),
                s.getTitle(),
                s.getDescription(),
                s.getCategory(),
                s.getPrice(),
                s.getPriceUnit(),
                s.getLocation(),
                s.isActive(),
                s.getAverageRating(),
                s.getTotalReviews(),
                p.getId(),
                p.getName(),
                p.getBusinessName(),
                p.getPhone()
        );
    }

    public List<ServiceListingResponse> toDtoList(List<ServiceListing> list) {
        return list.stream().map(this::toDto).collect(Collectors.toList());
    }
}
