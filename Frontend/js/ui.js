import { state } from './state.js';
import { fetchComments } from './comments.js';
import { formatDate, escapeHtml } from './utils.js';

export function showLoading(show) {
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

export function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    setTimeout(() => toast.classList.remove('show'), 3500);
}

export function openCreateModal() {
    document.getElementById('create-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

export function closeCreateModal() {
    document.getElementById('create-modal').classList.add('hidden');
    document.body.style.overflow = '';
    const form = document.querySelector('.modal-form');
    if (form) form.reset();
}

export function openDetailModal(memory) {
    const modal = document.getElementById('detail-modal');
    const title = document.getElementById('detail-title');
    const body = document.getElementById('detail-body');

    state.currentMemoryId = memory.id;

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

    const commentInput = document.getElementById('comment-input');
    if (commentInput) commentInput.value = '';
    fetchComments(memory.id);
}

export function closeDetailModal() {
    document.getElementById('detail-modal').classList.add('hidden');
    document.body.style.overflow = '';
    state.currentMemoryId = null;
}

export function closeModalOnOverlay(event) {
    if (event.target === event.currentTarget) {
        event.currentTarget.classList.add('hidden');
        document.body.style.overflow = '';
    }
}
