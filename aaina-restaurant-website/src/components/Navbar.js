/* ==========================================
   NAVBAR COMPONENT - COMPLETE VERSION
   ========================================== */

import { BUSINESS_INFO, NAV_LINKS, IMAGES } from '../utils/constants.js';

export function Navbar({ onReserveClick, cartCount }) {
    let isScrolled = false;
    let isMobileMenuOpen = false;

    const navbar = document.createElement('nav');
    navbar.id = 'navbar';
    navbar.className = 'navbar';

    function render() {
        const scrollClass = isScrolled ? 'scrolled' : '';

        navbar.innerHTML = `
            <div class="navbar-content container ${scrollClass}">
                <div class="navbar-logo">
                    <button class="logo-btn" data-scroll-to="top">
                        <div class="logo-container ${scrollClass}">
                            <img src="${IMAGES.logo}" alt="${BUSINESS_INFO.name} Logo" class="logo-img">
                            ${isScrolled ? `<span class="logo-text">${BUSINESS_INFO.name}</span>` : ''}
                        </div>
                    </button>
                </div>

                <div class="navbar-links ${isMobileMenuOpen ? 'mobile-open' : ''}">
                    ${NAV_LINKS.map(link => `
                        <button class="nav-link" data-scroll-to="${link.href}">
                            ${link.label}
                        </button>
                    `).join('')}
                    <button class="btn-primary" data-action="reserve">
                        Reserve Table
                    </button>
                    <a href="tel:${BUSINESS_INFO.phone}" class="btn-secondary">
                        📞 Call
                    </a>
                </div>

                <button class="mobile-menu-btn" data-action="toggle-menu">
                    ${isMobileMenuOpen ? '✕' : '☰'}
                </button>
            </div>

            ${isMobileMenuOpen ? `
                <div class="mobile-menu animate-slide-in-right">
                    ${NAV_LINKS.map(link => `
                        <button class="mobile-nav-link" data-scroll-to="${link.href}">
                            ${link.label}
                        </button>
                    `).join('')}
                    <div class="mobile-menu-actions">
                        <button class="btn-primary" data-action="reserve">
                            Reserve Table
                        </button>
                        <button class="btn-outline" data-action="order">
                            Order Online
                        </button>
                    </div>
                </div>
            ` : ''}
        `;

        attachEventListeners();
    }

    function attachEventListeners() {
        navbar.querySelectorAll('[data-scroll-to]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const target = e.target.dataset.scrollTo;
                if (target === 'top') {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                    const element = document.querySelector(target);
                    if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                    }
                }
                isMobileMenuOpen = false;
                render();
            });
        });

        navbar.querySelectorAll('[data-action="reserve"]').forEach(btn => {
            btn.addEventListener('click', () => {
                isMobileMenuOpen = false;
                render();
                onReserveClick();
            });
        });

        const menuBtn = navbar.querySelector('[data-action="toggle-menu"]');
        if (menuBtn) {
            menuBtn.addEventListener('click', () => {
                isMobileMenuOpen = !isMobileMenuOpen;
                render();
            });
        }
    }

    function handleScroll() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const newScrolled = scrollTop > 100;

        if (newScrolled !== isScrolled) {
            isScrolled = newScrolled;
            render();
        }
    }

    window.addEventListener('scroll', handleScroll);

    render();
    return navbar;
}

// Navbar Styles - COMPLETE VERSION
const navbarStyles = `
    .navbar {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        z-index: var(--z-navbar);
        transition: all var(--transition-base);
    }

    .navbar-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        height: 80px;
        transition: all var(--transition-base);
    }

    .navbar-content.scrolled {
        background-color: var(--color-white);
        box-shadow: var(--shadow-md);
        border-radius: 0;
    }

    .logo-btn {
        background: none;
        border: none;
        padding: 0;
        cursor: pointer;
        display: flex;
        align-items: center;
    }

    .logo-container {
        padding: 8px;
        border-radius: var(--radius-lg);
        transition: all var(--transition-base);
        background: rgba(28, 25, 23, 0.4);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        display: flex;
        align-items: center;
        gap: 12px;
    }

    .logo-container.scrolled {
        background: var(--color-stone-100);
    }

    .logo-img {
        height: 48px;
        width: auto;
        object-fit: contain;
    }

    .logo-text {
        font-family: var(--font-heading);
        font-size: var(--text-2xl);
        font-weight: 600;
        color: var(--color-stone-900);
        opacity: 0;
        transform: translateX(-20px);
        transition: all var(--transition-base);
        white-space: nowrap;
    }

    .logo-container.scrolled .logo-text {
        opacity: 1;
        transform: translateX(0);
    }

    .navbar-links {
        display: flex;
        align-items: center;
        gap: var(--space-8);
    }

    .nav-link {
        background: none;
        border: none;
        font-size: var(--text-base);
        font-weight: 500;
        color: var(--color-white);
        cursor: pointer;
        transition: color var(--transition-fast);
    }

    .navbar-content.scrolled .nav-link {
        color: var(--color-stone-900);
    }

    .nav-link:hover {
        color: var(--color-primary);
    }

    .mobile-menu-btn {
        display: none;
        background: none;
        border: none;
        font-size: 24px;
        color: var(--color-white);
        cursor: pointer;
    }

    .navbar-content.scrolled .mobile-menu-btn {
        color: var(--color-stone-900);
    }

    .mobile-menu {
        display: none;
        flex-direction: column;
        gap: var(--space-4);
        background: var(--color-white);
        padding: var(--space-6);
        border-top: 1px solid var(--color-border);
    }

    .mobile-nav-link {
        width: 100%;
        text-align: left;
        padding: var(--space-3) var(--space-4);
        background: none;
        border: none;
        font-size: var(--text-base);
        color: var(--color-stone-900);
        cursor: pointer;
        border-radius: var(--radius-md);
        transition: background-color var(--transition-fast);
    }

    .mobile-nav-link:hover {
        background-color: var(--color-stone-100);
    }

    .mobile-menu-actions {
        display: flex;
        flex-direction: column;
        gap: var(--space-3);
        margin-top: var(--space-4);
    }

    @media (max-width: 768px) {
        .navbar-links {
            display: none;
        }

        .mobile-menu-btn {
            display: block;
        }

        .navbar-links.mobile-open {
            display: none;
        }

        .mobile-menu {
            display: flex;
        }

        .logo-img {
            height: 40px;
        }

        .logo-text {
            font-size: var(--text-lg);
        }
    }

    @media (max-width: 480px) {
        .logo-img {
            height: 36px;
        }

        .logo-text {
            font-size: var(--text-base);
        }
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = navbarStyles;
document.head.appendChild(styleSheet);