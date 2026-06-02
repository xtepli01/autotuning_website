// store/state.js — centralized application state (moved into store/)

export const state = {
    currentPage: 'home',
    contactForm: {
        name: '',
        email: '',
        phone: '',
        service: '',
        message: '',
        submitted: false,
        error: null,
    },
    users: {
        items: [],
        loading: false,
        loaded: false,
        error: null,
    },
    ui: {
        menuOpen: false,
        pageTransitioning: false,
    },
};

const subscribers = [];

export function subscribe(fn) {
    subscribers.push(fn);
}

export function setState(partial) {
    const prev = JSON.parse(JSON.stringify(state));

    // Deep merge top-level keys
    for (const key in partial) {
        if (
            typeof partial[key] === 'object' &&
            !Array.isArray(partial[key]) &&
            partial[key] !== null &&
            typeof state[key] === 'object'
        ) {
            Object.assign(state[key], partial[key]);
        } else {
            state[key] = partial[key];
        }
    }

    const next = JSON.stringify(state);
    if (JSON.stringify(prev) !== next) {
        subscribers.forEach((fn) => fn(state, prev));
    }
}

export function getFormData() {
    return { ...state.contactForm };
}

export function updateFormField(field, value) {
    setState({ contactForm: { [field]: value } });
}

export function resetForm() {
    setState({
        contactForm: {
            name: '',
            email: '',
            phone: '',
            service: '',
            message: '',
            submitted: false,
            error: null,
        },
    });
}
