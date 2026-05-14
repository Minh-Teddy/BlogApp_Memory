import { checkAuth, logout } from './auth.js';
import { fetchMemories, filterMemories, sortMemories, setView, handleCreateMemory } from './memory.js';
import { openCreateModal, closeCreateModal, closeDetailModal, closeModalOnOverlay } from './ui.js';
import { handleSubmitComment } from './comments.js';

document.addEventListener('DOMContentLoaded', () => {
    if (!checkAuth()) return;

    // Scroll navbar effect
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (!navbar) return;
        if (window.scrollY > 10) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');
    });

    // Attach global events to elements
    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.addEventListener('input', filterMemories);

    const btnCreateMemories = document.querySelectorAll('.btn-create, .btn-create-empty');
    btnCreateMemories.forEach(btn => btn.addEventListener('click', openCreateModal));

    const userAvatar = document.getElementById('user-avatar');
    if (userAvatar) userAvatar.addEventListener('click', logout);

    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) sortSelect.addEventListener('change', sortMemories);

    const gridBtn = document.getElementById('grid-btn');
    if (gridBtn) gridBtn.addEventListener('click', () => setView('grid'));

    const listBtn = document.getElementById('list-btn');
    if (listBtn) listBtn.addEventListener('click', () => setView('list'));

    // Modals
    const createModalOverlay = document.getElementById('create-modal');
    if (createModalOverlay) createModalOverlay.addEventListener('click', closeModalOnOverlay);

    const detailModalOverlay = document.getElementById('detail-modal');
    if (detailModalOverlay) detailModalOverlay.addEventListener('click', closeModalOnOverlay);

    // Form Submits
    const createForm = document.querySelector('#create-modal .modal-form');
    if (createForm) createForm.addEventListener('submit', handleCreateMemory);

    const commentForm = document.querySelector('.comment-form');
    if (commentForm) commentForm.addEventListener('submit', handleSubmitComment);

    // Close buttons
    const closeCreateBtns = document.querySelectorAll('#create-modal .modal-close, #create-modal .btn-cancel');
    closeCreateBtns.forEach(btn => btn.addEventListener('click', closeCreateModal));

    const closeDetailBtn = document.querySelector('#detail-modal .modal-close');
    if (closeDetailBtn) closeDetailBtn.addEventListener('click', closeDetailModal);

    // Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeCreateModal();
            closeDetailModal();
        }
    });

    // Initial load
    fetchMemories(0);
});
