package com.ted.Backend.Repository;

import com.ted.Backend.Entity.MemoryImage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MemoryImageRepository extends JpaRepository<MemoryImage, Long> {

    // Lấy tất cả ảnh thuộc về 1 Memory
    List<MemoryImage> findByMemoryId(Long memoryId);

}
