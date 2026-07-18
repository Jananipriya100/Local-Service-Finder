package com.servicefinder.repository;

import com.servicefinder.model.ServiceListing;
import com.servicefinder.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ServiceListingRepository extends JpaRepository<ServiceListing, Long> {

    List<ServiceListing> findByProvider(User provider);

    List<ServiceListing> findByActiveTrue();

    @Query("SELECT s FROM ServiceListing s WHERE s.active = true AND " +
           "(:category IS NULL OR LOWER(s.category) = LOWER(:category)) AND " +
           "(:location IS NULL OR LOWER(s.location) LIKE LOWER(CONCAT('%', :location, '%'))) AND " +
           "(:keyword IS NULL OR LOWER(s.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(s.description) LIKE LOWER(CONCAT('%', :keyword, '%')))")
    List<ServiceListing> searchServices(@Param("category") String category,
                                         @Param("location") String location,
                                         @Param("keyword") String keyword);
}
