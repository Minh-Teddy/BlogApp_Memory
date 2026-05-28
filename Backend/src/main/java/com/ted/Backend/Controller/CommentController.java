package com.ted.Backend.Controller;


import com.ted.Backend.Dto.ApiResponse;
import com.ted.Backend.Dto.CommentResponse;
import com.ted.Backend.Form.CommentRequest;
import com.ted.Backend.Services.CommentService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/comment")
@RequiredArgsConstructor

public class CommentController {
    private final CommentService commentService;

    // Lấy danh sách comment của một memory
    @GetMapping
    public ApiResponse<Page<CommentResponse>> getAllComments(@RequestParam(defaultValue = "0") int page,
                                                          @RequestParam(defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return ApiResponse.success(commentService.findAllComment(pageable));
    }
    @GetMapping("/{memoryId}/comments/{commentId}")
    public ApiResponse<CommentResponse> getCommnetById(@PathVariable Long id){
        return ApiResponse.success((commentService.getCommentById(id)));
    }


    // Tạo comment mới
    @PostMapping("/{memoryId}/create")
    public ApiResponse<CommentResponse> create(
            @RequestBody CommentRequest request,
            @PathVariable Long memoryId
    ) {
        CommentResponse comment = commentService.createComment(request, memoryId);
        return ApiResponse.success(comment);
    }

    @DeleteMapping("/{id}")
    public ApiResponse<String> delete(@PathVariable(name = "id") Long id) {
        commentService.deleteById(id);
        return ApiResponse.success("Xóa comment thành công");
    }

    // ✅ Fix: đổi @GetMapping → @PostMapping (GET không có body)
    // ✅ Fix: sửa typo URL commnents → comments
    @PostMapping("/{memoryId}/comments/{commentId}/reply")
    public ApiResponse<CommentResponse> reply(
            @RequestBody CommentRequest request,
            @PathVariable Long memoryId,
            @PathVariable Long commentId
    ) {
        CommentResponse commentResponse = commentService.replyComment(memoryId, commentId, request);
        return ApiResponse.success(commentResponse);
    }
}
