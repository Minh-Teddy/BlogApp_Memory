package com.ted.Backend.Entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "memory")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Memory {

    @Id
    @Column(name = "id")
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToMany(mappedBy = "memory", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<MemoryImage> images;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "host_id", nullable = false)
    private User host;

    @Column(nullable = false, name = "tittle")
    private String title;

    @Column(columnDefinition = "TEXT")
    private String content;

    @Column(name = "memory_date")
    private LocalDateTime memoryDate;

    @Column(nullable = true, name = "address")
    private String address;

    @Column(nullable = true, name = "city")
    private String city;

    @Column(nullable = true, name = "country")
    private String country;

    @Column(nullable = true, name = "privacy")
    private Privacy privacy;

    @Column(nullable = true, name = "status")
    private Status status;


    public enum Privacy{
        PRIVATE, PUBLIC
    }

    public enum Status{
        DELETE, ACTIVE,
    }

}
