// Base URL for API calls. Update this if your backend runs on a different port.
// For example, based on your AuthController, this might be http://localhost:8080/api/v1/auth
const API_BASE_URL = 'http://localhost:8080/api/auth';

/**
 * Toggles between Login and Register forms smoothly
 */
function toggleAuthMode(event, mode) {
    event.preventDefault();
    
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    
    if (mode === 'register') {
        loginForm.classList.add('hidden');
        setTimeout(() => {
            registerForm.classList.remove('hidden');
        }, 50);
    } else {
        registerForm.classList.add('hidden');
        setTimeout(() => {
            loginForm.classList.remove('hidden');
        }, 50);
    }
}

/**
 * Handle Login Submission
 */
async function handleLogin(event) {
    event.preventDefault(); // Prevent form from reloading page
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const submitBtn = event.target.querySelector('button');
    
    // UI state: Loading
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';
    submitBtn.disabled = true;

    try {
        // Send request to your Spring Boot Backend
        const response = await fetch(`${API_BASE_URL}/login`, { // Update this to match your AuthController endpoint
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
            // Không dùng credentials: "include" vì backend dùng JWT stateless, không dùng cookie
        });

        // Many APIs return a JSON response, even for errors
        let data;
        try {
            data = await response.json();
        } catch (e) {
            data = null; // Sometimes response has no body
        }

        if (response.ok) {
            showToast('Login successful!', 'success');
            
            // Lưu JWT token vào localStorage để dùng cho các request tiếp theo
            const token = data.token; // Backend trả về { token: "eyJ..." }
            localStorage.setItem('token', token);
            
            // Redirect về dashboard sau khi đăng nhập thành công
            window.location.href = 'dashboard.html';
        } else {
            const errorMsg = data?.message || 'Login failed. Please check your credentials.';
            showToast(errorMsg, 'error');
        }
    } catch (error) {
        console.error('Login error:', error);
        showToast('Network error. Is the backend running?', 'error');
    } finally {
        // Reset UI state
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
}

/**
 * Handle Registration Submission
 */
async function handleRegister(event) {
    event.preventDefault();
    
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    const submitBtn = event.target.querySelector('button');
    const fullName = document.getElementById('register-fullname').value;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Creating...';
    submitBtn.disabled = true;

    try {
        const response = await fetch(`${API_BASE_URL}/register`, { // Update this to match your AuthController endpoint
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email, fullName, password }) // Ensure these match your RegisterRequest DTO in backend
        });

        let data;
        try {
            data = await response.json();
        } catch (e) {
            data = null;
        }

        if (response.ok) {
            showToast('Account created successfully! Please sign in.', 'success');
            toggleAuthMode(new Event('click'), 'login');
            // Clear register form
            event.target.reset();
        } else {
            const errorMsg = data?.message || 'Registration failed.';
            showToast(errorMsg, 'error');
        }
    } catch (error) {
        console.error('Register error:', error);
        showToast('Network error. Is the backend running?', 'error');
    } finally {
        submitBtn.innerHTML = 'Sign Up <i class="fa-solid fa-user-plus"></i>';
        submitBtn.disabled = false;
    }
}

/**
 * Display a modern Toast notification
 */
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    
    // Hide after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}
