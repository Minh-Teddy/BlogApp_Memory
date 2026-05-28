package com.ted.Backend.Services;

import com.ted.Backend.Entity.MemoryImage;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
@Service
public interface MemoryImageService {
    List<MemoryImage> uploadImageForMemory(Long memoryId, List<MultipartFile> files);
}
