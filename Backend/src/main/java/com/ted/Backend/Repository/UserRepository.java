package com.ted.Backend.Repository;


import com.ted.Backend.Entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email); //Optional là có hoặc không(Không có null)
    boolean existsByEmail(String email);
    org.springframework.data.domain.Page<User>
    findByRole(User.Role role, org.springframework.data.domain.Pageable pageable); //Fully Qualified tránh xung đột tên class, được auto generate

}
