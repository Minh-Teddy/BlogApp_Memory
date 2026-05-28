package com.ted.Backend.Configuration.Exception;

import lombok.Getter;
import org.springframework.http.HttpStatus;

@Getter
public enum ErrorCode {
    USER_NOT_FOUND(404, "Không tìm thấy người dùng"),
    MEMORY_NOT_FOUND(404, "Không tìm thấy memory"),
    IMAGE_NOT_FOUND(404, "Không tìm thấy ảnh"),
    COMMENT_NOT_FOUND(404, "Không tìm thấy comment"),
    NOT_MEMORY_OWNER(403, "Bạn không phải chủ của bài viết này"),
    MEMORY_IS_NOT_FOUND(404, "Không tìm thấy memory với id đó"),
    COMMENT_IS_NOT_FOUND(404, "Không tìm thấy comment với id đó"),
    MEMORY_IS_NOT_ACCESSIBLE(403, "Memory không có sẵn hoặc đã bị xóa"),
    UNAUTHORIZED(401, "Bạn không có quyền");



    private final int code;
    private final String message;

    ErrorCode(int code, String message) {
        this.code = code;
        this.message = message;
    }
}
