package com.ted.Backend.Services;

import com.ted.Backend.Dto.MemoryResponse;
import com.ted.Backend.Entity.Memory;
import com.ted.Backend.Form.MemoryRequest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.transaction.annotation.Transactional;

public interface MemoryService {
    @Transactional
    MemoryResponse createMemory(MemoryRequest request);

    @Transactional(readOnly = true)
    Page<MemoryResponse> getAllMemory(Pageable pageable);

    @Transactional(readOnly = true)
    MemoryResponse getMemoryById(Long id);
    @Transactional
    Memory updateMyMemory(Long id, MemoryRequest request);


    @Transactional
    void deleteMyMemory(Long id);
}
