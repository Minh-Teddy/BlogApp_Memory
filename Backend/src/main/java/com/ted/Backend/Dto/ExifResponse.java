package com.ted.Backend.Dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
@Data
@Builder
public class ExifResponse {
        private LocalDateTime dateTaken;  // thời gian chụp
        private Double latitude;          // vĩ độ
        private Double longitude;         // kinh độ

        public static ExifResponse empty() {
            return ExifResponse.builder().build();
        }
}
