// ===================================================
// CẤU HÌNH
// ===================================================
const API_BASE_URL = 'http://localhost:8080';
const PAGE_SIZE = 9;

// ===================================================
// TRẠNG THÁI ỨNG DỤNG
// ===================================================
let allMemories = [];       // Dữ liệu gốc từ API
let filteredMemories = [];  // Sau khi lọc/tìm kiếm
let currentPage = 0;
let totalPages = 0;
let currentView = 'grid';   // 'grid' hoặc 'list'
let currentMemoryId = null; // ID của memory đang xem chi tiết

// ===================================================
// KHỞI TẠO TRANG
// ===================================================
document.addEventListener('DOMContentLoaded', () => {
    // Kiểm tra đăng nhập
    const token = localStorage.getItem('token');
    if (!token) {
        // Chưa đăng nhập → về trang login
        window.location.href = 'index.html';
        return;
    }

    // Scroll navbar effect
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 10) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');
    });

    // Load memories từ API
    fetchMemories(0);
});

// ===================================================
// GỌI API LẤY DANH SÁCH MEMORIES
// ===================================================
async function fetchMemories(page = 0) {
    const token = localStorage.getItem('token');
    showLoading(true);

    try {
        const response = await fetch(
            `${API_BASE_URL}/api/v1/memories?page=${page}&size=${PAGE_SIZE}`,
            {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        if (response.status === 401 || response.status === 403) {
            // Token hết hạn → về login
            logout();
            return;
        }

        if (!response.ok) throw new Error(`Lỗi API: ${response.status}`);

        const result = await response.json();

        // Backend trả về: { code, message, data: { content: [...], totalPages, totalElements, ... } }
        const pageData = result.data;
        allMemories = pageData.content || [];
        filteredMemories = [...allMemories];
        totalPages = pageData.totalPages || 0;
        currentPage = pageData.number || 0;

        // Cập nhật số liệu thống kê
        document.getElementById('total-count').textContent = pageData.totalElements || allMemories.length;

        renderMemories();
        renderPagination();
        updateResultsCount();

    } catch (error) {
        console.error('Lỗi khi tải memories:', error);
        showToast('Không thể tải dữ liệu. Kiểm tra kết nối backend!', 'error');
    } finally {
        showLoading(false);
    }
}

// ===================================================
// RENDER DANH SÁCH MEMORY CARDS
// ===================================================
function renderMemories() {
    const grid = document.getElementById('memory-grid');
    const emptyState = document.getElementById('empty-state');
    grid.innerHTML = '';

    if (filteredMemories.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    }

    emptyState.classList.add('hidden');

    filteredMemories.forEach((memory, index) => {
        const card = createMemoryCard(memory, index);
        grid.appendChild(card);
        // Load a few comment previews for each memory
        fetchCommentPreviews(memory.id);
    });
}

// ===================================================
// TẠO CARD CHO 1 MEMORY
// ===================================================
function createMemoryCard(memory, index) {
    const card = document.createElement('div');
    card.className = 'memory-card';
    card.style.animationDelay = `${index * 60}ms`;
    card.onclick = () => openDetailModal(memory);

    const location = [memory.city, memory.country].filter(Boolean).join(', ') || 'Không rõ địa điểm';
    const date = memory.memoryDate
        ? formatDate(memory.memoryDate)
        : 'Không có ngày';
    const content = memory.content || 'Không có nội dung';

    card.innerHTML = `
        <div class="card-accent"></div>
        <div class="card-body">
            <div class="card-location">
                <i class="fa-solid fa-location-dot"></i>
                <span>${escapeHtml(location)}</span>
            </div>
            <h3 class="card-title">${escapeHtml(memory.title || 'Không có tiêu đề')}</h3>
            <p class="card-content">${escapeHtml(content)}</p>
            <div class="comment-preview" id="comment-preview-${memory.id}"></div>
            <div class="card-footer">
                <span class="card-date">
                    <i class="fa-regular fa-calendar"></i>
                    ${date}
                </span>
                <div class="card-arrow">
                    <i class="fa-solid fa-arrow-right"></i>
                </div>
            </div>
        </div>
    `;

    return card;
}

// ===================================================
// COMMENT PREVIEW – Lấy một vài comment (max 2) cho mỗi memory
// ===================================================
async function fetchCommentPreviews(memoryId) {
    const token = localStorage.getItem('token');
    const container = document.getElementById(`comment-preview-${memoryId}`);
    if (!container) return;
    container.innerHTML = '<div class="comment-loading"><i class="fa-solid fa-spinner fa-spin"></i> Đang tải...</div>';
    try {
        const response = await fetch(`${API_BASE_URL}/api/v1/comment/${memoryId}`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Không tải được comment');
        const result = await response.json();
        const comments = result.data || [];
        // chỉ hiển thị 2 bình luận đầu tiên
        const preview = comments.slice(0, 5);
        renderCommentPreview(preview, container);
    } catch (error) {
        console.error('Lỗi preview comment:', error);
        container.innerHTML = '<div class="comment-empty"><i class="fa-solid fa-circle-exclamation"></i> Không có bình luận</div>';
    }
}

function renderCommentPreview(comments, container) {
    container.innerHTML = '';
    if (comments.length === 0) {
        container.innerHTML = '<div class="comment-empty"><i class="fa-regular fa-comment"></i> Không có bình luận</div>';
        return;
    }
    comments.forEach((c, i) => {
        const el = renderCommentPreviewItem(c, i);
        container.appendChild(el);
    });
}

function renderCommentPreviewItem(comment, index) {
    const div = document.createElement('div');
    div.className = 'comment-preview-item';
    const user = comment.userName || 'Người dùng';
    const content = comment.Content || comment.content || '';
    const truncated = content.length > 50 ? content.substring(0, 47) + '...' : content;
    div.innerHTML = `<span class="comment-user-preview">${escapeHtml(user)}:</span> <span class="comment-text-preview">${escapeHtml(truncated)}</span>`;
    return div;
}

// ===================================================
// MỞ MODAL CHI TIẾT
// ===================================================
function openDetailModal(memory) {
    const modal = document.getElementById('detail-modal');
    const title = document.getElementById('detail-title');
    const body = document.getElementById('detail-body');

    currentMemoryId = memory.id;

    const location = [memory.address, memory.city, memory.country].filter(Boolean).join(', ') || 'Không rõ địa điểm';
    const date = memory.memoryDate ? formatDate(memory.memoryDate) : 'Không có ngày';

    title.textContent = memory.title || 'Chi tiết kỷ niệm';
    body.innerHTML = `
        <div class="detail-location">
            <i class="fa-solid fa-location-dot"></i>
            <span>${escapeHtml(location)}</span>
        </div>
        <div class="detail-date">
            <i class="fa-regular fa-calendar"></i>
            ${date}
        </div>
        <div class="detail-content">${escapeHtml(memory.content || 'Không có nội dung')}</div>
    `;

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    // Reset và load comments
    document.getElementById('comment-input').value = '';
    fetchComments(memory.id);
}

function closeDetailModal() {
    document.getElementById('detail-modal').classList.add('hidden');
    document.body.style.overflow = '';
    currentMemoryId = null;
}

// ===================================================
// MODAL TẠO MEMORY MỚI
// ===================================================
function openCreateModal() {
    document.getElementById('create-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeCreateModal() {
    document.getElementById('create-modal').classList.add('hidden');
    document.body.style.overflow = '';
    document.querySelector('.modal-form').reset();
}

function closeModalOnOverlay(event) {
    // Chỉ đóng khi click vào lớp overlay, không phải modal bên trong
    if (event.target === event.currentTarget) {
        event.currentTarget.classList.add('hidden');
        document.body.style.overflow = '';
    }
}

// ===================================================
// COMMENT — LẤY DANH SÁCH
// ===================================================
async function fetchComments(memoryId) {
    const token = localStorage.getItem('token');
    const list = document.getElementById('comment-list');
    const countEl = document.getElementById('comment-count');

    list.innerHTML = '<div class="comment-loading"><i class="fa-solid fa-spinner fa-spin"></i> Đang tải bình luận...</div>';
    countEl.textContent = '';

    try {
        const response = await fetch(`${API_BASE_URL}/api/v1/comment/${memoryId}`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (!response.ok) throw new Error('Không thể tải bình luận');

        const result = await response.json();
        const comments = result.data || [];

        renderComments(comments);
        countEl.textContent = comments.length;

    } catch (error) {
        console.error('Lỗi tải comment:', error);
        list.innerHTML = '<div class="comment-empty"><i class="fa-solid fa-circle-exclamation"></i> Không thể tải bình luận</div>';
    }
}

// ===================================================
// COMMENT — RENDER DANH SÁCH
// ===================================================
function renderComments(comments) {
    const list = document.getElementById('comment-list');
    list.innerHTML = '';

    if (comments.length === 0) {
        list.innerHTML = '<div class="comment-empty"><i class="fa-regular fa-comment"></i> Chưa có bình luận nào. Hãy là người đầu tiên!</div>';
        return;
    }

    comments.forEach((comment, i) => {
        const el = renderCommentItem(comment, i);
        list.appendChild(el);
    });

    // Scroll xuống cuối danh sách
    list.scrollTop = list.scrollHeight;
}

function renderCommentItem(comment, index) {
    const wrapper = document.createElement('div');
    wrapper.className = 'comment-item';
    wrapper.style.animationDelay = `${index * 50}ms`;

    const userName = comment.userName || 'Người dùng';
    const initials = userName.charAt(0).toUpperCase();
    const time = comment.createAt ? formatDate(comment.createAt) : '';
    const content = comment.Content || comment.content || '';
    const replies = comment.replies || [];

    wrapper.innerHTML = `
        <div class="comment-item-avatar">${escapeHtml(initials)}</div>
        <div class="comment-item-body">
            <div class="comment-meta">
                <span class="comment-user">${escapeHtml(userName)}</span>
                ${time ? `<span class="comment-time">${time}</span>` : ''}
            </div>
            <p class="comment-text">${escapeHtml(content)}</p>
            ${replies.length > 0 ? `<div class="comment-replies" id="replies-${index}"></div>` : ''}
        </div>
    `;

    // Render replies đệ quy
    if (replies.length > 0) {
        const repliesContainer = wrapper.querySelector(`#replies-${index}`);
        replies.forEach((reply, ri) => {
            repliesContainer.appendChild(renderCommentItem(reply, ri));
        });
    }

    return wrapper;
}

// ===================================================
// COMMENT — GỬI BÌNH LUẬN
// ===================================================
async function handleSubmitComment(event) {
    event.preventDefault();
    if (!currentMemoryId) return;

    const token = localStorage.getItem('token');
    const input = document.getElementById('comment-input');
    const submitBtn = document.getElementById('comment-submit-btn');
    const content = input.value.trim();

    if (!content) return;

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';

    try {
        const response = await fetch(`${API_BASE_URL}/api/v1/comment/${currentMemoryId}/create`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                content: content,
                createAt: new Date().toISOString()
            })
        });

        if (!response.ok) throw new Error('Gửi bình luận thất bại');

        input.value = '';
        showToast('Đã gửi bình luận!', 'success');

        // Reload comments để hiển thị comment mới
        await fetchComments(currentMemoryId);

    } catch (error) {
        console.error('Lỗi gửi comment:', error);
        showToast('Không thể gửi bình luận, thử lại!', 'error');
    } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i>';
    }
}

// ===================================================
// TẠO MEMORY MỚI
// ===================================================
async function handleCreateMemory(event) {
    event.preventDefault();
    const token = localStorage.getItem('token');
    const submitBtn = document.getElementById('submit-btn');

    const body = {
        title: document.getElementById('m-title').value.trim(),
        content: document.getElementById('m-content').value.trim(),
        address: document.getElementById('m-address').value.trim(),
        city: document.getElementById('m-city').value.trim(),
        country: document.getElementById('m-country').value.trim()
    };

    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Đang lưu...';
    submitBtn.disabled = true;

    try {
        const response = await fetch(`${API_BASE_URL}/api/v1/memories/create`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body)
        });

        if (!response.ok) {
            const err = await response.json().catch(() => ({}));
            throw new Error(err.message || 'Tạo kỷ niệm thất bại');
        }

        showToast('Đã lưu kỷ niệm thành công! 🎉', 'success');
        closeCreateModal();
        // Reload lại trang đầu để thấy kỷ niệm mới
        fetchMemories(0);

    } catch (error) {
        console.error('Lỗi tạo memory:', error);
        showToast(error.message || 'Có lỗi xảy ra, thử lại!', 'error');
    } finally {
        submitBtn.innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Lưu Kỷ Niệm';
        submitBtn.disabled = false;
    }
}

// ===================================================
// TÌM KIẾM (theo title, content, địa chỉ)
// ===================================================
function filterMemories() {
    const query = document.getElementById('search-input').value.toLowerCase().trim();

    if (!query) {
        filteredMemories = [...allMemories];
    } else {
        filteredMemories = allMemories.filter(m => {
            const title = (m.title || '').toLowerCase();
            const content = (m.content || '').toLowerCase();
            const city = (m.city || '').toLowerCase();
            const country = (m.country || '').toLowerCase();
            return title.includes(query) || content.includes(query) || city.includes(query) || country.includes(query);
        });
    }

    updateResultsCount();
    renderMemories();
}

// ===================================================
// SẮP XẾP
// ===================================================
function sortMemories() {
    const sort = document.getElementById('sort-select').value;

    filteredMemories.sort((a, b) => {
        if (sort === 'newest') {
            return new Date(b.memoryDate || 0) - new Date(a.memoryDate || 0);
        } else if (sort === 'oldest') {
            return new Date(a.memoryDate || 0) - new Date(b.memoryDate || 0);
        } else if (sort === 'title') {
            return (a.title || '').localeCompare(b.title || '', 'vi');
        }
        return 0;
    });

    renderMemories();
}

// ===================================================
// CHUYỂN ĐỔI DẠNG HIỂN THỊ (Grid / List)
// ===================================================
function setView(view) {
    currentView = view;
    const grid = document.getElementById('memory-grid');
    const gridBtn = document.getElementById('grid-btn');
    const listBtn = document.getElementById('list-btn');

    if (view === 'list') {
        grid.classList.add('list-view');
        listBtn.classList.add('active');
        gridBtn.classList.remove('active');
    } else {
        grid.classList.remove('list-view');
        gridBtn.classList.add('active');
        listBtn.classList.remove('active');
    }
}

// ===================================================
// PHÂN TRANG
// ===================================================
function renderPagination() {
    const container = document.getElementById('pagination');
    container.innerHTML = '';

    if (totalPages <= 1) return;

    // Nút Trước
    const prevBtn = document.createElement('button');
    prevBtn.className = 'page-btn';
    prevBtn.innerHTML = '<i class="fa-solid fa-chevron-left"></i>';
    prevBtn.disabled = currentPage === 0;
    prevBtn.onclick = () => fetchMemories(currentPage - 1);
    container.appendChild(prevBtn);

    // Các trang
    for (let i = 0; i < totalPages; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.className = `page-btn ${i === currentPage ? 'active' : ''}`;
        pageBtn.textContent = i + 1;
        pageBtn.onclick = () => fetchMemories(i);
        container.appendChild(pageBtn);
    }

    // Nút Sau
    const nextBtn = document.createElement('button');
    nextBtn.className = 'page-btn';
    nextBtn.innerHTML = '<i class="fa-solid fa-chevron-right"></i>';
    nextBtn.disabled = currentPage >= totalPages - 1;
    nextBtn.onclick = () => fetchMemories(currentPage + 1);
    container.appendChild(nextBtn);
}

// ===================================================
// CẬP NHẬT SỐ KẾT QUẢ
// ===================================================
function updateResultsCount() {
    const el = document.getElementById('results-count');
    const total = filteredMemories.length;
    const query = document.getElementById('search-input').value.trim();

    if (query) {
        el.innerHTML = `Tìm thấy <strong>${total}</strong> kỷ niệm cho "<em>${escapeHtml(query)}</em>"`;
    } else {
        el.innerHTML = `Hiển thị <strong>${total}</strong> kỷ niệm trong trang này`;
    }
}

// ===================================================
// ĐĂNG XUẤT
// ===================================================
function logout() {
    localStorage.removeItem('token');
    window.location.href = 'index.html';
}

// ===================================================
// HIỂN THỊ LOADING
// ===================================================
function showLoading(show) {
    const loading = document.getElementById('loading-container');
    const grid = document.getElementById('memory-grid');
    const pagination = document.getElementById('pagination');

    if (show) {
        loading.classList.remove('hidden');
        grid.classList.add('hidden');
        pagination.classList.add('hidden');
    } else {
        loading.classList.add('hidden');
        grid.classList.remove('hidden');
        pagination.classList.remove('hidden');
    }
}

// ===================================================
// TOAST NOTIFICATION
// ===================================================
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    setTimeout(() => toast.classList.remove('show'), 3500);
}

// ===================================================
// HELPERS
// ===================================================
function formatDate(dateStr) {
    if (!dateStr) return 'Không có ngày';
    try {
        const d = new Date(dateStr);
        return d.toLocaleDateString('vi-VN', {
            day: '2-digit', month: '2-digit', year: 'numeric'
        });
    } catch {
        return dateStr;
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(text));
    return div.innerHTML;
}

// Đóng modal bằng phím ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeCreateModal();
        closeDetailModal();
    }
});
