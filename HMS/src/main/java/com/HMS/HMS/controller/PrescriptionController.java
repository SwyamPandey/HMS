package com.HMS.HMS.controller;

import com.HMS.HMS.dto.CreatePrescriptionRequest;
import com.HMS.HMS.entity.Prescription;
import com.HMS.HMS.service.PrescriptionService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/prescriptions")
@RequiredArgsConstructor
public class PrescriptionController {

    private final PrescriptionService prescriptionService;

    @PostMapping
    @PreAuthorize("hasRole('DOCTOR')")
    public Prescription createPrescription(
            @RequestBody CreatePrescriptionRequest request,
            Authentication authentication
    ) {

        String doctorEmail = authentication.getName();

        return prescriptionService.createPrescription(request, doctorEmail);
    }
    @GetMapping("/my")
    @PreAuthorize("hasRole('PATIENT')")
    public List<Prescription> myPrescriptions(Authentication authentication) {

        String email = authentication.getName();

        return prescriptionService.getMyPrescriptions(email);
    }
}