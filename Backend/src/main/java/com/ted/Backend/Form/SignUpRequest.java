package com.ted.Backend.Form;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter

public class SignUpRequest {
    @NotBlank(message = "Email không được để trống! ")
    private String email;

    @NotBlank(message = "Mật khẩu không được để trống!")
    private String password;

    private String fullName;

    private String phoneNumber;


}
