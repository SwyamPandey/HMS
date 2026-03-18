package com.HMS.HMS.controller;

import com.HMS.HMS.dto.CreateDoctorRequest;
import com.HMS.HMS.entity.Role;
import com.HMS.HMS.entity.User;
import com.HMS.HMS.repository.UserRepository;
import com.HMS.HMS.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    @PostMapping
    public User createUser(@Valid @RequestBody User user){
        return userService.createUser(user);
    }
    @PostMapping("/doctor")
    @PreAuthorize("hasRole('ADMIN')")
    public String createDoctor(@RequestBody CreateDoctorRequest request) {

        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("Doctor already exists");
        }

        User doctor = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.DOCTOR)
                .build();

        userRepository.save(doctor);

        return "Doctor created successfully";
    }
}