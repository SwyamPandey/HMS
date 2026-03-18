package com.HMS.HMS.repository;

import com.HMS.HMS.entity.Prescription;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PrescriptionRepository extends JpaRepository<Prescription, Long> {
    List<Prescription> findByAppointmentPatientEmail(String email);

    boolean existsByAppointmentId(Long appointmentId);
}