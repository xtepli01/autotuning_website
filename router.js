// router.js — client-side routing via History API

import { state, setState } from './store/state.js';

const routes = {
    '/': 'home',
    '/home': 'home',
    '/about': 'about',
    '/users': 'users',
    '/contact': 'contact',
};

function resolve(path) {
    const normalized = path.replace(/\/+$|^\s+|\s+$/g, '') || '/';
    return routes[normalized] || 'home';
}

export function navigate(path) {
    if (!path || typeof path !== 'string') return;

    const destination = resolve(path);
    if (state.currentPage === destination) return;

    history.pushState({ page: destination, path }, '', path);
    setState({ currentPage: destination });
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function initRouter() {
    // Handle browser back/forward
    window.addEventListener('popstate', (e) => {
        const page = e.state?.page || resolve(window.location.pathname);
        setState({ currentPage: page });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Intercept all internal <a> clicks
    document.addEventListener('click', (e) => {
        const link = e.target.closest('[data-link]');
        if (!link) return;
        e.preventDefault();
        const href = link.getAttribute('href');
        navigate(href);
    });

    // Initial route on page load
    const initialPage = resolve(window.location.pathname);
    history.replaceState({ page: initialPage, path: window.location.pathname }, '', window.location.pathname);
    setState({ currentPage: initialPage });
}
