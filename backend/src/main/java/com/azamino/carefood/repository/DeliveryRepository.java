package com.azamino.carefood.repository;

import com.azamino.carefood.entity.DeliveryStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface DeliveryRepository extends JpaRepository<DeliveryStatus, Long> {
    Optional<DeliveryStatus> findByTrackingNumber(String trackingNumber);
}
