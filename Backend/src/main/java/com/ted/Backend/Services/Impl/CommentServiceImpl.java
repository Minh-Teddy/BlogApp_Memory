package com.ted.Backend.Services.Impl;

import com.ted.Backend.Configuration.Exception.AppException;
import com.ted.Backend.Configuration.Exception.ErrorCode;
import com.ted.Backend.Configuration.Utils.SecurityUtil;
import com.ted.Backend.Dto.CommentResponse;
import com.ted.Backend.Entity.Comment;
import com.ted.Backend.Entity.Memory;
import com.ted.Backend.Entity.User;
import com.ted.Backend.Form.CommentRequest;
import com.ted.Backend.Repository.CommentRepository;
import com.ted.Backend.Repository.MemoryRepository;
import com.ted.Backend.Services.CommentService;
import com.ted.Backend.mapper.CommentMapper;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@AllArgsConstructor
@Transactional
public class CommentServiceImpl implements CommentService {
    private final CommentRepository commentRepository;
    private final SecurityUtil securityUtil;
    private final CommentMapper commentMapper;
    private final MemoryRepository memoryRepository;

    @Override
    @Transactional
    public CommentResponse createComment(CommentRequest request, Long memoryId){

        User host = securityUtil.getCurrentUser();

        Memory memory = memoryRepository.findById(memoryId)
                .orElseThrow(()-> new AppException(ErrorCode.MEMORY_NOT_FOUND)); // ✅ Fix: MEMORY_NOT_FOUND

        // ✅ Fix: Không dùng ModelMapper để tránh tự động map parentId → parent.id gây lỗi
        Comment comment = new Comment();
        comment.setComment(request.getComment());
        comment.setUser(host);
        comment.setMemory(memory);
        comment.setCreateAt(LocalDateTime.now());

        Comment save = commentRepository.save(comment);
        return commentMapper.toResponse(save);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<CommentResponse> findAllComment(Pageable pageable) {
        Page<Comment> roots = commentRepository.findAll(pageable);
        return roots.map(commentMapper::toResponse);
    }
    @Override
    public CommentResponse getCommentById(Long id){
        Comment comment = commentRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.COMMENT_IS_NOT_FOUND));
        return commentMapper.toResponse(comment);
    }

    @Override
    @Transactional
    public Comment updateMyComment(Long id, CommentRequest request ){
        User host = securityUtil.getCurrentUser();

        Comment comment = commentRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.COMMENT_NOT_FOUND));

        if (!comment.getUser().getId().equals(host.getId())) {
            throw new AppException(ErrorCode.UNAUTHORIZED);
        }
        comment.setComment(request.getComment());
        return commentRepository.save(comment);
    }

    @Override
    public void deleteById(Long id) {

        if (id == null) {
            throw new IllegalArgumentException("Commant id invalid");
        }

        User host = securityUtil.getCurrentUser();

        Comment comment = commentRepository.findById(id)
                .orElseThrow(()-> new AppException(ErrorCode.COMMENT_NOT_FOUND));
        if (!comment.getUser().getId().equals(host.getId())) {
            throw new AppException(ErrorCode.UNAUTHORIZED);
        }
        commentRepository.delete(comment);
    }

    //    private Comment requireOwneComment(Long id){
//        User host = securityUtil.getCurrentUser();
//        Memory memory = memoryRepository.findById(id)
//                .orElseThrow(() -> new AppException(ErrorCode.MEMORY_NOT_FOUND));
//        Comment comment = commentRepository.findById(id)
//                .orElseThrow(() -> new AppException(ErrorCode.COMMENT_NOT_FOUND));
//        if(!comment.getId().equals(host.getId())){
//            throw new AppException(ErrorCode.COMMENT_NOT_FOUND);
//        }
//        return comment;
//    }

    @Override
    @Transactional
    public CommentResponse replyComment(Long memoryId, Long parentId, CommentRequest request){
        User host = securityUtil.getCurrentUser();

        Memory memory = memoryRepository.findById(memoryId)
                .orElseThrow(()-> new AppException(ErrorCode.MEMORY_NOT_FOUND));

        Comment parentComment = commentRepository.findById(parentId)
                .orElseThrow(() -> new AppException(ErrorCode.COMMENT_NOT_FOUND));

        // Kiểm tra parent comment phải thuộc đúng memory này
        if(!parentComment.getMemory().getId().equals(memoryId)){
            throw new AppException(ErrorCode.COMMENT_NOT_FOUND);
        }

        Comment reply = new Comment();
        reply.setComment(request.getComment());
        reply.setUser(host);
        reply.setMemory(memory);
        reply.setParent(parentComment);
        reply.setCreateAt(LocalDateTime.now());

        Comment savedReply = commentRepository.save(reply);
        return commentMapper.toResponse(savedReply);
    }

}
