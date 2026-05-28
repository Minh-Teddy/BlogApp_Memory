package com.ted.Backend.Services;

import com.ted.Backend.Dto.CommentResponse;
import com.ted.Backend.Entity.Comment;
import com.ted.Backend.Form.CommentRequest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

public interface CommentService {
    @Transactional
    CommentResponse createComment(CommentRequest request, Long memoryId);

    @Transactional
    Page<CommentResponse> findAllComment(Pageable pageable);

    CommentResponse getCommentById(Long id);

    @Transactional
    Comment updateMyComment(Long id, CommentRequest request);

    @Transactional
    void deleteById(Long id);

    @Transactional
    CommentResponse replyComment(Long memoryId, Long parentId, CommentRequest request);
}
