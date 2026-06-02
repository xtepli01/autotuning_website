// components/user_card/user_card.js — presentational, reusable user card
export function renderUserCard(user) {
    const fullName = `${user.firstName} ${user.lastName}`;
    const location = [user.address?.city, user.address?.state].filter(Boolean).join(', ');

    return `
      <article class="user-card">
        <img class="user-card__avatar" src="${user.image}" alt="${fullName}" loading="lazy" />
        <div class="user-card__body">
          <span class="user-card__badge">${user.company?.department || 'Team'}</span>
          <h3>${fullName}</h3>
          <p class="user-card__role">${user.company?.title || 'User'}</p>
          <dl class="user-card__meta">
            <div>
              <dt>Email</dt>
              <dd>${user.email}</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>${user.phone}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>${location || 'Not provided'}</dd>
            </div>
          </dl>
        </div>
      </article>
    `;
}
