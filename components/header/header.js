// components/header/header.js — header with navbar and menu-toggle
import { renderNavigation } from '../navigation/navigation.js';

export function renderHeader() {
    return `
      <header class="site-header">
        <nav class="navbar" role="navigation" aria-label="Main navigation">
            <a href="/home" data-link class="navbar__logo">
                <span>ATP</span> Performance
            </a>

            <button class="menu-toggle" id="menu-toggle" aria-label="Toggle menu" aria-expanded="false">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="3" y1="6" x2="21" y2="6"/>
                    <line x1="3" y1="12" x2="21" y2="12"/>
                    <line x1="3" y1="18" x2="21" y2="18"/>
                </svg>
            </button>

            ${renderNavigation()}
        </nav>
      </header>
    `;
}
