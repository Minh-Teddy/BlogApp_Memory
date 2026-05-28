package com.ted.Backend.mapper;

import com.ted.Backend.Dto.CommentResponse;
import com.ted.Backend.Dto.UserResponse;
import com.ted.Backend.Entity.Comment;
import lombok.AllArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Component;

@Component
@AllArgsConstructor

public class CommentMapper {
    private final ModelMapper mapper;
    public CommentResponse toResponse (Comment comment){
        CommentResponse commentResponse = mapper.map(comment, CommentResponse.class);
        commentResponse.setId(comment.getId());
        commentResponse.setCreateAt(comment.getCreateAt());
        commentResponse.setUser(UserResponse.fromEntity(comment.getUser()));
        commentResponse.setMemoryId(comment.getMemory() != null ? comment.getMemory().getId() : null);
        commentResponse.setParentId(comment.getParent() != null ? comment.getParent().getId() : null);
        return commentResponse;
    }
}
