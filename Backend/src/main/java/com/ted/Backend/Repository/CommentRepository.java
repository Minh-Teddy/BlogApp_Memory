package com.ted.Backend.Repository;

import com.ted.Backend.Entity.Comment;
import com.ted.Backend.Entity.Memory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CommentRepository extends JpaRepository<Comment, Long> {

    Page<Comment> findAll(Pageable pageable);

    // Lấy tất cả comment gốc (không có parent) của 1 memory
    List<Comment> findByMemory_IdAndParentIsNull(Long memoryId);

}
