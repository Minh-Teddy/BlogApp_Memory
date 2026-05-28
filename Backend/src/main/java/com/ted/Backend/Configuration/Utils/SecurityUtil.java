package com.ted.Backend.Configuration.Utils;

import com.ted.Backend.Entity.User;
import com.ted.Backend.Repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;


/**
 * Lấy thông tin người dùng hiện tại đang đăng nhập từ Security Context.
 * Đây là phương thức quan trọng để Backend bóc tách userId/email từ JWT Token
 * một cách tự động và an toàn thay vì tin tưởng vào dữ liệu từ Client gửi lên.
 */
@Component
@RequiredArgsConstructor
public class SecurityUtil {
    private final UserRepository userRepository;
        // 1. Truy cập vào SecurityContextHolder để lấy thông tin xác thực hiện tại

        // 2. Kiểm tra xem có thông tin xác thực không hoặc người dùng có phải là 'vô danh' (anonymous) không.
        // Nếu token hết hạn, sai, hoặc chưa đăng nhập, authentication sẽ rỗng hoặc không hợp lệ.
    public User getCurrentUser(){
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if(authentication == null || !authentication.isAuthenticated() || "anonymousUser".equals(authentication.getPrincipal())){
            throw new RuntimeException("User chưa xác thực ");
        }
        // 3. Trường hợp Principal là một Object User (thường xảy ra nếu bạn tùy biến UserDetailsService trả về đối tượng User)
        Object principal = authentication.getPrincipal();
        if(principal instanceof User){
            return (User) principal;
        }
        // 4. Trường hợp thông thường: Principal chỉ chứa "Subject" (thường là Email hoặc Username) từ JWT.
        // Ta lấy Email ra và truy vấn vào Database để lấy đầy đủ thông tin User.
        String email = authentication.getName();
        return userRepository.findByEmail(email)
                // Nếu Token hợp lệ nhưng không tìm thấy User trong Database (ví dụ user bị xóa) -> Ném lỗi
                .orElseThrow(() -> new RuntimeException("User không tìm thấy"));
    }
}
