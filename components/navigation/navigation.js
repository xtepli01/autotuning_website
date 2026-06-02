// components/navigation/navigation.js — nav links only
export function renderNavigation() {
    return `
    <ul class="nav__links" id="nav-links" role="list">
        <li><a href="/home" data-link class="nav__link active">Home</a></li>
        <li><a href="/about" data-link class="nav__link">About Us</a></li>
        <li><a href="/users" data-link class="nav__link">Users</a></li>
        <li><a href="/contact" data-link class="nav__link">Contact</a></li>
        <li><a href="/contact" data-link class="nav__cta">Get a Quote</a></li>
    </ul>
    `;
}
