import { API_BASE_URL } from './config.js';
import { state } from './state.js';
import { formatDate, escapeHtml } from './utils.js';
import { showToast } from './ui.js';

export async function fetchCommentPreviews(memoryId) {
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
        const preview = comments.slice(0, 2);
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
    const content = comment.content || comment.Content || '';
    const truncated = content.length > 50 ? content.substring(0, 47) + '...' : content;
    div.innerHTML = `<span class="comment-user-preview">${escapeHtml(user)}:</span> <span class="comment-text-preview">${escapeHtml(truncated)}</span>`;
    return div;
}

export async function fetchComments(memoryId) {
    const token = localStorage.getItem('token');
    const list = document.getElementById('comment-list');
    const countEl = document.getElementById('comment-count');

    if (!list || !countEl) return;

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

function renderComments(comments) {
    const list = document.getElementById('comment-list');
    if (!list) return;
    list.innerHTML = '';

    if (comments.length === 0) {
        list.innerHTML = '<div class="comment-empty"><i class="fa-regular fa-comment"></i> Chưa có bình luận nào. Hãy là người đầu tiên!</div>';
        return;
    }

    comments.forEach((comment, i) => {
        const el = renderCommentItem(comment, i);
        list.appendChild(el);
    });

    list.scrollTop = list.scrollHeight;
}

function renderCommentItem(comment, index) {
    const wrapper = document.createElement('div');
    wrapper.className = 'comment-item';
    wrapper.style.animationDelay = `${index * 50}ms`;

    const userName = comment.userName || 'Người dùng';
    const initials = userName.charAt(0).toUpperCase();
    const time = comment.createAt ? formatDate(comment.createAt) : '';
    const content = comment.content || comment.Content || '';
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

    if (replies.length > 0) {
        const repliesContainer = wrapper.querySelector(`#replies-${index}`);
        replies.forEach((reply, ri) => {
            repliesContainer.appendChild(renderCommentItem(reply, ri));
        });
    }

    return wrapper;
}

export async function handleSubmitComment(event) {
    event.preventDefault();
    if (!state.currentMemoryId) return;

    const token = localStorage.getItem('token');
    const input = document.getElementById('comment-input');
    const submitBtn = document.getElementById('comment-submit-btn');
    const content = input.value.trim();

    if (!content) return;

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';

    try {
        const response = await fetch(`${API_BASE_URL}/api/v1/comment/${state.currentMemoryId}/create`, {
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

        await fetchComments(state.currentMemoryId);
        fetchCommentPreviews(state.currentMemoryId);
    } catch (error) {
        console.error('Lỗi gửi comment:', error);
        showToast('Không thể gửi bình luận, thử lại!', 'error');
    } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i>';
    }
}
