/* ==========================================
   APPLICATION ENTRY POINT
   ========================================== */

import { App } from './App.js';

// Smooth scroll animations
function initScrollAnimations() {
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    const revealOnScroll = () => {
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;

            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('revealed');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check
}

// Parallax effect
function initParallax() {
    const parallaxElements = document.querySelectorAll('.parallax-element');

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;

        parallaxElements.forEach(element => {
            const rate = element.dataset.rate || 0.5;
            const offset = scrolled * rate;
            element.style.transform = `translateY(${offset}px)`;
        });
    });
}

// Text slide in on scroll
function initTextAnimations() {
    const textElements = document.querySelectorAll('.text-slide-in');

    const slideTextIn = () => {
        textElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 100;

            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('visible');
            }
        });
    };

    window.addEventListener('scroll', slideTextIn);
    slideTextIn();
}

// Card reveal animations
function initCardReveals() {
    const cards = document.querySelectorAll('.card-reveal');

    const revealCards = () => {
        cards.forEach(card => {
            const cardTop = card.getBoundingClientRect().top;
            const cardVisible = 150;

            if (cardTop < window.innerHeight - cardVisible) {
                card.classList.add('visible');
            }
        });
    };

    window.addEventListener('scroll', revealCards);
    revealCards();
}

// Smooth scroll to sections
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
    const root = document.getElementById('root');

    if (!root) {
        console.error('Root element not found');
        return;
    }

    // Mount the application
    const app = App();
    root.appendChild(app);

    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';

    // Initialize animations
    initScrollAnimations();
    initParallax();
    initTextAnimations();
    initCardReveals();
    initSmoothScroll();

    // Add page transition class to body
    document.body.classList.add('page-transition');

    // Log app initialization
    console.log('🍽️ Aaina Restaurant Website Initialized');
});

// Handle errors globally
window.addEventListener('error', (e) => {
    console.error('Application Error:', e.error);
});

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled Promise Rejection:', e.reason);
});