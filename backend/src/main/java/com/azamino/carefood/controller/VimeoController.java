package com.azamino.carefood.controller;


import com.azamino.carefood.service.VimeoService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
@RequestMapping("/api/v1/vimeo")
@RestController
public class VimeoController {

    private static VimeoService vimeoService;

    public VimeoController(VimeoService vimeoService) {
        this.vimeoService = vimeoService;
    }






}
