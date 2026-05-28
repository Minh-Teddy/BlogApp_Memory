package com.ted.Backend.Configuration.Exception;

import com.ted.Backend.Dto.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice//xử lý ngoại lệ (Exception) toàn cục cho REST API.
public class GlobalExceptionHandler {
    // ================= APP EXCEPTION =================

    @ExceptionHandler(AppException.class)
    public ResponseEntity<ApiResponse<Void>> handleAppException(
            AppException ex
    ) {
        ErrorCode errorCode = ex.getErrorCode();
        ApiResponse<Void> response = ApiResponse.error(errorCode.getCode(), errorCode.getMessage());
        // format theo kiểu của mình
        return ResponseEntity.badRequest().body(response);

    }

    // ================= VALIDATION EXCEPTION =================

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiResponse<Void>> handleValidationException(MethodArgumentNotValidException e) {
        // Lấy câu thông báo lỗi đầu tiên từ DTO (VD: "Email không được để trống")
        String errorMessage = e.getBindingResult().getAllErrors().get(0).getDefaultMessage();
        ApiResponse<Void> response = ApiResponse.error(400, errorMessage);
        return ResponseEntity.badRequest().body(response);
    }

    // ================= SYSTEM EXCEPTION =================

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiResponse<Void>> handleUnwantedException(Exception e) {
        ApiResponse<Void> response = ApiResponse.error(500, "Lỗi hệ thống không xác định: " + e.getMessage());
        return ResponseEntity.internalServerError().body(response);
    }
}
