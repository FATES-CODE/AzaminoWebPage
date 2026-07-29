package com.azamino.carefood.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "delivery_statuses")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DeliveryStatus {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true)
    private String trackingNumber;

    private String status;         // COOKING, PACKING, SHIPPED, DELIVERING, ARRIVED
    private Double temperature;    // Cold-chain tracking (e.g. 2.4)
    private String lastUpdatedLocation;
    private String estimatedDeliveryTime;
}
