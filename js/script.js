/**
 * ============================================
 * Alex Morgan - Portfolio Website
 * Main JavaScript File
 * ============================================
 */

'use strict';

// ============================================
// DOM Elements
// ============================================
const DOM = {
    // Loader
    loader: document.getElementById('loader'),

    // Cursor
    cursor: document.getElementById('cursor'),
    cursorFollower: document.getElementById('cursorFollower'),

    // Navigation
    navbar: document.getElementById('navbar'),
    navMenu: document.getElementById('navMenu'),
    navLinks: document.querySelectorAll('.nav-link'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    mobileNavOverlay: document.getElementById('mobileNavOverlay'),

    // Theme
    themeToggle: document.getElementById('themeToggle'),

    // Scroll
    scrollProgress: document.getElementById('scrollProgress'),
    backToTop: document.querySelector('.back-to-top'),

    // Hero
    typingText: document.getElementById('typingText'),

    // Skills
    skillBars: document.querySelectorAll('.skill-progress'),

    // Projects
    projectsGrid: document.getElementById('projectsGrid'),
    projectCards: document.querySelectorAll('.project-card'),
    filterBtns: document.querySelectorAll('.filter-btn'),
    projectSearch: document.getElementById('projectSearch'),
    projectModal: document.getElementById('projectModal'),
    modalClose: document.getElementById('modalClose'),
    modalBackdrop: document.getElementById('modalBackdrop'),

    // Testimonials
    testimonialsTrack: document.getElementById('testimonialsTrack'),
    testimonialPrev: document.getElementById('testimonialPrev'),
    testimonialNext: document.getElementById('testimonialNext'),
    testimonialDots: document.getElementById('testimonialDots'),

    // Contact
    contactForm: document.getElementById('contactForm'),

    // Stats
    statNumbers: document.querySelectorAll('.stat-number'),
    achievementNumbers: document.querySelectorAll('.achievement-number'),

    // Reveal elements
    revealElements: document.querySelectorAll('.reveal'),
};

// ============================================
// State
// ============================================
const state = {
    theme: localStorage.getItem('theme') || 'dark',
    currentTestimonial: 0,
    isScrolling: false,
    testimonialInterval: null,
};

// ============================================
// Loader
// ============================================
function initLoader() {
    window.addEventListener('load', () => {
        setTimeout(() => {
            DOM.loader.classList.add('hidden');
            document.body.style.overflow = 'auto';
            initScrollReveal();
            animateCounters();
        }, 1800);
    });

    // Fallback: hide loader after 3s regardless
    setTimeout(() => {
        if (!DOM.loader.classList.contains('hidden')) {
            DOM.loader.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }
    }, 3000);
}

// ============================================
// Theme Toggle
// ============================================
function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem('theme', state.theme);
}

function initTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    DOM.themeToggle.addEventListener('click', toggleTheme);
}

// ============================================
// Custom Cursor
// ============================================
function initCursor() {
    // Only on devices with fine pointer
    if (window.matchMedia('(pointer: fine)').matches) {
        let mouseX = 0, mouseY = 0;
        let followerX = 0, followerY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            DOM.cursor.style.left = mouseX - 4 + 'px';
            DOM.cursor.style.top = mouseY - 4 + 'px';
        });

        // Smooth follower animation
        function animateCursor() {
            followerX += (mouseX - followerX) * 0.15;
            followerY += (mouseY - followerY) * 0.15;
            DOM.cursorFollower.style.left = followerX - 16 + 'px';
            DOM.cursorFollower.style.top = followerY - 16 + 'px';
            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        // Hover effects
        const hoverElements = document.querySelectorAll('a, button, .project-card, .service-card, .stat-card, .achievement-card');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                DOM.cursor.classList.add('hover');
                DOM.cursorFollower.classList.add('hover');
            });
            el.addEventListener('mouseleave', () => {
                DOM.cursor.classList.remove('hover');
                DOM.cursorFollower.classList.remove('hover');
            });
        });
    } else {
        DOM.cursor.style.display = 'none';
        DOM.cursorFollower.style.display = 'none';
    }
}

// ============================================
// Scroll Progress
// ============================================
function scrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    DOM.scrollProgress.style.width = progress + '%';
}

// ============================================
// Smooth Scrolling
// ============================================
function smoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                // Close mobile menu if open
                closeMobileMenu();
            }
        });
    });
}

// ============================================
// Navigation
// ============================================
function initNavbar() {
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;

        // Add scrolled class
        if (currentScroll > 50) {
            DOM.navbar.classList.add('scrolled');
        } else {
            DOM.navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;

        // Update active nav link
        updateActiveNavLink();
    });
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 150;

    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPos >= top && scrollPos < top + height) {
            DOM.navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('data-section') === id) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ============================================
// Mobile Menu
// ============================================
function toggleMobileMenu() {
    const isActive = DOM.mobileMenuBtn.classList.toggle('active');
    DOM.navMenu.classList.toggle('active');
    DOM.mobileNavOverlay.classList.toggle('active');
    DOM.mobileMenuBtn.setAttribute('aria-expanded', isActive);
    document.body.style.overflow = isActive ? 'hidden' : 'auto';
}

function closeMobileMenu() {
    DOM.mobileMenuBtn.classList.remove('active');
    DOM.navMenu.classList.remove('active');
    DOM.mobileNavOverlay.classList.remove('active');
    DOM.mobileMenuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = 'auto';
}

function initMobileMenu() {
    DOM.mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    DOM.mobileNavOverlay.addEventListener('click', closeMobileMenu);

    // Close on link click
    DOM.navLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && DOM.navMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });
}

// ============================================
// Typing Effect
// ============================================
function typingEffect() {
    const roles = [
        'Frontend Developer',
        'UI/UX Designer',
        'Web Developer',
        'Creative Coder',
        'Problem Solver',
        'Open Source Contributor'
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            DOM.typingText.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            DOM.typingText.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500;
        }

        setTimeout(type, typingSpeed);
    }

    type();
}

// ============================================
// Animated Counters
// ============================================
function animateCounters() {
    const counters = [...DOM.statNumbers, ...DOM.achievementNumbers];

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000;
                const startTime = performance.now();

                function updateCounter(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    const easeOut = 1 - Math.pow(1 - progress, 3);
                    counter.textContent = Math.floor(target * easeOut);

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target + '+';
                    }
                }

                requestAnimationFrame(updateCounter);
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

// ============================================
// Skill Bars Animation
// ============================================
function initSkillBars() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillProgress = entry.target;
                const width = skillProgress.getAttribute('data-width');
                skillProgress.style.width = width + '%';
                observer.unobserve(skillProgress);
            }
        });
    }, { threshold: 0.3 });

    DOM.skillBars.forEach(bar => observer.observe(bar));
}

// ============================================
// Projects
// ============================================
function filterProjects(category) {
    DOM.projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (category === 'all' || cardCategory === category) {
            card.classList.remove('hidden');
            card.style.animation = 'fadeIn 0.5s ease forwards';
        } else {
            card.classList.add('hidden');
        }
    });
}

function searchProjects(query) {
    const searchTerm = query.toLowerCase().trim();
    DOM.projectCards.forEach(card => {
        const title = card.getAttribute('data-title').toLowerCase();
        const description = card.getAttribute('data-description').toLowerCase();
        const tech = card.getAttribute('data-tech').toLowerCase();
        const category = card.getAttribute('data-category').toLowerCase();

        if (title.includes(searchTerm) || description.includes(searchTerm) ||
            tech.includes(searchTerm) || category.includes(searchTerm)) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });
}

function initProjects() {
    // Filter buttons
    DOM.filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            DOM.filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterProjects(btn.getAttribute('data-filter'));
        });
    });

    // Search
    DOM.projectSearch.addEventListener('input', (e) => {
        searchProjects(e.target.value);
        // Reset filter buttons
        DOM.filterBtns.forEach(b => b.classList.remove('active'));
        document.querySelector('[data-filter="all"]').classList.add('active');
    });

    // Project card click for modal
    DOM.projectCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Don't open modal if clicking on action buttons
            if (e.target.closest('.project-btn')) return;
            openProjectModal(card);
        });
    });

    // Modal close
    DOM.modalClose.addEventListener('click', closeProjectModal);
    DOM.modalBackdrop.addEventListener('click', closeProjectModal);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && DOM.projectModal.classList.contains('active')) {
            closeProjectModal();
        }
    });
}

function openProjectModal(card) {
    const title = card.getAttribute('data-title');
    const description = card.getAttribute('data-description');
    const tech = card.getAttribute('data-tech');
    const github = card.getAttribute('data-github');
    const demo = card.getAttribute('data-demo');
    const image = card.querySelector('.project-image').innerHTML;

    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalDescription').textContent = description;
    document.getElementById('modalImage').innerHTML = image;
    document.getElementById('modalGithub').href = github;
    document.getElementById('modalDemo').href = demo;

    const tagsContainer = document.getElementById('modalTags');
    tagsContainer.innerHTML = tech.split(', ').map(t =>
        `<span class="tag">${t}</span>`
    ).join('');

    DOM.projectModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    DOM.projectModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// ============================================
// Testimonials Slider
// ============================================
function initTestimonials() {
    const cards = document.querySelectorAll('.testimonial-card');
    const totalSlides = cards.length;

    // Create dots
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('button');
        dot.classList.add('testimonial-dot');
        if (i === 0) dot.classList.add('active');
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dot.addEventListener('click', () => goToSlide(i));
        DOM.testimonialDots.appendChild(dot);
    }

    // Navigation
    DOM.testimonialPrev.addEventListener('click', () => {
        goToSlide(state.currentTestimonial - 1);
    });

    DOM.testimonialNext.addEventListener('click', () => {
        goToSlide(state.currentTestimonial + 1);
    });

    // Auto slide
    startAutoSlide();

    // Pause on hover
    const wrapper = document.querySelector('.testimonials-wrapper');
    wrapper.addEventListener('mouseenter', stopAutoSlide);
    wrapper.addEventListener('mouseleave', startAutoSlide);

    // Touch support
    let touchStartX = 0;
    wrapper.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
        stopAutoSlide();
    }, { passive: true });

    wrapper.addEventListener('touchend', (e) => {
        const touchEndX = e.changedTouches[0].clientX;
        if (touchStartX - touchEndX > 50) goToSlide(state.currentTestimonial + 1);
        if (touchEndX - touchStartX > 50) goToSlide(state.currentTestimonial - 1);
        startAutoSlide();
    }, { passive: true });
}

function goToSlide(index) {
    const cards = document.querySelectorAll('.testimonial-card');
    const totalSlides = cards.length;

    state.currentTestimonial = ((index % totalSlides) + totalSlides) % totalSlides;

    DOM.testimonialsTrack.style.transform = `translateX(-${state.currentTestimonial * 100}%)`;

    // Update dots
    document.querySelectorAll('.testimonial-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === state.currentTestimonial);
    });
}

function startAutoSlide() {
    stopAutoSlide();
    state.testimonialInterval = setInterval(() => {
        goToSlide(state.currentTestimonial + 1);
    }, 5000);
}

function stopAutoSlide() {
    if (state.testimonialInterval) {
        clearInterval(state.testimonialInterval);
    }
}

// ============================================
// Contact Form
// ============================================
function validateContactForm(e) {
    e.preventDefault();

    const form = e.target;
    const name = form.querySelector('#name');
    const email = form.querySelector('#email');
    const subject = form.querySelector('#subject');
    const message = form.querySelector('#message');
    let isValid = true;

    // Reset errors
    form.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('error');
    });

    // Validate name
    if (name.value.trim().length < 2) {
        name.parentElement.classList.add('error');
        isValid = false;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value)) {
        email.parentElement.classList.add('error');
        isValid = false;
    }

    // Validate subject
    if (subject.value.trim().length < 3) {
        subject.parentElement.classList.add('error');
        isValid = false;
    }

    // Validate message
    if (message.value.trim().length < 10) {
        message.parentElement.classList.add('error');
        isValid = false;
    }

    if (isValid) {
        // Show success message
        const successMsg = form.querySelector('.form-success');
        successMsg.classList.add('show');
        form.reset();

        // Hide success after 5s
        setTimeout(() => {
            successMsg.classList.remove('show');
        }, 5000);
    }
}

function initContactForm() {
    if (DOM.contactForm) {
        DOM.contactForm.addEventListener('submit', validateContactForm);
    }
}

// ============================================
// Scroll Reveal
// ============================================
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    DOM.revealElements.forEach(el => observer.observe(el));
}

// ============================================
// Back to Top
// ============================================
function initBackToTop() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            DOM.backToTop.classList.add('visible');
        } else {
            DOM.backToTop.classList.remove('visible');
        }
    });

    DOM.backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ============================================
// Lazy Loading Images
// ============================================
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    }, { rootMargin: '100px' });

    images.forEach(img => observer.observe(img));
}

// ============================================
// Parallax Effect
// ============================================
function initParallax() {
    const shapes = document.querySelectorAll('.floating-shape');
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        shapes.forEach((shape, i) => {
            const speed = (i + 1) * 0.05;
            shape.style.transform = `translateY(${scrollY * speed}px)`;
        });
    });
}

// ============================================
// Keyboard Navigation
// ============================================
function initKeyboardNav() {
    document.addEventListener('keydown', (e) => {
        // Tab focus visible
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-nav');
        }
    });

    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-nav');
    });
}

// ============================================
// Tilt Effect for Service Cards
// ============================================
function initTiltEffect() {
    const cards = document.querySelectorAll('[data-tilt]');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            if (window.matchMedia('(pointer: fine)').matches) {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
            }
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

// ============================================
// Add CSS animation keyframes dynamically
// ============================================
function addDynamicStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }

        body.keyboard-nav *:focus {
            outline: 2px solid var(--primary) !important;
            outline-offset: 2px !important;
        }
    `;
    document.head.appendChild(style);
}

// ============================================
// Initialize Everything
// ============================================
function init() {
    addDynamicStyles();
    initLoader();
    initTheme();
    initCursor();
    initNavbar();
    initMobileMenu();
    smoothScroll();
    typingEffect();
    initSkillBars();
    initProjects();
    initTestimonials();
    initContactForm();
    initBackToTop();
    initTiltEffect();
    initKeyboardNav();
    lazyLoadImages();
    initParallax();

    // Scroll events
    window.addEventListener('scroll', scrollProgress, { passive: true });
}

// Run on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
