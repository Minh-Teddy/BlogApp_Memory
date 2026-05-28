package com.ted.Backend.Configuration.Exception;

import lombok.Getter;

@Getter
public class AppException extends RuntimeException{
    // kế thừa RuntimeException
    private final ErrorCode errorCode;

    public AppException(ErrorCode errorCode) {
        super(errorCode.getMessage());
        this.errorCode = errorCode;
    }


}
