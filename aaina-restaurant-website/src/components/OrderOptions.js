/* ==========================================
   ORDER OPTIONS MODAL COMPONENT
   ========================================== */

import { BUSINESS_INFO } from '../utils/constants.js';

export function OrderOptionsModal({ isOpen, onClose }) {
    if (!isOpen) return document.createElement('div');

    const modal = document.createElement('div');
    modal.className = 'modal-overlay animate-fade-in';

    modal.innerHTML = `
        <div class="modal-content animate-scale-in">
            <button class="modal-close" data-action="close">✕</button>

            <div class="modal-header">
                <h2 class="modal-title font-heading">Order Online</h2>
                <p class="modal-subtitle">Choose your preferred ordering platform</p>
            </div>

            <div class="modal-body">
                <button class="order-option" data-platform="zomato">
                    <div class="option-icon">🍽️</div>
                    <div class="option-content">
                        <h3 class="option-title">Zomato</h3>
                        <p class="option-description">Order food delivery from Aaina</p>
                    </div>
                    <div class="option-arrow">→</div>
                </button>

                <button class="order-option" data-platform="swiggy">
                    <div class="option-icon">🛵</div>
                    <div class="option-content">
                        <h3 class="option-title">Swiggy</h3>
                        <p class="option-description">Get food delivered fast</p>
                        <span class="option-badge">Coming Soon</span>
                    </div>
                    <div class="option-arrow">→</div>
                </button>

                <button class="order-option" data-platform="whatsapp">
                    <div class="option-icon">💬</div>
                    <div class="option-content">
                        <h3 class="option-title">WhatsApp</h3>
                        <p class="option-description">Direct order via WhatsApp</p>
                    </div>
                    <div class="option-arrow">→</div>
                </button>
            </div>

            <div class="modal-footer">
                <p class="footer-text">
                    For assistance, call us at
                    <a href="tel:${BUSINESS_INFO.phone}" class="footer-link">${BUSINESS_INFO.phone}</a>
                </p>
            </div>
        </div>
    `;

    // Event listeners
    modal.querySelector('[data-action="close"]').addEventListener('click', onClose);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) onClose();
    });

    modal.querySelector('[data-platform="zomato"]').addEventListener('click', () => {
        window.open(BUSINESS_INFO.orderingPlatforms.zomato, '_blank', 'noopener,noreferrer');
    });

    modal.querySelector('[data-platform="swiggy"]').addEventListener('click', () => {
        alert('Swiggy ordering coming soon! Please use Zomato or WhatsApp for now.');
    });

    modal.querySelector('[data-platform="whatsapp"]').addEventListener('click', () => {
        onClose();
        document.querySelector('.cart-trigger')?.click();
    });

    return modal;
}

export function ReserveTableModal({ isOpen, onClose }) {
    if (!isOpen) return document.createElement('div');

    const modal = document.createElement('div');
    modal.className = 'modal-overlay animate-fade-in';

    let formData = {
        name: '',
        phone: '',
        date: '',
        time: '',
        guests: '2'
    };

    modal.innerHTML = `
        <div class="modal-content animate-scale-in">
            <button class="modal-close" data-action="close">✕</button>

            <div class="modal-header">
                <h2 class="modal-title font-heading">Reserve a Table</h2>
                <p class="modal-subtitle">Book your table at Aaina Restaurant</p>
            </div>

            <div class="modal-body">
                <form class="reserve-form" data-form="reservation">
                    <div class="form-group">
                        <label class="form-label">Full Name *</label>
                        <input
                            type="text"
                            class="form-input"
                            name="name"
                            placeholder="Enter your name"
                            required
                        >
                    </div>

                    <div class="form-group">
                        <label class="form-label">Phone Number *</label>
                        <input
                            type="tel"
                            class="form-input"
                            name="phone"
                            placeholder="Enter your phone number"
                            required
                        >
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Date *</label>
                            <input
                                type="date"
                                class="form-input"
                                name="date"
                                required
                            >
                        </div>

                        <div class="form-group">
                            <label class="form-label">Time *</label>
                            <input
                                type="time"
                                class="form-input"
                                name="time"
                                required
                            >
                        </div>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Number of Guests</label>
                        <input
                            type="number"
                            class="form-input"
                            name="guests"
                            value="2"
                            min="1"
                            max="20"
                        >
                    </div>

                    <button type="submit" class="btn-primary" style="width: 100%;">
                        <span>📱</span>
                        Confirm via WhatsApp
                    </button>

                    <p class="form-note">
                        Your reservation will be confirmed via WhatsApp
                    </p>
                </form>
            </div>
        </div>
    `;

    // Event listeners
    modal.querySelector('[data-action="close"]').addEventListener('click', onClose);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) onClose();
    });

    const form = modal.querySelector('[data-form="reservation"]');
    form.querySelectorAll('input').forEach(input => {
        input.addEventListener('input', (e) => {
            formData[e.target.name] = e.target.value;
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        if (!formData.name || !formData.phone || !formData.date || !formData.time) {
            alert('Please fill in all required fields');
            return;
        }

        const { sendReservationViaWhatsApp } = require('../utils/whatsapp.js');
        sendReservationViaWhatsApp(formData);

        onClose();
    });

    return modal;
}

// Modal Styles
const modalStyles = `
    .modal-overlay {
        position: fixed;
        inset: 0;
        background-color: rgba(0, 0, 0, 0.6);
        z-index: var(--z-modal);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: var(--space-6);
    }

    .modal-content {
        background-color: var(--color-white);
        border-radius: var(--radius-3xl);
        max-width: 500px;
        width: 100%;
        max-height: 90vh;
        overflow-y: auto;
        position: relative;
        box-shadow: var(--shadow-xl);
    }

    .modal-close {
        position: absolute;
        top: var(--space-6);
        right: var(--space-6);
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: none;
        border: none;
        font-size: var(--text-2xl);
        cursor: pointer;
        transition: all var(--transition-fast);
        z-index: 10;
    }

    .modal-close:hover {
        background-color: var(--color-stone-100);
    }

    .modal-header {
        padding: var(--space-8) var(--space-6);
        text-align: center;
        border-bottom: 1px solid var(--color-border);
    }

    .modal-title {
        font-size: var(--text-3xl);
        margin-bottom: var(--space-2);
    }

    .modal-subtitle {
        color: var(--color-muted);
        margin: 0;
    }

    .modal-body {
        padding: var(--space-6);
    }

    .order-option {
        width: 100%;
        display: flex;
        align-items: center;
        gap: var(--space-4);
        padding: var(--space-6);
        border: 2px solid var(--color-border);
        border-radius: var(--radius-2xl);
        background: none;
        cursor: pointer;
        transition: all var(--transition-base);
        margin-bottom: var(--space-3);
    }

    .order-option:hover {
        border-color: var(--color-primary);
        transform: scale(1.02);
    }

    .order-option:active {
        transform: scale(0.98);
    }

    .option-icon {
        font-size: 40px;
        flex-shrink: 0;
    }

    .option-content {
        flex: 1;
        text-align: left;
    }

    .option-title {
        font-size: var(--text-lg);
        font-weight: 600;
        margin-bottom: var(--space-1);
    }

    .option-description {
        font-size: var(--text-sm);
        color: var(--color-muted);
        margin: 0;
    }

    .option-badge {
        display: inline-block;
        font-size: var(--text-xs);
        color: var(--color-primary);
        margin-top: var(--space-1);
    }

    .option-arrow {
        font-size: var(--text-2xl);
        color: var(--color-stone-300);
    }

    .modal-footer {
        padding: var(--space-6);
        border-top: 1px solid var(--color-border);
        text-align: center;
    }

    .footer-text {
        font-size: var(--text-sm);
        color: var(--color-muted);
        margin: 0;
    }

    .footer-link {
        color: var(--color-primary);
        font-weight: 600;
        text-decoration: none;
    }

    .footer-link:hover {
        text-decoration: underline;
    }

    .reserve-form {
        display: flex;
        flex-direction: column;
        gap: var(--space-4);
    }

    .form-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: var(--space-4);
    }

    .form-note {
        text-align: center;
        font-size: var(--text-xs);
        color: var(--color-muted);
        margin: 0;
    }

    @media (max-width: 768px) {
        .modal-content {
            max-width: 100%;
            margin: var(--space-4);
        }

        .form-row {
            grid-template-columns: 1fr;
        }
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = modalStyles;
document.head.appendChild(styleSheet);