package com.ted.Backend.Services;

import com.ted.Backend.Dto.UserResponse;
import com.ted.Backend.Entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
public interface UserService {
    Page<UserResponse> getAllUsers(User.Role role, Pageable pageable);

    UserResponse getUserById(Long id);
}
