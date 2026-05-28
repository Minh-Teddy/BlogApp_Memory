package com.ted.Backend.Controller;

import com.ted.Backend.Dto.ApiResponse;
import com.ted.Backend.Entity.MemoryImage;
import com.ted.Backend.Services.MemoryImageService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/memories/{memoryId}")
@RequiredArgsConstructor
public class MemoryImageController {
    private final MemoryImageService memoryImageServiceImpl;
    @PostMapping("/media")
    public ApiResponse<List<Map<String, Object>>> uploadMemoryImages(
            @PathVariable Long memoryId,
            @RequestParam("files") List<MultipartFile> files
    ){
        if(files == null || files.isEmpty() ){
            throw new RuntimeException("Files trống");
        }
        List<MemoryImage> uploadMemoryImages = memoryImageServiceImpl.uploadImageForMemory(memoryId, files);

        List<Map<String, Object>> responseData = uploadMemoryImages.stream()
                .map(img -> Map.<String, Object>of(
                        "id", img.getId(),
                        "imageUrl", img.getUrl()

                )).toList();
        return ApiResponse.success(responseData);
    }
}
