package com.ted.Backend.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@Entity
public class Comment {
    @Id
    @Column(name ="id")
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name = "content")
    private String comment;
    @ManyToOne(fetch = FetchType.LAZY )
    @JoinColumn(name = "memory_id")
    private Memory memory;
    @ManyToOne(fetch = FetchType.LAZY )
    @JoinColumn(name = "host_id")
    private User user;
    @ManyToOne(fetch = FetchType.LAZY )
    @JoinColumn(name = "parent_id")
    private Comment parent;
    @Column(name ="create_at")
    private LocalDateTime createAt;

    @OneToMany(mappedBy = "parent", fetch = FetchType.LAZY)
    private List<Comment> replies = new ArrayList<>();
}
