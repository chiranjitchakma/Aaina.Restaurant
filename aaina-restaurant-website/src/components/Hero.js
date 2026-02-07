/* ==========================================
   HERO COMPONENT - COMPLETE VERSION
   ========================================== */

import { BUSINESS_INFO, IMAGES } from '../utils/constants.js';

export function Hero({ onReserveClick, onOrderClick }) {
    const hero = document.createElement('section');
    hero.id = 'hero';
    hero.className = 'hero';

    hero.innerHTML = `
        <div class="hero-background" style="background-image: url('${IMAGES.hero}')">
            <div class="hero-overlay"></div>
        </div>

        <div class="hero-content container">
            <div class="hero-text">
                <div class="hero-rating animate-fade-in">
                    <span class="star">⭐</span>
                    <span class="rating-text">${BUSINESS_INFO.rating} Rating</span>
                    <span class="reviews">• ${BUSINESS_INFO.totalReviews} Reviews</span>
                </div>

                <div class="hero-logo-container animate-fade-in-up">
                    <div class="logo-frame glass">
                        <img src="${IMAGES.logo}" alt="${BUSINESS_INFO.name} Logo" class="hero-logo">
                    </div>
                    <h1 class="hero-restaurant-name">${BUSINESS_INFO.name}</h1>
                </div>

                <p class="hero-tagline animate-fade-in-up">
                    ${BUSINESS_INFO.tagline}
                </p>

                <div class="hero-buttons animate-fade-in-up">
                    <button class="btn-primary" data-action="reserve">
                        Reserve Table
                    </button>
                    <button class="btn-outline" data-action="order">
                        Order Online
                    </button>
                    <button class="btn-outline" data-action="view-menu">
                        View Menu
                    </button>
                    <a href="tel:${BUSINESS_INFO.phone}" class="btn-outline">
                        📞 Call Now
                    </a>
                </div>

                <div class="hero-info animate-fade-in">
                    <div class="info-item">
                        <span class="info-icon">📍</span>
                        <div>
                            <p class="info-title">${BUSINESS_INFO.address.line1}</p>
                            <p class="info-subtitle">${BUSINESS_INFO.address.line4}, ${BUSINESS_INFO.address.city}</p>
                        </div>
                    </div>
                    <div class="info-item">
                        <span class="info-icon">🕐</span>
                        <div>
                            <p class="info-title">${BUSINESS_INFO.hours.schedule}</p>
                            <p class="info-subtitle">Closes at ${BUSINESS_INFO.hours.closingTime}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="hero-gradient"></div>
    `;

    hero.querySelector('[data-action="reserve"]').addEventListener('click', onReserveClick);
    hero.querySelector('[data-action="order"]').addEventListener('click', onOrderClick);
    hero.querySelector('[data-action="view-menu"]').addEventListener('click', () => {
        document.querySelector('#menu').scrollIntoView({ behavior: 'smooth' });
    });

    return hero;
}

// Hero Styles - COMPLETE VERSION
const heroStyles = `
    .hero {
        position: relative;
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        padding-top: 80px;
        overflow: hidden;
    }

    .hero-background {
        position: absolute;
        inset: 0;
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
        z-index: 0;
    }

    .hero-overlay {
        position: absolute;
        inset: 0;
        background: linear-gradient(to right,
            rgba(28, 25, 23, 0.9),
            rgba(28, 25, 23, 0.7),
            rgba(28, 25, 23, 0.5)
        );
    }

    .hero-content {
        position: relative;
        z-index: 10;
        padding: var(--space-12) 0;
        width: 100%;
    }

    .hero-text {
        max-width: 1000px;
        color: var(--color-white);
        margin: 0 auto;
        text-align: center;
    }

    .hero-rating {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: var(--space-2);
        margin-bottom: var(--space-8);
        font-size: var(--text-base);
    }

    .star {
        font-size: var(--text-xl);
    }

    .rating-text {
        color: var(--color-amber-500);
        font-weight: 600;
    }

    .reviews {
        color: var(--color-stone-300);
    }

    .hero-logo-container {
        margin-bottom: var(--space-8);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--space-8);
    }

    .logo-frame {
        display: inline-block;
        padding: var(--space-8);
        border-radius: var(--radius-3xl);
        border: 2px solid rgba(180, 83, 9, 0.3);
        box-shadow: 0 12px 40px rgba(180, 83, 9, 0.3);
        background: rgba(255, 255, 255, 0.15);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
    }

    .hero-logo {
        height: 140px;
        width: auto;
        object-fit: contain;
        display: block;
    }

    .hero-restaurant-name {
        font-family: var(--font-heading);
        font-size: var(--text-7xl);
        color: var(--color-white);
        text-shadow: 0 4px 24px rgba(0, 0, 0, 0.4);
        margin: 0;
        line-height: 1;
        font-weight: 700;
    }

    .hero-tagline {
        font-size: var(--text-2xl);
        color: var(--color-stone-200);
        line-height: 1.6;
        margin-bottom: var(--space-12);
        max-width: 700px;
        margin-left: auto;
        margin-right: auto;
        font-weight: 400;
    }

    .hero-buttons {
        display: flex;
        flex-wrap: wrap;
        gap: var(--space-4);
        margin-bottom: var(--space-16);
        justify-content: center;
    }

    .hero-info {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: var(--space-8);
        max-width: 800px;
        margin: 0 auto;
    }

    .info-item {
        display: flex;
        gap: var(--space-3);
        align-items: flex-start;
        justify-content: center;
    }

    .info-icon {
        font-size: var(--text-xl);
        color: var(--color-amber-500);
        flex-shrink: 0;
        margin-top: 2px;
    }

    .info-title {
        font-weight: 600;
        font-size: var(--text-lg);
        margin-bottom: var(--space-1);
        text-align: left;
    }

    .info-subtitle {
        font-size: var(--text-base);
        color: var(--color-stone-300);
        text-align: left;
    }

    .hero-gradient {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        height: 128px;
        background: linear-gradient(to top, var(--color-stone-50), transparent);
        z-index: 5;
    }

    @media (max-width: 768px) {
        .hero {
            padding-top: 60px;
            min-height: 90vh;
        }

        .hero-content {
            padding: var(--space-8) 0;
        }

        .hero-logo {
            height: 100px;
        }

        .hero-restaurant-name {
            font-size: var(--text-5xl);
        }

        .hero-tagline {
            font-size: var(--text-xl);
            margin-bottom: var(--space-8);
        }

        .hero-buttons {
            gap: var(--space-3);
        }

        .hero-buttons button,
        .hero-buttons a {
            padding: var(--space-3) var(--space-6);
            font-size: var(--text-base);
        }

        .hero-info {
            grid-template-columns: 1fr;
            gap: var(--space-6);
        }

        .info-item {
            justify-content: flex-start;
            max-width: 300px;
            margin: 0 auto;
        }

        .info-title {
            font-size: var(--text-base);
        }

        .info-subtitle {
            font-size: var(--text-sm);
        }

        .logo-frame {
            padding: var(--space-6);
        }
    }

    @media (max-width: 480px) {
        .hero-logo {
            height: 80px;
        }

        .hero-restaurant-name {
            font-size: var(--text-4xl);
        }

        .hero-tagline {
            font-size: var(--text-lg);
        }

        .hero-buttons {
            flex-direction: column;
            align-items: center;
        }

        .hero-buttons button,
        .hero-buttons a {
            width: 100%;
            max-width: 280px;
        }
    }

    @media (min-width: 769px) and (max-width: 1024px) {
        .hero-logo {
            height: 120px;
        }

        .hero-restaurant-name {
            font-size: var(--text-6xl);
        }
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = heroStyles;
document.head.appendChild(styleSheet);