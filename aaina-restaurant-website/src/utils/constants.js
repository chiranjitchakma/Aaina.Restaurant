/* ==========================================
   APPLICATION CONSTANTS
   ========================================== */

export const BUSINESS_INFO = {
    name: 'Aaina',
    fullName: 'Aaina Restaurant',
    tagline: 'Experience the finest blend of Pan-Asian, Italian, and authentic South Indian cuisine',

    phone: '088844 88772',
    whatsapp: '08884488772',

    address: {
        line1: 'Ground Floor, Bimba Hotels Building',
        line2: 'Sri Raghavendra Complex, 222/3A',
        line3: 'Manchegowdana Koppalu',
        line4: 'Vijay Nagar 2nd Stage, Vijayanagar',
        city: 'Mysuru',
        state: 'Karnataka',
        pincode: '570017',
        fullAddress: 'Ground Floor, Bimba Hotels Building, Sri Raghavendra Complex, 222/3A, Vijay Nagar 2nd Stage, Vijayanagar, Mysuru, Karnataka 570017'
    },

    hours: {
        schedule: 'Open Daily',
        closingTime: '11:30 PM'
    },

    rating: '4.7',
    totalReviews: '764',

    orderingPlatforms: {
        zomato: 'https://www.zomato.com/mysore/aaina-vijay-nagar-2nd-stage/order',
        swiggy: '#', // Placeholder
        menuLink: 'https://aaina.cafe'
    }
};

export const IMAGES = {
    logo: '/assets/images/logo/aaina-logo.png',
    hero: '/assets/images/ui/hero-bg.webp',
    interiors: [
        {
            url: '/assets/images/interior/interior-1.jpg',
            title: 'Elegant Dining Space',
            description: 'Contemporary ambiance with warm lighting'
        },
        {
            url: '/assets/images/interior/interior-2.jpg',
            title: 'Cozy Interior',
            description: 'Perfect setting for memorable dining'
        },
        {
            url: '/assets/images/interior/interior-3.jpg',
            title: 'Modern Bar Area',
            description: 'Stylish bar with premium selection'
        }
    ],
    exterior: '/assets/images/interior/interior-3.jpg'
};

export const FEATURES = [
    {
        icon: '🏆',
        title: 'Premium Quality',
        description: 'Crafted with the finest ingredients and authentic recipes'
    },
    {
        icon: '👥',
        title: '764+ Happy Diners',
        description: 'Join our community of satisfied customers'
    },
    {
        icon: '⚡',
        title: 'Quick Service',
        description: 'Fast, efficient, and friendly service every time'
    },
    {
        icon: '❤️',
        title: 'Made with Love',
        description: 'Every dish is prepared with passion and care'
    }
];

export const SERVICE_OPTIONS = [
    'Outdoor Seating',
    'Vegetarian Options',
    'High Chairs',
    'Takeaway'
];

export const REVIEWS = [
    {
        name: 'Priya Sharma',
        rating: 5,
        text: 'Amazing food quality and presentation! The dumplings and sushi are absolutely divine. Must visit for Asian food lovers.',
        date: '2 weeks ago'
    },
    {
        name: 'Raj Kumar',
        rating: 5,
        text: 'The wood-fired pizzas are incredible. Perfect crust and authentic flavors. Great ambiance and friendly staff.',
        date: '1 month ago'
    },
    {
        name: 'Anita Desai',
        rating: 4,
        text: 'Excellent South Indian spread! The biryani and traditional curries remind me of home. Highly recommend!',
        date: '3 weeks ago'
    }
];

export const NAV_LINKS = [
    { label: 'About', href: '#about' },
    { label: 'Menu', href: '#menu' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Location', href: '#location' }
];

export const CART_STORAGE_KEY = 'aaina_cart';

export const ORDER_TYPES = {
    DELIVERY: 'Delivery',
    PICKUP: 'Pickup'
};