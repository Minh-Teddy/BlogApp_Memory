package com.ted.Backend.Form;

import com.ted.Backend.Entity.Memory;
import com.ted.Backend.Entity.User;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
public class CommentRequest {
    private String comment;
}

