package com.azamino.carefood.controller;

import com.azamino.carefood.entity.ConsultationRequest;
import com.azamino.carefood.repository.ConsultationRepository;
import com.azamino.carefood.service.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/consultations")
@CrossOrigin(origins = "*")
public class ConsultationController {

    @Autowired
    private ConsultationRepository consultationRepository;

    @Autowired
    private EmailService emailService;

    @PostMapping
    public ResponseEntity<ConsultationRequest> submitConsultation(@RequestBody ConsultationRequest request) {
        ConsultationRequest saved = consultationRepository.save(request);
        emailService.sendConsultationEmail(saved);
        return ResponseEntity.ok(saved);
    }

    @GetMapping
    public ResponseEntity<List<ConsultationRequest>> getAllConsultations() {
        return ResponseEntity.ok(consultationRepository.findAll());
    }
}
