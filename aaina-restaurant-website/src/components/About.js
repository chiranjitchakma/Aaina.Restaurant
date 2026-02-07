/* ==========================================
   ABOUT SECTION COMPONENT
   ========================================== */

import { IMAGES, FEATURES } from '../utils/constants.js';

export function About() {
    const about = document.createElement('section');
    about.id = 'about';
    about.className = 'about section';

    about.innerHTML = `
        <div class="container">
            <div class="about-grid">
                <div class="about-image animate-fade-in">
                    <div class="image-wrapper">
                        <img src="${IMAGES.exterior}" alt="Aaina Restaurant Exterior" class="about-img">
                        <div class="image-overlay"></div>
                        <div class="image-caption">
                            <p class="caption-text">Modern dining in the heart of Mysuru</p>
                        </div>
                    </div>
                </div>

                <div class="about-content animate-fade-in">
                    <h2 class="about-title font-heading">
                        Where Tradition Meets Innovation
                    </h2>
                    <p class="about-description">
                        At Aaina, we bring together the best of Pan-Asian delicacies, authentic South Indian flavors,
                        and contemporary Italian cuisine. Our chefs carefully craft each dish to deliver an unforgettable
                        dining experience that celebrates both tradition and innovation.
                    </p>
                    <p class="about-description">
                        From handmade dumplings to wood-fired pizzas and aromatic biryanis, every plate tells a story
                        of culinary excellence. We pride ourselves on using fresh, locally-sourced ingredients and
                        time-honored cooking techniques.
                    </p>

                    <div class="features-grid">
                        ${FEATURES.map((feature, index) => `
                            <div class="feature-item" style="animation-delay: ${index * 0.1}s">
                                <div class="feature-icon">${feature.icon}</div>
                                <h3 class="feature-title">${feature.title}</h3>
                                <p class="feature-description">${feature.description}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;

    return about;
}

// About Styles
const aboutStyles = `
    .about {
        background-color: var(--color-white);
    }

    .about-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: var(--space-16);
        align-items: center;
    }

    .image-wrapper {
        position: relative;
        border-radius: var(--radius-3xl);
        overflow: hidden;
        box-shadow: var(--shadow-xl);
    }

    .about-img {
        width: 100%;
        height: 500px;
        object-fit: cover;
        display: block;
    }

    .image-overlay {
        position: absolute;
        inset: 0;
        background: linear-gradient(to top, rgba(28, 25, 23, 0.6), transparent);
    }

    .image-caption {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        padding: var(--space-8);
        color: var(--color-white);
    }

    .caption-text {
        font-family: var(--font-heading);
        font-size: var(--text-lg);
        font-style: italic;
        margin: 0;
    }

    .about-title {
        font-size: var(--text-5xl);
        margin-bottom: var(--space-6);
        line-height: 1.2;
    }

    .about-description {
        font-size: var(--text-lg);
        line-height: 1.8;
        color: var(--color-stone-600);
        margin-bottom: var(--space-6);
    }

    .features-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: var(--space-6);
        margin-top: var(--space-12);
    }

    .feature-item {
        animation: fadeInUp 0.6s ease-out;
        animation-fill-mode: both;
    }

    .feature-icon {
        font-size: 48px;
        margin-bottom: var(--space-3);
    }

    .feature-title {
        font-size: var(--text-lg);
        font-weight: 600;
        margin-bottom: var(--space-2);
    }

    .feature-description {
        font-size: var(--text-sm);
        color: var(--color-stone-600);
        margin: 0;
    }

    @media (max-width: 1024px) {
        .about-grid {
            grid-template-columns: 1fr;
            gap: var(--space-12);
        }

        .about-img {
            height: 400px;
        }
    }

    @media (max-width: 768px) {
        .about-title {
            font-size: var(--text-4xl);
        }

        .features-grid {
            grid-template-columns: 1fr;
            gap: var(--space-4);
        }

        .about-description {
            font-size: var(--text-base);
        }
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = aboutStyles;
document.head.appendChild(styleSheet);