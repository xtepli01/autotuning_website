// main.js — application entry point

import { getUsers } from './services/api.js';
import { homePage, aboutPage, usersPage, contactPage } from './pages/pages.js';
import { initRouter } from './router.js';
import { state, subscribe, setState } from './store/state.js';

// Page renderers
const pageRenderers = {
    home: homePage,
    about: aboutPage,
    users: usersPage,
    contact: contactPage,
};

let usersRequestController = null;

// Render the current page
function renderPage(pageName) {
    const mainContent = document.getElementById('main-content');
    if (!mainContent) return;

    // Add exit animation
    mainContent.classList.add('page-exit');

    // Wait for animation, then render new content (reduced to 50ms for instant response)
    setTimeout(() => {
        const renderer = pageRenderers[pageName] || pageRenderers.home;
        // Pass contact form state to contact page renderer
        const content = pageName === 'contact'
            ? renderer(state.contactForm)
            : renderer(state[pageName]);
        mainContent.innerHTML = content;

        // Update page title and meta
        updatePageMeta(pageName);

        // Update active nav link
        updateActiveNav(pageName);

        // Add enter animation
        mainContent.classList.remove('page-exit');
        mainContent.classList.add('page-enter');

        // Initialize page-specific functionality
        initPageFeatures(pageName);

        // Remove enter class after animation
        setTimeout(() => {
            mainContent.classList.remove('page-enter');
        }, 200);
    }, 50);
}

function updatePageMeta(pageName) {
    const titles = {
        home: 'Auto Tuning Performance',
        about: 'About Us - Auto Tuning Performance',
        users: 'Users - Auto Tuning Performance',
        contact: 'Contact - Auto Tuning Performance',
    };

    const descriptions = {
        home: 'Precision-engineered power upgrades for vehicles that demand more.',
        about: 'Learn about our expertise in auto tuning and performance engineering.',
        users: 'Meet the users loaded from the DummyJSON API.',
        contact: 'Get in touch for custom tuning solutions and performance upgrades.',
    };

    document.title = titles[pageName] || titles.home;

    // Update meta description if it exists
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
        metaDesc.setAttribute('content', descriptions[pageName] || descriptions.home);
    }

    // Update data-page attribute for CSS targeting
    document.documentElement.setAttribute('data-page', pageName);
}

function updateActiveNav(pageName) {
    const pageToHref = {
        home: '/home',
        about: '/about',
        users: '/users',
        contact: '/contact',
    };

    // Remove active class from all nav links
    document.querySelectorAll('.nav__link').forEach(link => {
        link.classList.remove('active');
    });

    // Add active class to current page link
    const currentLink = document.querySelector(`[href="${pageToHref[pageName] || '/home'}"]`);
    if (currentLink) {
        currentLink.classList.add('active');
    }
}

function initPageFeatures(pageName) {
    if (pageName === 'home') {
        initHomeFeatures();
    } else if (pageName === 'users') {
        initUsersPage();
    } else if (pageName === 'contact') {
        initContactFeatures();
    }
}

async function initUsersPage() {
    if (state.users.loaded || state.users.loading) return;

    if (usersRequestController) {
        usersRequestController.abort();
    }

    usersRequestController = new AbortController();
    setState({
        users: {
            loading: true,
            error: null,
        },
    });

    renderPage('users');

    try {
        const users = await getUsers({
            limit: 12,
            signal: usersRequestController.signal,
        });

        setState({
            users: {
                items: users,
                loading: false,
                loaded: true,
                error: null,
            },
        });
    } catch (error) {
        if (error.name === 'AbortError') return;

        setState({
            users: {
                loading: false,
                loaded: false,
                error: error.message || 'Unable to load users. Please try again later.',
            },
        });
    } finally {
        usersRequestController = null;
    }

    if (state.currentPage === 'users') {
        renderPage('users');
    }
}

function initHomeFeatures() {
    // Animate counters
    const counters = document.querySelectorAll('[data-count]');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        animateCounter(counter, target);
    });
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 60; // 60 frames for smooth animation
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16); // ~60fps
}

function initContactFeatures() {
    const form = document.getElementById('contact-form');
    const resetBtn = document.getElementById('reset-form');

    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            // Reset form state
            setState({ contactForm: {
                name: '', email: '', phone: '', service: '', message: '',
                submitted: false, error: null
            }});
            renderPage('contact');
        });
    }
}

function handleFormSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const formData = {
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        phone: form.phone.value.trim(),
        service: form.service.value,
        message: form.message.value.trim(),
    };

    // Clear all errors
    form.querySelectorAll('.form-error').forEach(el => el.textContent = '');
    form.querySelectorAll('.input-error').forEach(el => el.classList.remove('input-error'));

    // Validate
    const errors = {};
    if (!formData.name) errors.name = 'Name is required';
    if (!formData.email) {
        errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        errors.email = 'Valid email required';
    }
    if (!formData.service) errors.service = 'Please select a service';
    if (!formData.message) errors.message = 'Message is required';

    if (Object.keys(errors).length > 0) {
        Object.entries(errors).forEach(([field, msg]) => {
            const error = document.getElementById(`${field}-error`);
            const input = document.getElementById(field);
            if (error) error.textContent = msg;
            if (input) input.classList.add('input-error');
        });
        return;
    }

    // Simulate form submission
    const submitBtn = document.getElementById('submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnSpinner = submitBtn.querySelector('.btn-spinner');

    submitBtn.disabled = true;
    btnText.classList.add('hidden');
    btnSpinner.classList.remove('hidden');

    // Simulate network delay
    setTimeout(() => {
        submitBtn.disabled = false;
        btnText.classList.remove('hidden');
        btnSpinner.classList.add('hidden');

        // Update state with submitted form
        setState({ 
            contactForm: {
                ...formData,
                submitted: true,
                error: null
            }
        });

        renderPage('contact');
    }, 1200);
}

// Initialize the application
function init() {
    // Subscribe to state changes to re-render on page changes
    subscribe((newState, prevState) => {
        if (newState.currentPage !== prevState.currentPage) {
            renderPage(newState.currentPage);
        }
    });

    // Initialize router (this will set the initial page in state)
    initRouter();

    // Initialize mobile menu toggle
    initMobileMenu();

    // Render initial page
    renderPage(state.currentPage);
}

function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.getElementById('nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            menuToggle.setAttribute('aria-expanded', isOpen);
        });

        // Close menu when clicking outside or on a link
        document.addEventListener('click', (e) => {
            if (!menuToggle.contains(e.target) && !navLinks.contains(e.target)) {
                navLinks.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });

        // Close menu when clicking on a nav link
        navLinks.addEventListener('click', (e) => {
            if (e.target.classList.contains('nav__link') || e.target.classList.contains('nav__cta')) {
                navLinks.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }
}

// Start the app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
