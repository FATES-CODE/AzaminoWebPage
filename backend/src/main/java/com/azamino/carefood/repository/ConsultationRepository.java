package com.azamino.carefood.repository;

import com.azamino.carefood.entity.ConsultationRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ConsultationRepository extends JpaRepository<ConsultationRequest, Long> {
}
