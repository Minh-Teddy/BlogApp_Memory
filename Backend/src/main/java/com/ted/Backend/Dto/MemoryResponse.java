package com.ted.Backend.Dto;

import com.ted.Backend.Entity.Memory;
import lombok.*;

import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MemoryResponse {
    private Long id;
    private String title;
    private String content;
    private LocalDateTime memoryDate;
    private String address;
    private String city;
    private String country;
    private Memory.Privacy privacy;
    private UserResponse host;
    private List<MemoryImageResponse> images;
}
