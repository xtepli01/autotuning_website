// components/footer/footer.js — presentational footer component
export function renderFooter() {
    return `
    <footer class="footer">
        <p>&copy; 2024 Auto Tuning Performance. All rights reserved. &nbsp;|&nbsp;
            <a href="/about" data-link>About Us</a> &nbsp;|&nbsp;
            <a href="/users" data-link>Users</a> &nbsp;|&nbsp;
            <a href="/contact" data-link>Contact</a>
        </p>
    </footer>
    `;
}
