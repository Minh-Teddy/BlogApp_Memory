package com.ted.Backend.Services.Impl;

import com.ted.Backend.Configuration.Exception.AppException;
import com.ted.Backend.Configuration.Exception.ErrorCode;
import com.ted.Backend.Configuration.Utils.Exif;
import com.ted.Backend.Configuration.Utils.SecurityUtil;
import com.ted.Backend.Dto.ExifResponse;
import com.ted.Backend.Entity.Memory;
import com.ted.Backend.Entity.MemoryImage;
import com.ted.Backend.Entity.User;
import com.ted.Backend.Repository.MemoryImageRepository;
import com.ted.Backend.Repository.MemoryRepository;
import com.ted.Backend.Repository.UserRepository;
import com.ted.Backend.Services.CloudinaryService;
import com.ted.Backend.Services.MemoryImageService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Slf4j//công cụ để in thông tin ra console hoặc file log
@Service
@RequiredArgsConstructor

public class MemoryImageServiceImpl implements MemoryImageService {
    private final MemoryImageRepository memoryImageRepository;
    private final MemoryRepository memoryRepository;
    private final CloudinaryService cloudinaryService;
    private final UserRepository userRepository;
    private final Exif exif;
    private final SecurityUtil securityUtil;

    @Transactional
    public List<MemoryImage> uploadImageForMemory(Long memoryId, List<MultipartFile> files) {

        User currentHost = securityUtil.getCurrentUser();

        //Tìm kiếm memory
        Memory memory = memoryRepository.findById(memoryId)
                .orElseThrow(() -> new AppException(ErrorCode.MEMORY_NOT_FOUND));
        //Kiểm tra quyền sở hữu trong DB
        if (!memory.getHost().getId().equals(currentHost.getId())) {
            throw new AppException(ErrorCode.NOT_MEMORY_OWNER);
        }

        List<MemoryImage> savedImage = new ArrayList<>();
        for (MultipartFile file : files) {
            if (file.isEmpty()) continue;

            try {
                ExifResponse exifResponse = exif.extract(file);
                log.info("EXIF result: dateTaken={}, lat={}, lon={}",
                        exifResponse.getDateTaken(),
                        exifResponse.getLatitude(),
                        exifResponse.getLongitude());
                Map<String, Object> uploadResult = cloudinaryService.uploadFile(file, "memory_image");

                MemoryImage memoryImage = MemoryImage.builder()
                        .memory(memory)
                        .url(uploadResult.get("secure_url").toString())
                        .publicId(uploadResult.get("public_id").toString())
                        .createdAt(LocalDateTime.now())
                        .dateTaken(exifResponse.getDateTaken())
                        .latitude(exifResponse.getLatitude())
                        .longitude(exifResponse.getLongitude())
                        .build();
                savedImage.add(memoryImageRepository.save(memoryImage));
            } catch (Exception e) {
                log.error("Lỗi khi upload ảnh cho Memory {}: {}", memoryId, e.getMessage());
            }
        }
        return savedImage;
    }
}
