package com.ted.Backend.Dto;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MemoryImageResponse {
    private Long id;
    private String url;
    private String publicId;
    private LocalDateTime createdAt;
}
