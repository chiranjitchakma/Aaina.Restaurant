/* ==========================================
   CART DRAWER COMPONENT
   ========================================== */

import { getCart, updateQuantity, removeFromCart, getCartTotal, getCartCount, clearCart } from '../utils/cartStorage.js';
import { sendOrderViaWhatsApp } from '../utils/whatsapp.js';
import { ORDER_TYPES } from '../utils/constants.js';
import { CartItem } from './CartItem.js';

export function CartDrawer({ onCartUpdate }) {
    let isOpen = false;
    let showCheckout = false;
    let customerInfo = {
        name: '',
        phone: '',
        address: '',
        orderType: ORDER_TYPES.DELIVERY
    };

    const drawer = document.createElement('div');
    drawer.id = 'cart-drawer';

    function render() {
        const cart = getCart();
        const cartCount = getCartCount(cart);
        const cartTotal = getCartTotal(cart);

        drawer.innerHTML = `
            <!-- Cart Trigger Button -->
            <button class="cart-trigger ${cartCount > 0 ? 'has-items' : ''}" data-action="toggle-cart">
                🛒
                ${cartCount > 0 ? `<span class="cart-badge">${cartCount}</span>` : ''}
            </button>

            <!-- Cart Overlay -->
            ${isOpen ? '<div class="cart-overlay" data-action="close-cart"></div>' : ''}

            <!-- Cart Panel -->
            <div class="cart-panel ${isOpen ? 'open' : ''}">
                <div class="cart-header">
                    <h2 class="cart-title">${showCheckout ? 'Checkout' : 'Your Cart'}</h2>
                    <p class="cart-subtitle">${showCheckout ? 'Complete your order details' : `${cartCount} items in cart`}</p>
                    <button class="cart-close" data-action="close-cart">✕</button>
                </div>

                <div class="cart-body no-scrollbar">
                    ${!showCheckout ? renderCartView(cart, cartTotal) : renderCheckoutView(cart, cartTotal)}
                </div>
            </div>
        `;

        attachEventListeners();
    }

    function renderCartView(cart, cartTotal) {
        if (cart.length === 0) {
            return `
                <div class="cart-empty">
                    <div class="empty-icon">🛒</div>
                    <p class="empty-text">Your cart is empty</p>
                </div>
            `;
        }

        return `
            <div class="cart-items">
                ${cart.map(item => {
                    const itemEl = CartItem(
                        item,
                        (name, qty) => {
                            updateQuantity(name, qty);
                            onCartUpdate();
                            render();
                        },
                        (name) => {
                            removeFromCart(name);
                            onCartUpdate();
                            render();
                        }
                    );
                    return itemEl.outerHTML;
                }).join('')}
            </div>

            <div class="cart-footer">
                <div class="cart-total">
                    <span class="total-label">Total</span>
                    <span class="total-amount">₹${cartTotal.toFixed(2)}</span>
                </div>
                <button class="btn-primary" data-action="proceed-checkout" style="width: 100%;">
                    Proceed to Checkout
                </button>
            </div>
        `;
    }

    function renderCheckoutView(cart, cartTotal) {
        return `
            <form class="checkout-form" data-form="checkout">
                <div class="form-group">
                    <label class="form-label">Full Name *</label>
                    <input
                        type="text"
                        class="form-input"
                        name="name"
                        value="${customerInfo.name}"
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
                        value="${customerInfo.phone}"
                        placeholder="Enter your phone number"
                        required
                    >
                </div>

                <div class="form-group">
                    <label class="form-label">Order Type *</label>
                    <div class="radio-group">
                        <label class="radio-label">
                            <input
                                type="radio"
                                name="orderType"
                                value="${ORDER_TYPES.DELIVERY}"
                                ${customerInfo.orderType === ORDER_TYPES.DELIVERY ? 'checked' : ''}
                            >
                            <span>Delivery</span>
                        </label>
                        <label class="radio-label">
                            <input
                                type="radio"
                                name="orderType"
                                value="${ORDER_TYPES.PICKUP}"
                                ${customerInfo.orderType === ORDER_TYPES.PICKUP ? 'checked' : ''}
                            >
                            <span>Pickup</span>
                        </label>
                    </div>
                </div>

                ${customerInfo.orderType === ORDER_TYPES.DELIVERY ? `
                    <div class="form-group">
                        <label class="form-label">Delivery Address *</label>
                        <input
                            type="text"
                            class="form-input"
                            name="address"
                            value="${customerInfo.address}"
                            placeholder="Enter your delivery address"
                            required
                        >
                    </div>
                ` : ''}

                <div class="order-summary">
                    <p class="summary-label">Order Summary:</p>
                    <p class="summary-items">${getCartCount(cart)} items</p>
                    <p class="summary-total">₹${cartTotal.toFixed(2)}</p>
                </div>

                <div class="checkout-actions">
                    <button type="button" class="btn-secondary" data-action="back-to-cart" style="flex: 1;">
                        Back
                    </button>
                    <button type="submit" class="btn-whatsapp" style="flex: 1;">
                        <span>📱</span>
                        Order via WhatsApp
                    </button>
                </div>

                <p class="checkout-note">
                    Payment: Cash on ${customerInfo.orderType}
                </p>
            </form>
        `;
    }

    function attachEventListeners() {
        // Toggle cart
        drawer.querySelector('[data-action="toggle-cart"]')?.addEventListener('click', () => {
            isOpen = !isOpen;
            render();
        });

        // Close cart
        drawer.querySelectorAll('[data-action="close-cart"]').forEach(btn => {
            btn.addEventListener('click', () => {
                isOpen = false;
                showCheckout = false;
                render();
            });
        });

        // Proceed to checkout
        drawer.querySelector('[data-action="proceed-checkout"]')?.addEventListener('click', () => {
            showCheckout = true;
            render();
        });

        // Back to cart
        drawer.querySelector('[data-action="back-to-cart"]')?.addEventListener('click', () => {
            showCheckout = false;
            render();
        });

        // Checkout form
        const form = drawer.querySelector('[data-form="checkout"]');
        if (form) {
            // Handle input changes
            form.querySelectorAll('input').forEach(input => {
                input.addEventListener('input', (e) => {
                    customerInfo[e.target.name] = e.target.value;
                });

                input.addEventListener('change', (e) => {
                    if (e.target.name === 'orderType') {
                        customerInfo.orderType = e.target.value;
                        render();
                    }
                });
            });

            // Handle form submit
            form.addEventListener('submit', (e) => {
                e.preventDefault();

                if (!customerInfo.name || !customerInfo.phone) {
                    alert('Please fill in your name and phone number');
                    return;
                }

                if (customerInfo.orderType === ORDER_TYPES.DELIVERY && !customerInfo.address) {
                    alert('Please provide a delivery address');
                    return;
                }

                const cart = getCart();
                if (cart.length === 0) {
                    alert('Your cart is empty');
                    return;
                }

                sendOrderViaWhatsApp(cart, customerInfo);

                // Clear cart and reset
                clearCart();
                customerInfo = {
                    name: '',
                    phone: '',
                    address: '',
                    orderType: ORDER_TYPES.DELIVERY
                };
                showCheckout = false;
                isOpen = false;
                onCartUpdate();
                render();
            });
        }

        // Re-attach cart item event listeners
        const cartItems = drawer.querySelectorAll('.cart-item');
        cartItems.forEach((itemEl, index) => {
            const cart = getCart();
            const item = cart[index];
            if (item) {
                const decreaseBtn = itemEl.querySelector('[data-action="decrease"]');
                const increaseBtn = itemEl.querySelector('[data-action="increase"]');
                const removeBtn = itemEl.querySelector('[data-action="remove"]');

                decreaseBtn?.addEventListener('click', () => {
                    if (item.quantity > 1) {
                        updateQuantity(item.name, item.quantity - 1);
                    } else {
                        removeFromCart(item.name);
                    }
                    onCartUpdate();
                    render();
                });

                increaseBtn?.addEventListener('click', () => {
                    updateQuantity(item.name, item.quantity + 1);
                    onCartUpdate();
                    render();
                });

                removeBtn?.addEventListener('click', () => {
                    removeFromCart(item.name);
                    onCartUpdate();
                    render();
                });
            }
        });
    }

    render();
    return drawer;
}

// Cart Drawer Styles
const cartDrawerStyles = `
    .cart-trigger {
        position: fixed;
        bottom: var(--space-6);
        right: var(--space-6);
        width: 64px;
        height: 64px;
        border-radius: 50%;
        background-color: var(--color-primary);
        color: var(--color-white);
        border: none;
        font-size: 24px;
        cursor: pointer;
        box-shadow: var(--shadow-xl);
        z-index: var(--z-cart);
        transition: all var(--transition-base);
    }

    .cart-trigger:hover {
        transform: scale(1.1);
    }

    .cart-trigger:active {
        transform: scale(0.95);
    }

    .cart-badge {
        position: absolute;
        top: -8px;
        right: -8px;
        background-color: var(--color-green-600);
        color: var(--color-white);
        width: 28px;
        height: 28px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: var(--text-xs);
        font-weight: 700;
    }

    .cart-overlay {
        position: fixed;
        inset: 0;
        background-color: rgba(0, 0, 0, 0.5);
        z-index: calc(var(--z-cart) + 1);
        animation: fadeIn 0.3s ease-out;
    }

    .cart-panel {
        position: fixed;
        top: 0;
        right: 0;
        bottom: 0;
        width: 100%;
        max-width: 500px;
        background-color: var(--color-white);
        box-shadow: var(--shadow-xl);
        z-index: calc(var(--z-cart) + 2);
        display: flex;
        flex-direction: column;
        transform: translateX(100%);
        transition: transform var(--transition-base);
    }

    .cart-panel.open {
        transform: translateX(0);
    }

    .cart-header {
        padding: var(--space-6);
        border-bottom: 1px solid var(--color-border);
        position: relative;
    }

    .cart-title {
        font-family: var(--font-heading);
        font-size: var(--text-3xl);
        margin-bottom: var(--space-2);
    }

    .cart-subtitle {
        color: var(--color-muted);
        margin: 0;
    }

    .cart-close {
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
    }

    .cart-close:hover {
        background-color: var(--color-stone-100);
    }

    .cart-body {
        flex: 1;
        overflow-y: auto;
        padding: var(--space-6);
    }

    .cart-empty {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        height: 100%;
        color: var(--color-muted);
    }

    .empty-icon {
        font-size: 64px;
        margin-bottom: var(--space-4);
    }

    .empty-text {
        font-size: var(--text-lg);
    }

    .cart-items {
        display: flex;
        flex-direction: column;
        gap: var(--space-4);
    }

    .cart-footer {
        padding: var(--space-6);
        border-top: 1px solid var(--color-border);
    }

    .cart-total {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: var(--space-4);
        background-color: var(--color-amber-100);
        border-radius: var(--radius-xl);
        margin-bottom: var(--space-4);
    }

    .total-label {
        font-weight: 600;
        font-size: var(--text-lg);
    }

    .total-amount {
        font-size: var(--text-2xl);
        font-weight: 700;
        color: var(--color-primary);
    }

    .checkout-form {
        display: flex;
        flex-direction: column;
        gap: var(--space-6);
    }

    .form-group {
        display: flex;
        flex-direction: column;
        gap: var(--space-2);
    }

    .form-label {
        font-weight: 600;
        font-size: var(--text-sm);
    }

    .form-input {
        padding: var(--space-3) var(--space-4);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-xl);
        font-size: var(--text-base);
        font-family: var(--font-body);
        transition: all var(--transition-fast);
    }

    .form-input:focus {
        outline: none;
        border-color: var(--color-primary);
        box-shadow: 0 0 0 3px rgba(180, 83, 9, 0.1);
    }

    .radio-group {
        display: flex;
        gap: var(--space-4);
    }

    .radio-label {
        display: flex;
        align-items: center;
        gap: var(--space-2);
        cursor: pointer;
    }

    .radio-label input {
        cursor: pointer;
    }

    .order-summary {
        padding: var(--space-4);
        background-color: var(--color-stone-100);
        border-radius: var(--radius-xl);
    }

    .summary-label {
        font-size: var(--text-sm);
        color: var(--color-muted);
        margin-bottom: var(--space-2);
    }

    .summary-items {
        font-weight: 600;
        margin: 0;
    }

    .summary-total {
        font-size: var(--text-2xl);
        font-weight: 700;
        color: var(--color-primary);
        margin: var(--space-2) 0 0;
    }

    .checkout-actions {
        display: flex;
        gap: var(--space-3);
    }

    .btn-whatsapp {
        background-color: var(--color-green-600);
        color: var(--color-white);
        padding: var(--space-4) var(--space-6);
        border: none;
        border-radius: var(--radius-full);
        font-weight: 600;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: var(--space-2);
        transition: all var(--transition-base);
    }

    .btn-whatsapp:hover {
        background-color: var(--color-green-700);
    }

    .checkout-note {
        text-align: center;
        font-size: var(--text-xs);
        color: var(--color-muted);
        margin: 0;
    }

    @media (max-width: 768px) {
        .cart-panel {
            max-width: 100%;
        }
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = cartDrawerStyles;
document.head.appendChild(styleSheet);