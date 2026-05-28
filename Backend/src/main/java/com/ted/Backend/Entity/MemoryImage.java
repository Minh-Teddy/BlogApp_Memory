package com.ted.Backend.Entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "memory_image")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MemoryImage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;

    // Quan hệ nhiều ảnh thuộc về 1 Memory
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "memory_id", nullable = false)
    private Memory memory;

    // URL HTTPS trỏ đến ảnh trên Cloudinary
    @Column(name = "url", nullable = false)
    private String url;

    // Public ID trên Cloudinary - dùng để xóa ảnh sau này
    @Column(name = "public_id", nullable = false)
    private String publicId;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;


    @Column(name = "date_taken")
    private LocalDateTime dateTaken;   // thời gian chụp từ EXIF

    @Column(name = "latitude")
    private Double latitude;           // vĩ độ GPS

    @Column(name = "longitude")
    private Double longitude;
}
