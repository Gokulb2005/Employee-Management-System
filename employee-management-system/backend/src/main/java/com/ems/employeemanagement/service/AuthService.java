package com.ems.employeemanagement.service;

import com.ems.employeemanagement.dto.AuthResponse;
import com.ems.employeemanagement.dto.LoginRequest;
import com.ems.employeemanagement.dto.RegisterRequest;

public interface AuthService {

    AuthResponse login(LoginRequest loginRequest);

    AuthResponse register(RegisterRequest registerRequest);
}
