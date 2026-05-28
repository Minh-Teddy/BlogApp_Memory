package com.ted.Backend.Controller;


import com.ted.Backend.Dto.ApiResponse;
import com.ted.Backend.Dto.MemoryResponse;
import com.ted.Backend.Form.MemoryRequest;
import com.ted.Backend.Services.MemoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/memories")
@RequiredArgsConstructor
public class MemoryController {
    public final MemoryService memoryService;

    @PostMapping("/create")
    public ApiResponse<MemoryResponse> create(@RequestBody MemoryRequest request){
        MemoryResponse memory = memoryService.createMemory(request);
        return ApiResponse.success(memory);
    }


    @GetMapping
    public ApiResponse<Page<MemoryResponse>> getAllMemory(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
            ){
        Pageable pageable = PageRequest.of(page, size);
        return ApiResponse.success(memoryService.getAllMemory(pageable));
    }


    @GetMapping(value = "/{id}")
    public ApiResponse<MemoryResponse> getMemoryById(@PathVariable Long id){
        return ApiResponse.success((memoryService.getMemoryById(id)));
    }

}
