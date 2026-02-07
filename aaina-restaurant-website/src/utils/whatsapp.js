/* ==========================================
   WHATSAPP INTEGRATION UTILITY
   ========================================== */

import { BUSINESS_INFO } from './constants.js';
import { getCartTotal } from './cartStorage.js';

/**
 * Format cart items and customer info into WhatsApp message
 * @param {Array} cart - Cart items
 * @param {Object} customerInfo - Customer details
 * @returns {string} Encoded WhatsApp message
 */
export function formatOrderMessage(cart, customerInfo) {
    const { name, phone, address, orderType } = customerInfo;

    let message = `Hello Aaina Restaurant!\n\n`;
    message += `*Order Details*\n`;
    message += `Name: ${name}\n`;
    message += `Phone: ${phone}\n`;
    message += `Order Type: ${orderType}\n`;

    if (orderType === 'Delivery' && address) {
        message += `Delivery Address: ${address}\n`;
    }

    message += `\n*Items:*\n`;

    cart.forEach((item, index) => {
        message += `${index + 1}. ${item.name} x ${item.quantity}`;
        if (item.price) {
            const itemTotal = parseFloat(item.price) * item.quantity;
            message += ` - ₹${itemTotal.toFixed(2)}`;
        }
        message += `\n`;
    });

    const total = getCartTotal(cart);
    message += `\n*Total: ₹${total.toFixed(2)}*\n\n`;
    message += `Payment: Cash on ${orderType === 'Delivery' ? 'Delivery' : 'Pickup'}`;

    return encodeURIComponent(message);
}

/**
 * Format table reservation details into WhatsApp message
 * @param {Object} reservationInfo - Reservation details
 * @returns {string} Encoded WhatsApp message
 */
export function formatReservationMessage(reservationInfo) {
    const { name, phone, date, time, guests } = reservationInfo;

    let message = `Hello Aaina Restaurant!\n\n`;
    message += `*Table Reservation Request*\n\n`;
    message += `Name: ${name}\n`;
    message += `Phone: ${phone}\n`;
    message += `Date: ${date}\n`;
    message += `Time: ${time}\n`;
    message += `Number of Guests: ${guests}\n\n`;
    message += `Looking forward to dining with you!`;

    return encodeURIComponent(message);
}

/**
 * Open WhatsApp with pre-filled message
 * @param {string} message - Encoded message
 */
export function openWhatsApp(message) {
    const whatsappNumber = BUSINESS_INFO.whatsapp;
    const url = `https://wa.me/${whatsappNumber}?text=${message}`;
    window.open(url, '_blank', 'noopener,noreferrer');
}

/**
 * Send order via WhatsApp
 * @param {Array} cart - Cart items
 * @param {Object} customerInfo - Customer details
 */
export function sendOrderViaWhatsApp(cart, customerInfo) {
    const message = formatOrderMessage(cart, customerInfo);
    openWhatsApp(message);
}

/**
 * Send reservation via WhatsApp
 * @param {Object} reservationInfo - Reservation details
 */
export function sendReservationViaWhatsApp(reservationInfo) {
    const message = formatReservationMessage(reservationInfo);
    openWhatsApp(message);
}