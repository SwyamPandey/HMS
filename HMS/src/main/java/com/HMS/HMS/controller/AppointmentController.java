package com.HMS.HMS.controller;

import com.HMS.HMS.dto.CreateAppointmentRequest;
import com.HMS.HMS.dto.DoctorResponse;
import com.HMS.HMS.entity.Appointment;
import com.HMS.HMS.entity.Role;
import com.HMS.HMS.entity.User;
import com.HMS.HMS.repository.UserRepository;
import com.HMS.HMS.service.AppointmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/appointments")
@RequiredArgsConstructor
public class AppointmentController {

    private final AppointmentService appointmentService;
    private  final UserRepository userRepository;
    @GetMapping("/doctors")
    public List<DoctorResponse> getDoctors() {

        List<User> doctors = userRepository.findByRole(Role.DOCTOR);

        return doctors.stream()
                .map(d -> new DoctorResponse(d.getId(), d.getName()))
                .toList();
    }
    @PostMapping
    @PreAuthorize("hasRole('PATIENT')")
    public Appointment createAppointment(
            @RequestBody CreateAppointmentRequest request,
            Authentication authentication
    ) {

        String patientEmail = authentication.getName();

        return appointmentService.createAppointment(request, patientEmail);
    }
    @GetMapping("/my")
    @PreAuthorize("hasRole('PATIENT')")
    public List<Appointment> myAppointments(Authentication authentication) {

        String email = authentication.getName();

        return appointmentService.getPatientAppointments(email);
    }
    @GetMapping("/doctor")
    @PreAuthorize("hasRole('DOCTOR')")
    public List<Appointment> doctorAppointments(Authentication authentication) {

        String email = authentication.getName();

        return appointmentService.getDoctorAppointments(email);
    }
    @PatchMapping("/{id}/complete")
    @PreAuthorize("hasRole('DOCTOR')")
    public Appointment completeAppointment(
            @PathVariable Long id,
            Authentication authentication
    ) {

        String doctorEmail = authentication.getName();

        return appointmentService.completeAppointment(id, doctorEmail);
    }
}