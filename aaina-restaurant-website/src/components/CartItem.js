/* ==========================================
   CART ITEM COMPONENT
   ========================================== */

export function CartItem(item, onUpdateQuantity, onRemove) {
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';

    cartItem.innerHTML = `
        <div class="cart-item-content">
            <div class="cart-item-info">
                <h4 class="cart-item-name">${item.name}</h4>
                <p class="cart-item-price">₹${item.price}</p>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-controls">
                    <button class="qty-btn" data-action="decrease">−</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="qty-btn" data-action="increase">+</button>
                </div>
                <button class="btn-remove" data-action="remove">
                    🗑️
                </button>
            </div>
        </div>
    `;

    // Event listeners
    const decreaseBtn = cartItem.querySelector('[data-action="decrease"]');
    const increaseBtn = cartItem.querySelector('[data-action="increase"]');
    const removeBtn = cartItem.querySelector('[data-action="remove"]');

    decreaseBtn.addEventListener('click', () => {
        if (item.quantity > 1) {
            onUpdateQuantity(item.name, item.quantity - 1);
        } else {
            onRemove(item.name);
        }
    });

    increaseBtn.addEventListener('click', () => {
        onUpdateQuantity(item.name, item.quantity + 1);
    });

    removeBtn.addEventListener('click', () => {
        onRemove(item.name);
    });

    return cartItem;
}

// Cart Item Styles
const cartItemStyles = `
    .cart-item {
        background-color: var(--color-stone-50);
        padding: var(--space-4);
        border-radius: var(--radius-xl);
        border: 1px solid var(--color-border);
    }

    .cart-item-content {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: var(--space-4);
    }

    .cart-item-info {
        flex: 1;
    }

    .cart-item-name {
        font-size: var(--text-base);
        font-weight: 600;
        margin-bottom: var(--space-1);
        color: var(--color-stone-900);
    }

    .cart-item-price {
        font-size: var(--text-lg);
        font-weight: 700;
        color: var(--color-primary);
        margin: 0;
    }

    .cart-item-actions {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: var(--space-2);
    }

    .quantity-controls {
        display: flex;
        align-items: center;
        gap: var(--space-2);
        background-color: var(--color-white);
        padding: var(--space-1);
        border-radius: var(--radius-full);
        border: 1px solid var(--color-border);
    }

    .qty-btn {
        width: 32px;
        height: 32px;
        border: none;
        background-color: transparent;
        border-radius: 50%;
        font-size: var(--text-lg);
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all var(--transition-fast);
    }

    .qty-btn:hover {
        background-color: var(--color-stone-100);
    }

    .qty-btn:active {
        transform: scale(0.9);
    }

    .quantity {
        min-width: 32px;
        text-align: center;
        font-weight: 600;
    }

    .btn-remove {
        background: none;
        border: none;
        font-size: var(--text-lg);
        cursor: pointer;
        padding: var(--space-1);
        transition: transform var(--transition-fast);
    }

    .btn-remove:hover {
        transform: scale(1.1);
    }

    .btn-remove:active {
        transform: scale(0.9);
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = cartItemStyles;
document.head.appendChild(styleSheet);