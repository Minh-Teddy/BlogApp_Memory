package com.ted.Backend.Dto;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Builder

public class AuthResponse {
    private String token;
}
