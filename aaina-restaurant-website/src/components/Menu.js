/* ==========================================
   MENU SECTION COMPONENT
   ========================================== */

import menuData from '../data/menu.json' assert { type: 'json' };
import { MenuItemCard } from './MenuItemCard.js';

export function Menu({ onAddToCart }) {
    const menu = document.createElement('section');
    menu.id = 'menu';
    menu.className = 'menu section';

    let activeCategory = menuData.categories[0].name;

    function render() {
        menu.innerHTML = `
            <div class="container">
                <div class="menu-header text-center">
                    <h2 class="menu-title font-heading animate-fade-in-up">Our Menu</h2>
                    <p class="menu-subtitle animate-fade-in-up">
                        Explore our diverse selection of dishes crafted with passion and premium ingredients
                    </p>
                </div>

                <div class="menu-tabs-wrapper">
                    <div class="menu-tabs">
                        ${menuData.categories.map(category => `
                            <button
                                class="menu-tab ${category.name === activeCategory ? 'active' : ''}"
                                data-category="${category.name}"
                            >
                                ${category.name}
                            </button>
                        `).join('')}
                    </div>
                </div>

                <div class="menu-content">
                    <div class="menu-items-grid"></div>
                </div>

                <div class="menu-footer text-center">
                    <p class="menu-footer-text">Want to see our complete menu with descriptions?</p>
                    <a href="https://aaina.cafe" target="_blank" rel="noopener noreferrer" class="btn-outline">
                        View Full Menu
                    </a>
                </div>
            </div>
        `;

        renderMenuItems();
        attachEventListeners();
    }

    function renderMenuItems() {
        const itemsGrid = menu.querySelector('.menu-items-grid');
        const category = menuData.categories.find(cat => cat.name === activeCategory);

        itemsGrid.innerHTML = '';

        if (category && category.items) {
            category.items.forEach((item, index) => {
                const card = MenuItemCard(item, (selectedItem) => {
                    onAddToCart(selectedItem);
                    showToast(`${selectedItem.name} added to cart!`);
                });
                card.style.animationDelay = `${index * 0.05}s`;
                card.classList.add('animate-fade-in-up');
                itemsGrid.appendChild(card);
            });
        }
    }

    function attachEventListeners() {
        menu.querySelectorAll('.menu-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                activeCategory = e.target.dataset.category;
                render();
            });
        });
    }

    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast animate-slide-in-right';
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('toast-exit');
            setTimeout(() => toast.remove(), 300);
        }, 2000);
    }

    render();
    return menu;
}

// Menu Styles
const menuStyles = `
    .menu {
        background-color: var(--color-stone-50);
    }

    .menu-header {
        margin-bottom: var(--space-12);
    }

    .menu-title {
        font-size: var(--text-5xl);
        margin-bottom: var(--space-4);
    }

    .menu-subtitle {
        font-size: var(--text-lg);
        color: var(--color-stone-600);
        max-width: 600px;
        margin: 0 auto;
    }

    .menu-tabs-wrapper {
        overflow-x: auto;
        margin-bottom: var(--space-8);
        -webkit-overflow-scrolling: touch;
    }

    .menu-tabs-wrapper::-webkit-scrollbar {
        height: 4px;
    }

    .menu-tabs-wrapper::-webkit-scrollbar-thumb {
        background: var(--color-stone-300);
        border-radius: var(--radius-full);
    }

    .menu-tabs {
        display: inline-flex;
        gap: var(--space-2);
        background-color: var(--color-white);
        padding: var(--space-2);
        border-radius: var(--radius-full);
        box-shadow: var(--shadow-md);
        border: 1px solid var(--color-border);
        min-width: 100%;
        justify-content: center;
    }

    .menu-tab {
        padding: var(--space-3) var(--space-6);
        border: none;
        background: none;
        border-radius: var(--radius-full);
        font-weight: 500;
        font-size: var(--text-sm);
        white-space: nowrap;
        cursor: pointer;
        transition: all var(--transition-base);
        color: var(--color-stone-600);
    }

    .menu-tab:hover {
        background-color: var(--color-stone-100);
    }

    .menu-tab.active {
        background-color: var(--color-primary);
        color: var(--color-white);
    }

    .menu-items-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: var(--space-6);
        margin-bottom: var(--space-12);
    }

    .menu-footer {
        margin-top: var(--space-16);
    }

    .menu-footer-text {
        color: var(--color-stone-600);
        margin-bottom: var(--space-4);
    }

    .toast {
        position: fixed;
        top: 100px;
        right: var(--space-6);
        background-color: var(--color-green-600);
        color: var(--color-white);
        padding: var(--space-4) var(--space-6);
        border-radius: var(--radius-xl);
        box-shadow: var(--shadow-lg);
        z-index: var(--z-toast);
        font-weight: 600;
    }

    .toast-exit {
        animation: slideOutRight 0.3s ease-out forwards;
    }

    @keyframes slideOutRight {
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }

    @media (max-width: 1024px) {
        .menu-items-grid {
            grid-template-columns: 1fr;
        }
    }

    @media (max-width: 768px) {
        .menu-title {
            font-size: var(--text-4xl);
        }

        .menu-subtitle {
            font-size: var(--text-base);
        }

        .menu-tabs {
            justify-content: flex-start;
        }

        .toast {
            right: var(--space-4);
            left: var(--space-4);
        }
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = menuStyles;
document.head.appendChild(styleSheet);