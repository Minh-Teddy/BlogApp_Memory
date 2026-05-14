import { API_BASE_URL, PAGE_SIZE } from './config.js';
import { state } from './state.js';
import { formatDate, escapeHtml } from './utils.js';
import { showLoading, showToast, openDetailModal, closeCreateModal } from './ui.js';
import { logout } from './auth.js';
import { fetchCommentPreviews } from './comments.js';

export async function fetchMemories(page = 0) {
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
            logout();
            return;
        }

        if (!response.ok) throw new Error(`Lỗi API: ${response.status}`);

        const result = await response.json();
        const pageData = result.data;
        
        state.allMemories = pageData.content || [];
        state.filteredMemories = [...state.allMemories];
        state.totalPages = pageData.totalPages || 0;
        state.currentPage = pageData.number || 0;

        const totalCount = document.getElementById('total-count');
        if (totalCount) totalCount.textContent = pageData.totalElements || state.allMemories.length;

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

export function renderMemories() {
    const grid = document.getElementById('memory-grid');
    const emptyState = document.getElementById('empty-state');
    if (!grid || !emptyState) return;

    grid.innerHTML = '';

    if (state.filteredMemories.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    }

    emptyState.classList.add('hidden');

    state.filteredMemories.forEach((memory, index) => {
        const card = createMemoryCard(memory, index);
        grid.appendChild(card);
        fetchCommentPreviews(memory.id);
    });
}

function createMemoryCard(memory, index) {
    const card = document.createElement('div');
    card.className = 'memory-card';
    card.style.animationDelay = `${index * 60}ms`;
    card.addEventListener('click', () => openDetailModal(memory));

    const location = [memory.city, memory.country].filter(Boolean).join(', ') || 'Không rõ địa điểm';
    const date = memory.memoryDate ? formatDate(memory.memoryDate) : 'Không có ngày';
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

export async function handleCreateMemory(event) {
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
        fetchMemories(0);

    } catch (error) {
        console.error('Lỗi tạo memory:', error);
        showToast(error.message || 'Có lỗi xảy ra, thử lại!', 'error');
    } finally {
        submitBtn.innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Lưu Kỷ Niệm';
        submitBtn.disabled = false;
    }
}

export function filterMemories() {
    const query = document.getElementById('search-input').value.toLowerCase().trim();

    if (!query) {
        state.filteredMemories = [...state.allMemories];
    } else {
        state.filteredMemories = state.allMemories.filter(m => {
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

export function sortMemories() {
    const sortSelect = document.getElementById('sort-select');
    if (!sortSelect) return;
    const sort = sortSelect.value;

    state.filteredMemories.sort((a, b) => {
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

export function setView(view) {
    state.currentView = view;
    const grid = document.getElementById('memory-grid');
    const gridBtn = document.getElementById('grid-btn');
    const listBtn = document.getElementById('list-btn');

    if (!grid) return;

    if (view === 'list') {
        grid.classList.add('list-view');
        if (listBtn) listBtn.classList.add('active');
        if (gridBtn) gridBtn.classList.remove('active');
    } else {
        grid.classList.remove('list-view');
        if (gridBtn) gridBtn.classList.add('active');
        if (listBtn) listBtn.classList.remove('active');
    }
}

export function renderPagination() {
    const container = document.getElementById('pagination');
    if (!container) return;
    container.innerHTML = '';

    if (state.totalPages <= 1) return;

    const prevBtn = document.createElement('button');
    prevBtn.className = 'page-btn';
    prevBtn.innerHTML = '<i class="fa-solid fa-chevron-left"></i>';
    prevBtn.disabled = state.currentPage === 0;
    prevBtn.addEventListener('click', () => fetchMemories(state.currentPage - 1));
    container.appendChild(prevBtn);

    for (let i = 0; i < state.totalPages; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.className = `page-btn ${i === state.currentPage ? 'active' : ''}`;
        pageBtn.textContent = i + 1;
        pageBtn.addEventListener('click', () => fetchMemories(i));
        container.appendChild(pageBtn);
    }

    const nextBtn = document.createElement('button');
    nextBtn.className = 'page-btn';
    nextBtn.innerHTML = '<i class="fa-solid fa-chevron-right"></i>';
    nextBtn.disabled = state.currentPage >= state.totalPages - 1;
    nextBtn.addEventListener('click', () => fetchMemories(state.currentPage + 1));
    container.appendChild(nextBtn);
}

export function updateResultsCount() {
    const el = document.getElementById('results-count');
    const searchInput = document.getElementById('search-input');
    if (!el || !searchInput) return;
    
    const total = state.filteredMemories.length;
    const query = searchInput.value.trim();

    if (query) {
        el.innerHTML = `Tìm thấy <strong>${total}</strong> kỷ niệm cho "<em>${escapeHtml(query)}</em>"`;
    } else {
        el.innerHTML = `Hiển thị <strong>${total}</strong> kỷ niệm trong trang này`;
    }
}
