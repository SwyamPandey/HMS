package com.HMS.HMS.service;

import com.HMS.HMS.dto.CreateAppointmentRequest;
import com.HMS.HMS.entity.Appointment;
import com.HMS.HMS.entity.AppointmentStatus;
import com.HMS.HMS.entity.Role;
import com.HMS.HMS.entity.User;
import com.HMS.HMS.repository.AppointmentRepository;
import com.HMS.HMS.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final UserRepository userRepository;
    public Appointment createAppointment(CreateAppointmentRequest request, String patientEmail) {

        User patient = userRepository.findByEmail(patientEmail)
                .orElseThrow(() -> new RuntimeException("Patient not found"));

        User doctor = userRepository.findById(request.getDoctorId())
                .orElseThrow(() -> new RuntimeException("Doctor not found"));

        if (doctor.getRole() != Role.DOCTOR) {
            throw new RuntimeException("Selected user is not a doctor");
        }

        boolean exists = appointmentRepository.existsByDoctorIdAndAppointmentTime(
                doctor.getId(),
                request.getAppointmentTime()
        );

        if (exists) {
            throw new RuntimeException("Doctor already has an appointment at this time");
        }

        Appointment appointment = Appointment.builder()
                .appointmentTime(request.getAppointmentTime())
                .status(AppointmentStatus.BOOKED)
                .patient(patient)
                .doctor(doctor)
                .build();

        return appointmentRepository.save(appointment);
    }
    public List<Appointment> getPatientAppointments(String email) {
        return appointmentRepository.findByPatientEmail(email);
    }
    public List<Appointment> getDoctorAppointments(String email) {
        return appointmentRepository.findByDoctorEmail(email);
    }
    public Appointment completeAppointment(Long appointmentId, String doctorEmail) {

        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));

        if (!appointment.getDoctor().getEmail().equals(doctorEmail)) {
            throw new RuntimeException("You are not assigned to this appointment");
        }

        appointment.setStatus(AppointmentStatus.COMPLETED);

        return appointmentRepository.save(appointment);
    }
}