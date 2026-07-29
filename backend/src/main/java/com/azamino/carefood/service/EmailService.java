package com.azamino.carefood.service;

import com.azamino.carefood.entity.ConsultationRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {
    @Autowired(required = false)
    private JavaMailSender mailSender;


    public void sendConsultationEmail(ConsultationRequest request) {
        if (mailSender == null) {
            System.out.println("[Warning] JavaMailSender is not configured. Skipping email sending.");
            return;
        }

        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo("azamino.ltd@gmail.com");
            message.setSubject("azamino 개호식 상품 상담 내역 " + request.getClientName() + "님");
            
            StringBuilder body = new StringBuilder();
            body.append("azamino문의 메일\n\n");
            body.append("신청인 성함: ").append(request.getClientName()).append("\n");
            body.append("이메일: ").append(request.getPhoneNumber()).append("\n");
            body.append("저작 삼킴 능력 단계: ").append(request.getSwallowLevel()).append("\n");
            body.append("건강 상태 / 질환 정보: ").append(request.getHasDisease()).append("\n");
            body.append("희망 식단 라인업: ").append(request.getPreferredDiet()).append("\n\n");
            body.append("기타 요청사항:\n").append(request.getAdditionalMessage() != null && !request.getAdditionalMessage().trim().isEmpty() ? request.getAdditionalMessage() : "없음").append("\n\n");

            message.setText(body.toString());
            mailSender.send(message);
            System.out.println(message);
        } catch (Exception e) {
            e.printStackTrace();
            System.out.println(e);
        }
    }




}
