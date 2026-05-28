package com.ted.Backend.Entity;

import jakarta.persistence.*;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor //Tự động sinh ra constructor không tham số
@AllArgsConstructor//Tự tạo constructor chứa tất cả các field của class
@Builder

public class User {
    @Id
    @Column(name = "id")
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = false, name = "password_hash")
    private String password;

    @Column(nullable = false, unique = true, name = "email")
    private String email;

    @Column(unique = false, name = "full_name")
    private String fullName;

    @Column(name = "phone_number")
    private String phoneNumber;


    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role;

    public enum Role{
        ADMIN, GUEST, HOST
    }



}
