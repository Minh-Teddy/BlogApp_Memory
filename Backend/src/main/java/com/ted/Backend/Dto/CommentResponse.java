package com.ted.Backend.Dto;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
public class CommentResponse {
    private Long id;
    private String comment;
    private LocalDateTime createAt;
    private Long memoryId;
    private UserResponse user;
    private Long parentId;
    private List<CommentResponse> replies;
}
