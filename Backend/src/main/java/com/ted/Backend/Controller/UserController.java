package com.ted.Backend.Controller;

import com.ted.Backend.Configuration.Utils.SecurityUtil;
import com.ted.Backend.Dto.ApiResponse;
import com.ted.Backend.Dto.UserResponse;
import com.ted.Backend.Entity.User;
import com.ted.Backend.Services.Impl.UserServiceImpl;
import lombok.RequiredArgsConstructor;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/users")
@RequiredArgsConstructor

public class UserController {
    private final UserServiceImpl userServiceImpl;
    private final SecurityUtil securityUtil;

    @GetMapping("/me")
    public ApiResponse<UserResponse> getCurrentUser() {
        return ApiResponse.success(UserResponse.fromEntity(securityUtil.getCurrentUser()));
    }

    @GetMapping
    public ApiResponse<Page<UserResponse>> getAllUsers(
            @RequestParam(required = false) User.Role role,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<UserResponse> users = userServiceImpl.getAllUsers(role, pageable);
        return ApiResponse.success(users);
    }

    @GetMapping("/{id}")
    public ApiResponse<UserResponse> getUserById(@PathVariable Long id) {
        UserResponse user = userServiceImpl.getUserById(id);
        return ApiResponse.success(user);
    }
}
