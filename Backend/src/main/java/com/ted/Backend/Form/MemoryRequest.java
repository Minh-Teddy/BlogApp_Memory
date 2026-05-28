package com.ted.Backend.Form;

import com.ted.Backend.Entity.Memory;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class MemoryRequest {

    @NotBlank(message = "Tieu de khong duoc de trong")
    private String title;

    @NotBlank(message = "Noi dung khong duoc de trong")
    private String content;

    @NotBlank(message = "Dia chi khong duoc de trong")
    private String address;

    @NotBlank(message = "Quoc gia khong duoc de trong")
    private String country;

    @NotBlank(message = "Thanh pho khong duoc de trong")
    private String city;

    private Memory.Privacy privacy = Memory.Privacy.PUBLIC;
}
