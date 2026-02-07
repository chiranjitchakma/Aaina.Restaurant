/* ==========================================
   INTERIOR GALLERY COMPONENT
   ========================================== */

import { IMAGES } from '../utils/constants.js';

export function Gallery() {
    const gallery = document.createElement('section');
    gallery.id = 'gallery';
    gallery.className = 'gallery section';

    gallery.innerHTML = `
        <div class="container">
            <div class="gallery-header text-center">
                <h2 class="gallery-title font-heading animate-fade-in-up">
                    Step Inside Aaina
                </h2>
                <p class="gallery-subtitle animate-fade-in-up">
                    Experience our beautifully crafted dining spaces designed for comfort and elegance
                </p>
            </div>

            <div class="gallery-grid">
                ${IMAGES.interiors.map((image, index) => `
                    <div class="gallery-item animate-scale-in" style="animation-delay: ${index * 0.2}s">
                        <div class="gallery-image-wrapper">
                            <img src="${image.url}" alt="${image.title}" class="gallery-img">
                            <div class="gallery-overlay"></div>
                            <div class="gallery-content">
                                <h3 class="gallery-item-title font-heading">${image.title}</h3>
                                <p class="gallery-item-description">${image.description}</p>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    return gallery;
}

// Gallery Styles
const galleryStyles = `
    .gallery {
        background-color: var(--color-stone-50);
    }

    .gallery-header {
        margin-bottom: var(--space-12);
    }

    .gallery-title {
        font-size: var(--text-4xl);
        margin-bottom: var(--space-4);
    }

    .gallery-subtitle {
        font-size: var(--text-lg);
        color: var(--color-stone-600);
        max-width: 600px;
        margin: 0 auto;
    }

    .gallery-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: var(--space-8);
    }

    .gallery-item {
        cursor: pointer;
    }

    .gallery-image-wrapper {
        position: relative;
        border-radius: var(--radius-3xl);
        overflow: hidden;
        box-shadow: var(--shadow-xl);
        height: 500px;
        transition: transform var(--transition-base);
    }

    .gallery-item:hover .gallery-image-wrapper {
        transform: translateY(-4px);
    }

    .gallery-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform var(--transition-slow);
    }

    .gallery-item:hover .gallery-img {
        transform: scale(1.05);
    }

    .gallery-overlay {
        position: absolute;
        inset: 0;
        background: linear-gradient(to top,
            rgba(28, 25, 23, 0.8),
            rgba(28, 25, 23, 0.2),
            transparent
        );
    }

    .gallery-content {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        padding: var(--space-8);
        color: var(--color-white);
    }

    .gallery-item-title {
        font-size: var(--text-3xl);
        margin-bottom: var(--space-2);
    }

    .gallery-item-description {
        font-size: var(--text-base);
        color: var(--color-stone-200);
        margin: 0;
    }

    @media (max-width: 768px) {
        .gallery-grid {
            grid-template-columns: 1fr;
            gap: var(--space-6);
        }

        .gallery-image-wrapper {
            height: 400px;
        }

        .gallery-title {
            font-size: var(--text-3xl);
        }

        .gallery-subtitle {
            font-size: var(--text-base);
        }

        .gallery-item-title {
            font-size: var(--text-2xl);
        }
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = galleryStyles;
document.head.appendChild(styleSheet);