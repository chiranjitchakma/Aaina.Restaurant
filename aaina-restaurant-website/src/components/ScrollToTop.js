/* ==========================================
   SCROLL TO TOP BUTTON COMPONENT
   ========================================== */

export function ScrollToTop() {
    const button = document.createElement('button');
    button.className = 'scroll-to-top';
    button.innerHTML = '↑';
    button.style.display = 'none';

    function handleScroll() {
        if (window.pageYOffset > 500) {
            button.style.display = 'flex';
        } else {
            button.style.display = 'none';
        }
    }

    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    window.addEventListener('scroll', handleScroll);

    return button;
}

// Scroll to Top Styles
const scrollToTopStyles = `
    .scroll-to-top {
        position: fixed;
        bottom: 90px;
        right: var(--space-6);
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background-color: var(--color-stone-900);
        color: var(--color-white);
        border: none;
        font-size: var(--text-2xl);
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: var(--shadow-lg);
        z-index: 40;
        transition: all var(--transition-base);
    }

    .scroll-to-top:hover {
        background-color: var(--color-primary);
        transform: translateY(-4px);
    }

    .scroll-to-top:active {
        transform: translateY(0);
    }

    @media (max-width: 768px) {
        .scroll-to-top {
            bottom: 90px;
            right: var(--space-4);
        }
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = scrollToTopStyles;
document.head.appendChild(styleSheet);