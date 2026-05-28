package com.ted.Backend.Controller;

import com.ted.Backend.Dto.AuthResponse;
import com.ted.Backend.Form.SignInRequest;
import com.ted.Backend.Form.SignUpRequest;
import com.ted.Backend.Services.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/auth")

public class AuthController {
    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@RequestBody SignUpRequest request){
        return ResponseEntity.ok(authService.register(request));
    }
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody SignInRequest request){
        return ResponseEntity.ok(authService.login(request));
    }



}
