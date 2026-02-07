/* ==========================================
   MAIN APP COMPONENT
   ========================================== */

import { Navbar } from './components/Navbar.js';
import { Hero } from './components/Hero.js';
import { About } from './components/About.js';
import { Gallery } from './components/Gallery.js';
import { Menu } from './components/Menu.js';
import { CartDrawer } from './components/CartDrawer.js';
import { OrderOptionsModal, ReserveTableModal } from './components/OrderOptions.js';
import { Footer } from './components/Footer.js';
import { ScrollToTop } from './components/ScrollToTop.js';
import { addToCart, getCart, getCartCount } from './utils/cartStorage.js';

export function App() {
    const app = document.createElement('div');
    app.id = 'app';

    // State
    let cartUpdateTrigger = 0;
    let showOrderModal = false;
    let showReserveModal = false;

    function render() {
        app.innerHTML = '';

        // Cart count for navbar
        const cart = getCart();
        const cartCount = getCartCount(cart);

        // Append components
        app.appendChild(Navbar({
            onReserveClick: () => {
                showReserveModal = true;
                render();
            },
            cartCount
        }));

        app.appendChild(Hero({
            onReserveClick: () => {
                showReserveModal = true;
                render();
            },
            onOrderClick: () => {
                showOrderModal = true;
                render();
            }
        }));

        app.appendChild(About());
        app.appendChild(Gallery());

        app.appendChild(Menu({
            onAddToCart: (item) => {
                addToCart(item);
                cartUpdateTrigger++;
                render();
            }
        }));

        app.appendChild(Footer({
            onReserveClick: () => {
                showReserveModal = true;
                render();
            },
            onOrderClick: () => {
                showOrderModal = true;
                render();
            }
        }));

        // Cart Drawer
        app.appendChild(CartDrawer({
            onCartUpdate: () => {
                cartUpdateTrigger++;
                render();
            }
        }));

        // Modals
        if (showOrderModal) {
            app.appendChild(OrderOptionsModal({
                isOpen: true,
                onClose: () => {
                    showOrderModal = false;
                    render();
                }
            }));
        }

        if (showReserveModal) {
            app.appendChild(ReserveTableModal({
                isOpen: true,
                onClose: () => {
                    showReserveModal = false;
                    render();
                }
            }));
        }

        // Scroll to top button
        app.appendChild(ScrollToTop());
    }

    render();
    return app;
}