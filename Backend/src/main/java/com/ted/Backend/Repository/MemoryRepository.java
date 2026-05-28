package com.ted.Backend.Repository;

import com.ted.Backend.Entity.Memory;
import com.ted.Backend.Entity.MemoryImage;
import com.ted.Backend.Entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MemoryRepository extends JpaRepository<Memory, Long> {


    Page<Memory> findAll(Pageable pageable);

    // Lấy tất cả memory theo object User



}
