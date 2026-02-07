/* ==========================================
   CART STORAGE UTILITY
   ========================================== */

import { CART_STORAGE_KEY } from './constants.js';

/**
 * Get cart from localStorage
 * @returns {Array} Cart items array
 */
export function getCart() {
    try {
        const cart = localStorage.getItem(CART_STORAGE_KEY);
        return cart ? JSON.parse(cart) : [];
    } catch (error) {
        console.error('Error reading cart from localStorage:', error);
        return [];
    }
}

/**
 * Save cart to localStorage
 * @param {Array} cart - Cart items array
 */
export function saveCart(cart) {
    try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
        console.error('Error saving cart to localStorage:', error);
    }
}

/**
 * Add item to cart or increase quantity if exists
 * @param {Object} item - Item to add
 * @returns {Array} Updated cart
 */
export function addToCart(item) {
    const cart = getCart();
    const existingItem = cart.find(cartItem => cartItem.name === item.name);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }

    saveCart(cart);
    return cart;
}

/**
 * Remove item from cart completely
 * @param {string} itemName - Name of item to remove
 * @returns {Array} Updated cart
 */
export function removeFromCart(itemName) {
    const cart = getCart();
    const updatedCart = cart.filter(item => item.name !== itemName);
    saveCart(updatedCart);
    return updatedCart;
}

/**
 * Update quantity of item in cart
 * @param {string} itemName - Name of item
 * @param {number} quantity - New quantity
 * @returns {Array} Updated cart
 */
export function updateQuantity(itemName, quantity) {
    const cart = getCart();
    const item = cart.find(cartItem => cartItem.name === itemName);

    if (item) {
        if (quantity <= 0) {
            return removeFromCart(itemName);
        }
        item.quantity = quantity;
        saveCart(cart);
    }

    return cart;
}

/**
 * Clear entire cart
 * @returns {Array} Empty cart
 */
export function clearCart() {
    localStorage.removeItem(CART_STORAGE_KEY);
    return [];
}

/**
 * Get total price of cart
 * @param {Array} cart - Cart items array
 * @returns {number} Total price
 */
export function getCartTotal(cart) {
    return cart.reduce((total, item) => {
        const price = parseFloat(item.price) || 0;
        return total + (price * item.quantity);
    }, 0);
}

/**
 * Get total count of items in cart
 * @param {Array} cart - Cart items array
 * @returns {number} Total item count
 */
export function getCartCount(cart) {
    return cart.reduce((count, item) => count + item.quantity, 0);
}

/**
 * Check if cart is empty
 * @param {Array} cart - Cart items array
 * @returns {boolean}
 */
export function isCartEmpty(cart) {
    return cart.length === 0;
}