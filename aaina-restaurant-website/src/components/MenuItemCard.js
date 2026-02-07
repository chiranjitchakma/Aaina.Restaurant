/* ==========================================
   MENU ITEM CARD COMPONENT
   ========================================== */

export function MenuItemCard(item, onAddToCart) {
    const card = document.createElement('div');
    card.className = 'menu-card card hover-lift';

    card.innerHTML = `
        <div class="menu-card-content">
            <div class="menu-card-info">
                <h3 class="menu-item-name font-heading">${item.name}</h3>
                ${item.category ? `<p class="menu-item-category">${item.category}</p>` : ''}
            </div>
            <div class="menu-card-actions">
                <p class="menu-item-price">₹${item.price}</p>
                <button class="btn-add-to-cart" data-item='${JSON.stringify(item)}'>
                    <span class="add-icon">+</span>
                    <span class="add-text">Add</span>
                </button>
            </div>
        </div>
    `;

    const addButton = card.querySelector('.btn-add-to-cart');
    addButton.addEventListener('click', () => {
        onAddToCart(item);

        // Visual feedback
        addButton.classList.add('added');
        addButton.innerHTML = '<span class="check-icon">✓</span> Added';

        setTimeout(() => {
            addButton.classList.remove('added');
            addButton.innerHTML = '<span class="add-icon">+</span><span class="add-text">Add</span>';
        }, 1500);
    });

    return card;
}

// Menu Card Styles
const menuCardStyles = `
    .menu-card {
        padding: var(--space-6);
    }

    .menu-card-content {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: var(--space-4);
    }

    .menu-card-info {
        flex: 1;
    }

    .menu-item-name {
        font-size: var(--text-xl);
        font-weight: 600;
        margin-bottom: var(--space-2);
        color: var(--color-stone-900);
        transition: color var(--transition-fast);
    }

    .menu-card:hover .menu-item-name {
        color: var(--color-primary);
    }

    .menu-item-category {
        font-size: var(--text-sm);
        color: var(--color-muted);
        margin: 0;
    }

    .menu-card-actions {
        display: flex;
        align-items: center;
        gap: var(--space-4);
    }

    .menu-item-price {
        font-size: var(--text-2xl);
        font-weight: 700;
        color: var(--color-primary);
        margin: 0;
    }

    .btn-add-to-cart {
        background-color: var(--color-primary);
        color: var(--color-white);
        border: none;
        padding: var(--space-2) var(--space-4);
        border-radius: var(--radius-full);
        font-weight: 600;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: var(--space-1);
        transition: all var(--transition-base);
    }

    .btn-add-to-cart:hover {
        background-color: var(--color-primary-hover);
        transform: scale(1.05);
    }

    .btn-add-to-cart:active {
        transform: scale(0.95);
    }

    .btn-add-to-cart.added {
        background-color: var(--color-green-600);
    }

    .add-icon,
    .check-icon {
        font-size: var(--text-lg);
    }

    @media (max-width: 768px) {
        .menu-card-content {
            flex-direction: column;
            align-items: flex-start;
        }

        .menu-card-actions {
            width: 100%;
            justify-content: space-between;
        }

        .menu-item-name {
            font-size: var(--text-lg);
        }
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = menuCardStyles;
document.head.appendChild(styleSheet);