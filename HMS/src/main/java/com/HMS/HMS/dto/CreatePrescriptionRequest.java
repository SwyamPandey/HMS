package com.HMS.HMS.dto;

import lombok.Data;

@Data
public class CreatePrescriptionRequest {

    private Long appointmentId;

    private String medicine;

    private String dosage;

    private String notes;
}