package com.ted.Backend.mapper;

import com.ted.Backend.Dto.MemoryImageResponse;
import com.ted.Backend.Dto.MemoryResponse;
import com.ted.Backend.Dto.UserResponse;
import com.ted.Backend.Entity.Memory;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class MemoryMapper {
    private final ModelMapper mapper;

    public MemoryResponse toResponse(Memory memory) {
        MemoryResponse memoryResponse = mapper.map(memory, MemoryResponse.class);
        memoryResponse.setPrivacy(memory.getPrivacy() != null ? memory.getPrivacy() : Memory.Privacy.PUBLIC);
        memoryResponse.setHost(UserResponse.fromEntity(memory.getHost()));
        if (memory.getImages() != null) {
            memoryResponse.setImages(memory.getImages().stream().map(img -> MemoryImageResponse.builder().id(img.getId()).url(img.getUrl()).publicId(img.getPublicId()).createdAt(img.getCreatedAt()).build()).toList());
        } else {
            memoryResponse.setImages(new java.util.ArrayList<>());
        }
        return memoryResponse;
    }
}
