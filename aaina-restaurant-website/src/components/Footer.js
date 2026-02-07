/* ==========================================
   FOOTER COMPONENT
   ========================================== */

import { BUSINESS_INFO } from '../utils/constants.js';

export function Footer({ onReserveClick, onOrderClick }) {
    const footer = document.createElement('footer');
    footer.className = 'footer';

    const currentYear = new Date().getFullYear();

    footer.innerHTML = `
        <div class="container">
            <div class="footer-grid">
                <div class="footer-column">
                    <h3 class="footer-heading font-heading">${BUSINESS_INFO.name}</h3>
                    <p class="footer-text">
                        Experience the finest blend of Pan-Asian, Italian, and South Indian cuisine in Mysuru.
                    </p>
                </div>

                <div class="footer-column">
                    <h4 class="footer-heading">Quick Links</h4>
                    <ul class="footer-links">
                        <li><button class="footer-link" data-action="order">Order Online</button></li>
                        <li><button class="footer-link" data-action="reserve">Reserve Table</button></li>
                        <li><a href="${BUSINESS_INFO.orderingPlatforms.menuLink}" target="_blank" rel="noopener noreferrer" class="footer-link">Full Menu</a></li>
                        <li><a href="tel:${BUSINESS_INFO.phone}" class="footer-link">Call Us</a></li>
                    </ul>
                </div>

                <div class="footer-column">
                    <h4 class="footer-heading">Contact</h4>
                    <ul class="footer-contact">
                        <li>
                            <span class="contact-icon">📞</span>
                            <a href="tel:${BUSINESS_INFO.phone}" class="footer-link">${BUSINESS_INFO.phone}</a>
                        </li>
                        <li>
                            <span class="contact-icon">📍</span>
                            <span class="contact-text">${BUSINESS_INFO.address.line4}, ${BUSINESS_INFO.address.city}</span>
                        </li>
                        <li>
                            <span class="contact-icon">🕐</span>
                            <span class="contact-text">${BUSINESS_INFO.hours.schedule} • Closes ${BUSINESS_INFO.hours.closingTime}</span>
                        </li>
                    </ul>
                </div>

                <div class="footer-column">
                    <h4 class="footer-heading">Order Platforms</h4>
                    <ul class="footer-links">
                        <li><a href="${BUSINESS_INFO.orderingPlatforms.zomato}" target="_blank" rel="noopener noreferrer" class="footer-link">Zomato</a></li>
                        <li><span class="footer-text-muted">Swiggy (Coming Soon)</span></li>
                        <li><a href="https://wa.me/${BUSINESS_INFO.whatsapp}" target="_blank" rel="noopener noreferrer" class="footer-link">WhatsApp Order</a></li>
                    </ul>
                </div>
            </div>

            <div class="footer-bottom">
                <p class="footer-copyright">© ${currentYear} ${BUSINESS_INFO.name}. All rights reserved.</p>
            </div>
        </div>
    `;

    // Event listeners
    footer.querySelector('[data-action="order"]').addEventListener('click', onOrderClick);
    footer.querySelector('[data-action="reserve"]').addEventListener('click', onReserveClick);

    return footer;
}

// Footer Styles
const footerStyles = `
    .footer {
        background-color: var(--color-stone-900);
        color: var(--color-white);
        padding: var(--space-16) 0 var(--space-8);
    }

    .footer-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: var(--space-12);
        margin-bottom: var(--space-12);
    }

    .footer-column {
        display: flex;
        flex-direction: column;
        gap: var(--space-4);
    }

    .footer-heading {
        font-size: var(--text-lg);
        font-weight: 600;
        margin-bottom: var(--space-2);
    }

    .footer-text {
        color: var(--color-stone-400);
        line-height: 1.6;
        margin: 0;
    }

    .footer-text-muted {
        color: var(--color-stone-500);
        font-size: var(--text-sm);
    }

    .footer-links {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: var(--space-2);
    }

    .footer-link {
        color: var(--color-stone-400);
        text-decoration: none;
        transition: color var(--transition-fast);
        background: none;
        border: none;
        padding: 0;
        font-family: var(--font-body);
        font-size: var(--text-base);
        cursor: pointer;
        text-align: left;
    }

    .footer-link:hover {
        color: var(--color-primary);
    }

    .footer-contact {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: var(--space-3);
    }

    .footer-contact li {
        display: flex;
        align-items: flex-start;
        gap: var(--space-2);
    }

    .contact-icon {
        font-size: var(--text-lg);
        color: var(--color-primary);
        flex-shrink: 0;
    }

    .contact-text {
        color: var(--color-stone-400);
        font-size: var(--text-sm);
    }

    .footer-bottom {
        padding-top: var(--space-8);
        border-top: 1px solid var(--color-stone-800);
        text-align: center;
    }

    .footer-copyright {
        color: var(--color-stone-500);
        font-size: var(--text-sm);
        margin: 0;
    }

    @media (max-width: 1024px) {
        .footer-grid {
            grid-template-columns: repeat(2, 1fr);
        }
    }

    @media (max-width: 768px) {
        .footer-grid {
            grid-template-columns: 1fr;
            gap: var(--space-8);
        }
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = footerStyles;
document.head.appendChild(styleSheet);