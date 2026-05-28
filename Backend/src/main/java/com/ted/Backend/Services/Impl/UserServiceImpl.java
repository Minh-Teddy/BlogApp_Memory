package com.ted.Backend.Services.Impl;


import com.ted.Backend.Configuration.Exception.AppException;
import com.ted.Backend.Configuration.Exception.ErrorCode;
import com.ted.Backend.Dto.UserResponse;
import com.ted.Backend.Entity.User;
import com.ted.Backend.Repository.UserRepository;
import com.ted.Backend.Services.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import org.springframework.stereotype.Service;


@Service
@RequiredArgsConstructor// Tự động generate constructor
public class UserServiceImpl implements UserService {
    private final UserRepository userRepository;

    @Override
    public Page<UserResponse> getAllUsers(User.Role role, Pageable pageable){
        Page<User> usersPage;
        if(role != null){
            usersPage = userRepository.findByRole(role, pageable);
        }else {
            usersPage = userRepository.findAll(pageable);
        }
        return usersPage.map(UserResponse::fromEntity);
    }

    @Override
    public UserResponse getUserById(Long id){
        User user = userRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));
        return UserResponse.fromEntity(user);
    }


}
