/* ==========================================
   RATHNA ELECTRONICS - MAIN JAVASCRIPT
   Premium Electronics Store Website
   ========================================== */

document.addEventListener('DOMContentLoaded', function () {
    // Initialize all modules
    initPreloader();
    initNavigation();
    initParticles();
    initCounterAnimation();
    initProductFilter();
    initGallerySlider();
    initScrollAnimations();
    initBackToTop();
    initContactForm();
    initProductModal();
    initSmoothScroll();
});

/* ==========================================
   PRELOADER
   ========================================== */
function initPreloader() {
    const preloader = document.getElementById('preloader');

    window.addEventListener('load', function () {
        setTimeout(function () {
            preloader.classList.add('hidden');
            document.body.style.overflow = 'visible';
        }, 1500);
    });
}

/* ==========================================
   NAVIGATION
   ========================================== */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll effect
    window.addEventListener('scroll', function () {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Update active nav link based on scroll position
        updateActiveNavLink();
    });

    // Mobile menu toggle
    hamburger.addEventListener('click', function () {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close mobile menu on outside click
    document.addEventListener('click', function (e) {
        if (!navbar.contains(e.target) && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 200;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

/* ==========================================
   PARTICLES BACKGROUND
   ========================================== */
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;

    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';

    // Random position
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';

    // Random size
    const size = Math.random() * 4 + 2;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';

    // Random animation duration and delay
    particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
    particle.style.animationDelay = (Math.random() * 5) + 's';

    // Random color
    const colors = ['#00d4ff', '#7c3aed', '#ff006e'];
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];

    container.appendChild(particle);
}

/* ==========================================
   COUNTER ANIMATION
   ========================================== */
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-count'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const updateCounter = () => {
        current += step;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };

    updateCounter();
}

/* ==========================================
   PRODUCT FILTER
   ========================================== */
function initProductFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const filter = this.getAttribute('data-filter');

            productCards.forEach((card, index) => {
                const category = card.getAttribute('data-category');

                if (filter === 'all' || category === filter) {
                    card.classList.remove('hidden');
                    card.style.animation = `fadeInUp 0.5s ease ${index * 0.1}s forwards`;
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // Initial animation for product cards
    productCards.forEach((card, index) => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        card.classList.add('animated');
                    }, index * 100);
                    observer.unobserve(card);
                }
            });
        }, { threshold: 0.1 });

        observer.observe(card);
    });
}

/* ==========================================
   GALLERY SLIDER
   ========================================== */
function initGallerySlider() {
    const slider = document.getElementById('gallerySlider');
    const slides = slider ? slider.querySelectorAll('.gallery-slide') : [];
    const prevBtn = document.querySelector('.gallery-prev');
    const nextBtn = document.querySelector('.gallery-next');
    const dotsContainer = document.getElementById('galleryDots');

    if (!slider || slides.length === 0) return;

    let currentSlide = 0;
    let autoSlideInterval;

    // Create dots
    slides.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.className = `gallery-dot ${index === 0 ? 'active' : ''}`;
        dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll('.gallery-dot');

    function updateSlider() {
        slider.style.transform = `translateX(-${currentSlide * 100}%)`;

        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
    }

    function goToSlide(index) {
        currentSlide = index;
        updateSlider();
        resetAutoSlide();
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        updateSlider();
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        updateSlider();
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 5000);
    }

    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }

    // Event listeners
    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoSlide(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoSlide(); });

    // Touch/swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    slider.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    slider.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
            resetAutoSlide();
        }
    }

    // Start auto slide
    startAutoSlide();

    // Pause on hover
    slider.addEventListener('mouseenter', () => clearInterval(autoSlideInterval));
    slider.addEventListener('mouseleave', startAutoSlide);
}

/* ==========================================
   SCROLL ANIMATIONS
   ========================================== */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.section-header, .about-content, .about-image, .feature-card, .contact-info, .contact-form-wrapper');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-on-scroll', 'animated');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    animatedElements.forEach(element => {
        element.classList.add('animate-on-scroll');
        observer.observe(element);
    });
}

/* ==========================================
   BACK TO TOP BUTTON
   ========================================== */
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');

    if (!backToTopBtn) return;

    window.addEventListener('scroll', function () {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* ==========================================
   CONTACT FORM
   ========================================== */
function initContactForm() {
    const form = document.getElementById('contactForm');

    if (!form) return;

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        // Simple validation
        if (!data.name || !data.phone) {
            showNotification('Please fill in required fields', 'error');
            return;
        }

        // Create WhatsApp message
        const message = encodeURIComponent(
            `*New Enquiry from Website*\n\n` +
            `*Name:* ${data.name}\n` +
            `*Phone:* ${data.phone}\n` +
            `*Email:* ${data.email || 'Not provided'}\n` +
            `*Product Interest:* ${data.product || 'General'}\n` +
            `*Message:* ${data.message || 'No message'}`
        );

        // Open WhatsApp with pre-filled message
        window.open(`https://wa.me/919994972806?text=${message}`, '_blank');

        // Show success notification
        showNotification('Redirecting to WhatsApp...', 'success');

        // Reset form
        form.reset();
    });
}

function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;

    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '100px',
        right: '20px',
        padding: '16px 24px',
        background: type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6',
        color: 'white',
        borderRadius: '12px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
        zIndex: '10001',
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        animation: 'slideInRight 0.3s ease'
    });

    document.body.appendChild(notification);

    // Close button
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.remove();
    });

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

/* ==========================================
   PRODUCT MODAL
   ========================================== */
function initProductModal() {
    const modal = document.getElementById('productModal');
    const modalClose = modal ? modal.querySelector('.modal-close') : null;
    const quickViewBtns = document.querySelectorAll('.quick-view-btn');

    if (!modal) return;

    // Product data
    const products = {
        1: {
            name: 'Premium Tower Speaker',
            category: 'Speaker Systems',
            desc: 'Experience powerful 200W bass with crystal clear sound quality. Features Bluetooth 5.0 connectivity, USB support, FM radio, and remote control. Perfect for parties and home entertainment.',
            price: '₹15,999',
            image: 'assets/images/speaker-system.png'
        },
        2: {
            name: 'Bookshelf Speakers',
            category: 'Speaker Systems',
            desc: 'Compact design with premium audio quality. Perfect for small spaces and desktop setups. Features 50W output, wooden cabinet for rich sound, and multiple connectivity options.',
            price: '₹8,499',
            image: 'assets/images/speaker-system.png'
        },
        3: {
            name: '5.1 Home Theatre System',
            category: 'Home Theatre',
            desc: 'Immersive 5.1 surround sound experience with powerful subwoofer. Features Dolby Digital support, HDMI ARC, Bluetooth, and wall-mountable satellite speakers.',
            price: '₹24,999',
            image: 'assets/images/home-theatre.png'
        },
        4: {
            name: 'Premium Soundbar',
            category: 'Home Theatre',
            desc: 'Sleek design with powerful bass. Features 120W output, built-in subwoofer, HDMI ARC, optical input, and Bluetooth connectivity. Perfect for modern living rooms.',
            price: '₹12,999',
            image: 'assets/images/home-theatre.png'
        },
        5: {
            name: 'Wireless Over-Ear Headphones',
            category: 'Headphones & Earphones',
            desc: 'Premium wireless headphones with active noise cancellation. Features 30-hour battery life, comfortable memory foam ear cushions, and Hi-Fi audio quality.',
            price: '₹4,999',
            image: 'assets/images/headsets-earphones.png'
        },
        6: {
            name: 'True Wireless Earbuds',
            category: 'Headphones & Earphones',
            desc: 'Premium TWS earbuds with touch controls. Features 24-hour total battery life with case, IPX5 water resistance, and excellent call quality.',
            price: '₹2,499',
            image: 'assets/images/headsets-earphones.png'
        },
        7: {
            name: '65W Fast Charger Kit',
            category: 'Mobile Accessories',
            desc: 'Ultra-fast 65W GaN charger compatible with all smartphones, tablets, and laptops. Includes USB-C cable. Compact and travel-friendly design.',
            price: '₹1,299',
            image: 'assets/images/mobile-accessories.png'
        },
        8: {
            name: '20000mAh Power Bank',
            category: 'Mobile Accessories',
            desc: 'High-capacity power bank with LED display. Features 22.5W fast charging, dual USB ports, Type-C input/output, and compact aluminum body.',
            price: '₹1,999',
            image: 'assets/images/mobile-accessories.png'
        },
        9: {
            name: 'Portable Bluetooth Speaker',
            category: 'Bluetooth Devices',
            desc: 'Waterproof IPX7 portable speaker with 360° sound. Features 20-hour battery life, TWS pairing, RGB lights, and rugged design for outdoor use.',
            price: '₹3,499',
            image: 'assets/images/bluetooth-devices.png'
        },
        10: {
            name: 'Bluetooth Audio Adapter',
            category: 'Bluetooth Devices',
            desc: 'Convert any wired speaker or headphones to wireless. Features Bluetooth 5.2, aptX HD codec, 15-hour battery, and 3.5mm/RCA connectivity.',
            price: '₹699',
            image: 'assets/images/bluetooth-devices.png'
        },
        11: {
            name: '500W Power Amplifier',
            category: 'Speaker Amplifiers',
            desc: 'Professional-grade audio amplifier for home and events. Features dual channel 500W output, multiple inputs, VU meters, and built-in cooling fans.',
            price: '₹8,999',
            image: 'assets/images/speaker-amplifier.png'
        },
        12: {
            name: 'Home Audio Amplifier',
            category: 'Speaker Amplifiers',
            desc: 'Compact 2-channel amplifier for home audio systems. Features 100W per channel, Bluetooth, USB, FM, and remote control.',
            price: '₹5,499',
            image: 'assets/images/speaker-amplifier.png'
        }
    };

    // Open modal
    quickViewBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            const productId = this.getAttribute('data-product');
            const product = products[productId];

            if (product) {
                document.getElementById('modalImage').src = product.image;
                document.getElementById('modalImage').alt = product.name;
                document.getElementById('modalTitle').textContent = product.name;
                document.getElementById('modalCategory').textContent = product.category;
                document.getElementById('modalDesc').textContent = product.desc;
                document.getElementById('modalPrice').textContent = product.price;

                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // Close modal
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = 'visible';
    }

    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    modal.addEventListener('click', function (e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

/* ==========================================
   SMOOTH SCROLL
   ========================================== */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            if (href === '#') return;

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();

                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* ==========================================
   UTILITY FUNCTIONS
   ========================================== */

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Add dynamic CSS for notification animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        line-height: 1;
        opacity: 0.8;
        transition: opacity 0.2s;
    }
    
    .notification-close:hover {
        opacity: 1;
    }
`;
document.head.appendChild(style);
