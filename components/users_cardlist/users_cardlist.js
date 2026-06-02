// components/users_cardlist/users_cardlist.js — container-ish: renders users section based on state
import { renderUserCard } from '../user_card/user_card.js';

export function renderUsersSection(usersState = {}) {
    const users = usersState.items || [];
    const loading = Boolean(usersState.loading);
    const error = usersState.error;

    return `
    <section class="users-section">
      <div class="container">
        ${loading ? `
          <div class="api-state" role="status" aria-live="polite">
            <span class="api-state__spinner"></span>
            <span>Loading users...</span>
          </div>
        ` : ''}

        ${error ? `
          <div class="api-state api-state--error" role="alert">
            <strong>Request failed.</strong>
            <span>${error}</span>
          </div>
        ` : ''}

        ${!loading && !error ? `
          <div class="users-grid">
            ${users.map(renderUserCard).join('')}
          </div>
        ` : ''}
      </div>
    </section>
  `;
}
