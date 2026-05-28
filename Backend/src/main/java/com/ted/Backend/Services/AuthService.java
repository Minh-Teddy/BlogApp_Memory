package com.ted.Backend.Services;

import com.ted.Backend.Dto.AuthResponse;
import com.ted.Backend.Entity.User;
import com.ted.Backend.Form.SignInRequest;
import com.ted.Backend.Form.SignUpRequest;
import com.ted.Backend.Repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;


@Service
@RequiredArgsConstructor
public class AuthService {

    private final JwtService jwtService;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    //Tạo tài khoản người dùng mới
    public AuthResponse register(SignUpRequest request){
        if(userRepository.existsByEmail(request.getEmail())){
            throw new RuntimeException("Email đã tồn tại");
        }

        //Tạo 1 user mới
        User user = User.builder()
                .email(request.getEmail())
                .fullName(request.getFullName())
                .password(passwordEncoder.encode(request.getPassword()))
                .phoneNumber(request.getPhoneNumber())
                .fullName(request.getFullName())
                .role(User.Role.GUEST)
                .build();

        userRepository.save(user);
        //Tạo token để tự động đăng nhập
        //Chuyển thông tin vừa tạo cho Jwt để sinh ra một chuỗi token
        //Sau đó trả về các đối tượng AuthResponse chứa token vừa tạo
        String token = jwtService.generateToken(user);
        return AuthResponse.builder()
                .token(token)
                .build();
    }

    //Login

    public AuthResponse login(SignInRequest request){
        //Tìm user theo email
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Email không hợp lệ"));
        if(!passwordEncoder.matches(request.getPassword(), user.getPassword())){
            throw new RuntimeException("Sai mật khẩu");
        }
        String token = jwtService.generateToken(user);
        return AuthResponse.builder()
                .token(token)
                .build();

    }

    //Logout

    public AuthResponse logout (String authHeader){
        if(authHeader == null || !authHeader.startsWith("Bearer")){
            throw new RuntimeException("Token không hợp lệ");
        }
        return AuthResponse.builder()
                .build();
    }

}
