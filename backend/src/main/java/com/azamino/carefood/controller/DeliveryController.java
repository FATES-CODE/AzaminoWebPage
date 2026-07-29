package com.azamino.carefood.controller;

import com.azamino.carefood.entity.DeliveryStatus;
import com.azamino.carefood.repository.DeliveryRepository;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Optional;

@RestController
@RequestMapping("/api/delivery")
@CrossOrigin(origins = "*")
public class DeliveryController {

    @Autowired
    private DeliveryRepository deliveryRepository;

    @PostConstruct
    public void seedMockData() {
        if (deliveryRepository.count() == 0) {
            deliveryRepository.save(DeliveryStatus.builder()
                    .trackingNumber("AZ-1004")
                    .status("DELIVERING")
                    .temperature(2.4)
                    .lastUpdatedLocation("서울시 마포구 신수동 부근")
                    .estimatedDeliveryTime("오늘 오후 3시 30분")
                    .build());

            deliveryRepository.save(DeliveryStatus.builder()
                    .trackingNumber("AZ-2026")
                    .status("ARRIVED")
                    .temperature(2.1)
                    .lastUpdatedLocation("경기도 성남시 분당구 야탑동 (문 앞 배송 완료)")
                    .estimatedDeliveryTime("배송 완료 (오전 11시 15분)")
                    .build());

            deliveryRepository.save(DeliveryStatus.builder()
                    .trackingNumber("AZ-7777")
                    .status("COOKING")
                    .temperature(3.0)
                    .lastUpdatedLocation("아자미노 센트럴 키친 (조리 중)")
                    .estimatedDeliveryTime("내일 오전 7시 (새벽배송 예정)")
                    .build());
        }
    }

    @GetMapping("/{trackingNumber}")
    public ResponseEntity<?> getDeliveryStatus(@PathVariable String trackingNumber) {
        Optional<DeliveryStatus> statusOpt = deliveryRepository.findByTrackingNumber(trackingNumber);
        if (statusOpt.isPresent()) {
            return ResponseEntity.ok(statusOpt.get());
        } else {
            return ResponseEntity.status(404).body("운송장 번호를 찾을 수 없습니다. (테스트용: AZ-1004, AZ-2026, AZ-7777)");
        }
    }
}
