package com.ted.Backend.Services.Impl;

import com.ted.Backend.Configuration.Exception.AppException;
import com.ted.Backend.Configuration.Exception.ErrorCode;
import com.ted.Backend.Configuration.Utils.SecurityUtil;
import com.ted.Backend.Dto.MemoryResponse;
import com.ted.Backend.Entity.Memory;
import com.ted.Backend.Entity.User;
import com.ted.Backend.Form.MemoryRequest;
import com.ted.Backend.Repository.MemoryImageRepository;
import com.ted.Backend.Repository.MemoryRepository;
import com.ted.Backend.Services.MemoryService;
import com.ted.Backend.mapper.MemoryMapper;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor

public class MemoryServiceImpl implements MemoryService {
    private final MemoryRepository memoryRepository;
    private final MemoryMapper memoryMapper;
    private  final  ModelMapper mapper;
    private final SecurityUtil securityUtil;
    private  final MemoryImageRepository memoryImageRepository;
    @Transactional
    @Override
    public MemoryResponse createMemory(MemoryRequest request) {
        User host = securityUtil.getCurrentUser();


        Memory memoryM = mapper.map(request, Memory.class);
        memoryM.setHost(host);
        memoryM.setMemoryDate(LocalDateTime.now());
//        Memory memory = Memory.builder()
//                .host(host)
//                .tittle(request.getTitle())
//                .content((request.getContent()))
//                .city(request.getCity())
//                .country(request.getCountry())
//                .address(request.getAddress())
//                .build();
        Memory saved = memoryRepository.save(memoryM);

        return memoryMapper.toResponse(saved);
    }


    @Transactional(readOnly = true)
    @Override
    public Page<MemoryResponse> getAllMemory(Pageable pageable){

        Page<Memory> memoryList =  memoryRepository.findAll(pageable);

        return memoryList.map(memoryMapper::toResponse);
    }

    @Transactional(readOnly = true)
    @Override
    public MemoryResponse getMemoryById(Long id){
        Memory memory = memoryRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.MEMORY_IS_NOT_FOUND));
        return memoryMapper.toResponse(memory);
    }

    private Memory requireOwneMemory(Long memoryId){
        User host = securityUtil.getCurrentUser();
        Memory memory = memoryRepository.findById(memoryId)
        .orElseThrow(() -> new AppException(ErrorCode.MEMORY_NOT_FOUND));
        if(!memory.getHost().getId().equals(host.getId())){
            throw new AppException(ErrorCode.NOT_MEMORY_OWNER);
        }
        return memory;
    }

    @Transactional
    @Override
    public Memory updateMyMemory(Long id, MemoryRequest request){
        Memory memory = requireOwneMemory(id);
        memory.setTitle(request.getTitle());
        memory.setContent(request.getContent());
        memory.setAddress(request.getAddress());
        memory.setCountry(request.getCountry());
        memory.setCity(request.getCity());
        return memoryRepository.save(memory);
    }

    @Transactional
    @Override
    public void deleteMyMemory(Long id){
        Memory memory = requireOwneMemory(id);
        memoryRepository.delete(memory);
    }


    @Transactional 
    @Override
    public void updateMemory(long id){
        
    }

}
