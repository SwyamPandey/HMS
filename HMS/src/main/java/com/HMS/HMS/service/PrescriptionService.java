package com.HMS.HMS.service;

import com.HMS.HMS.dto.CreatePrescriptionRequest;
import com.HMS.HMS.entity.*;
import com.HMS.HMS.repository.AppointmentRepository;
import com.HMS.HMS.repository.PrescriptionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PrescriptionService {

    private final PrescriptionRepository prescriptionRepository;
    private final AppointmentRepository appointmentRepository;

    public Prescription createPrescription(CreatePrescriptionRequest request, String doctorEmail) {

        Appointment appointment = appointmentRepository.findById(request.getAppointmentId())
                .orElseThrow(() -> new RuntimeException("Appointment not found"));

        if (!appointment.getDoctor().getEmail().equals(doctorEmail)) {
            throw new RuntimeException("You are not assigned to this appointment");
        }

        if (appointment.getStatus() != AppointmentStatus.COMPLETED) {
            throw new RuntimeException("Prescription allowed only after appointment completion");
        }
        if (prescriptionRepository.existsByAppointmentId(appointment.getId())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Prescription already exists for this appointment"
            );
        }
        Prescription prescription = Prescription.builder()
                .medicine(request.getMedicine())
                .dosage(request.getDosage())
                .notes(request.getNotes())
                .appointment(appointment)
                .build();

        return prescriptionRepository.save(prescription);
    }
    public List<Prescription> getMyPrescriptions(String patientEmail) {
        return prescriptionRepository.findByAppointmentPatientEmail(patientEmail);
    }
}