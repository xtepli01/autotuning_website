// pages/pages.js — HTML template generators for each virtual page
import { renderUsersSection } from '../components/users_cardlist/users_cardlist.js';

export function homePage() {
    return `
    <section class="hero">
      <div class="hero__bg">
        <div class="hero__grid"></div>
        <div class="hero__glow"></div>
      </div>
      <div class="hero__content">
        <div class="hero__eyebrow">
          <span class="dot"></span>
          <span>Performance Engineering</span>
        </div>
        <h1 class="hero__title">
          <span class="line">Auto</span>
          <span class="line accent">Tuning</span>
          <span class="line">Performance</span>
        </h1>
        <p class="hero__sub">
          Precision-engineered power upgrades for vehicles that demand more.
          We push every component beyond factory limits.
        </p>
        <div class="hero__actions">
          <a href="/contact" data-link class="btn btn--primary">
            <span>Get a Quote</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
          <a href="/about" data-link class="btn btn--ghost">About Us</a>
        </div>
      </div>
      <div class="hero__stats">
        <div class="stat">
          <span class="stat__num" data-count="340">0</span>
          <span class="stat__label">HP Gains Avg.</span>
        </div>
        <div class="stat">
          <span class="stat__num" data-count="1400">0</span>
          <span class="stat__label">Builds Done</span>
        </div>
        <div class="stat">
          <span class="stat__num" data-count="12">0</span>
          <span class="stat__label">Years Racing</span>
        </div>
      </div>
    </section>

    <section class="services">
      <div class="container">
        <h2 class="section-title">What We Do</h2>
        <div class="services__grid" role="list">
          ${[
        { icon: '⚡', title: 'ECU Remapping', desc: 'Custom dyno-tuned maps for maximum torque curve and power output without compromising reliability.' },
        { icon: '🔧', title: 'Engine Builds', desc: 'Forged internals, big bore kits, head work — built to handle serious boost pressure.' },
        { icon: '💨', title: 'Turbo Systems', desc: 'Hybrid turbos, full turbo kits, manifold fabrication. We spec, source and install.' },
        { icon: '🏎️', title: 'Suspension & Chassis', desc: 'Corner-weight setup, coilover installs, alignment for track or street performance.' },
        { icon: '🛞', title: 'Brake Upgrades', desc: 'Big brake kits, braided lines, and pad compounds matched to your driving style.' },
        { icon: '📊', title: 'Dyno Testing', desc: 'In-house 4WD rolling road dyno. Every build is measured, not guessed.' },
    ].map(s => `
            <div class="service-card" role="listitem">
              <div class="service-card__icon" aria-hidden="true">${s.icon}</div>
              <h3>${s.title}</h3>
              <p>${s.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="cta-banner">
      <div class="container">
        <div class="cta-banner__inner">
          <h2>Ready to Unlock Your Engine's True Potential?</h2>
          <a href="/contact" data-link class="btn btn--primary">
            <span>Start Your Build</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  `;
}

export function aboutPage() {
    return `
    <section class="page-hero">
      <div class="container">
        <div class="page-hero__eyebrow">
          <span class="dot"></span>
          <span>About ATP</span>
        </div>
        <h1 class="page-hero__title">Built by Enthusiasts.<br><span class="accent">Trusted by Racers.</span></h1>
        <p class="page-hero__sub">Founded in 2012, Auto Tuning Performance began in a two-bay garage with a single dyno and a relentless pursuit of horsepower. Today we're one of the region's most respected performance houses.</p>
      </div>
    </section>

    <section class="about-story">
      <div class="container">
        <div class="about-story__grid">
          <div class="about-story__text">
            <h2>Our Philosophy</h2>
            <p>We believe performance tuning is equal parts science and craft. Every car is different — different history, different driver, different purpose. We never apply cookie-cutter maps or generic parts. Every build starts with a deep diagnostic session and ends on the dyno.</p>
            <p>Our team of 11 engineers holds OEM certifications across 6 major platforms and has collectively built over 1,400 vehicles ranging from weekend track toys to full-time motorsport competitors.</p>
          </div>
          <div class="about-story__numbers">
            <div class="big-stat">
              <span class="big-stat__num">1400+</span>
              <span class="big-stat__label">Vehicles Built</span>
            </div>
            <div class="big-stat">
              <span class="big-stat__num">12 Yrs</span>
              <span class="big-stat__label">In Business</span>
            </div>
            <div class="big-stat">
              <span class="big-stat__num">11</span>
              <span class="big-stat__label">Engineers</span>
            </div>
            <div class="big-stat">
              <span class="big-stat__num">4WD</span>
              <span class="big-stat__label">Dyno In-House</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="team">
      <div class="container">
        <h2 class="section-title">The Team</h2>
        <div class="team__grid">
          ${[
        { name: 'Marcus Dreyden', role: 'Head Tuner & Founder', spec: 'EFI Systems, Forced Induction' },
        { name: 'Lena Voigt', role: 'Engine Build Lead', spec: 'Forged Builds, Head Work' },
        { name: 'Tomáš Kral', role: 'Chassis & Suspension', spec: 'Track Setup, Alignment' },
        { name: 'Sara Park', role: 'Dyno Operator', spec: 'Data Analysis, ECU Mapping' },
    ].map((m, i) => `
            <div class="team-card">
              <div class="team-card__avatar" style="--hue:${200 + i * 30}">
                <span>${m.name.split(' ').map(n => n[0]).join('')}</span>
              </div>
              <h3>${m.name}</h3>
              <span class="team-card__role">${m.role}</span>
              <span class="team-card__spec">${m.spec}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="values">
      <div class="container">
        <h2 class="section-title">Why ATP</h2>
        <div class="values__grid">
          ${[
        { t: 'Zero Guesswork', d: 'Every tune is verified on the dyno. Power numbers are real, not estimated.' },
        { t: 'Platform Expertise', d: 'We specialize deeply rather than spreading thin. We know our platforms inside out.' },
        { t: 'Race Proven', d: 'Our builds compete and win at national level. Track record speaks louder than spec sheets.' },
        { t: 'Transparency', d: 'Before and after dyno sheets included on every remap. No surprises, no spin.' },
    ].map(v => `
            <div class="value-card">
              <div class="value-card__bar"></div>
              <h3>${v.t}</h3>
              <p>${v.d}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

export function usersPage(usersState = {}) {
    return `
    <section class="page-hero">
      <div class="container">
        <div class="page-hero__eyebrow"><span class="dot"></span><span>DummyJSON API</span></div>
        <h1 class="page-hero__title">User<br><span class="accent">Cards.</span></h1>
        <p class="page-hero__sub">Cards of the Team Tuning describe personal info. Read what you want and make your tuning order!</p>
      </div>
    </section>

    ${renderUsersSection(usersState)}
  `;
}

export function contactPage(formData = {}) {
    const services = ['ECU Remapping', 'Engine Build', 'Turbo System', 'Suspension Setup', 'Brake Upgrade', 'Dyno Session', 'Other'];

    if (formData.submitted) {
        return `
      <section class="page-hero">
        <div class="container">
          <div class="page-hero__eyebrow"><span class="dot"></span><span>Message Sent</span></div>
          <h1 class="page-hero__title">We'll Be In<br><span class="accent">Touch Soon.</span></h1>
          <p class="page-hero__sub">Thanks, ${formData.name || 'there'}! We typically respond within 24 hours. Check your inbox at <strong>${formData.email || 'the address provided'}</strong>.</p>
          <button id="reset-form" class="btn btn--primary" style="margin-top:2rem">
            <span>Send Another Message</span>
          </button>
        </div>
      </section>
    `;
    }

    return `
    <section class="page-hero">
      <div class="container">
        <div class="page-hero__eyebrow"><span class="dot"></span><span>Get In Touch</span></div>
        <h1 class="page-hero__title">Let's Talk<br><span class="accent">Performance.</span></h1>
        <p class="page-hero__sub">Tell us about your car and goals. We'll come back with a plan.</p>
      </div>
    </section>

    <section class="contact-section">
      <div class="container">
        <div class="contact-layout">
          <form class="contact-form" id="contact-form" novalidate aria-label="Contact form">
            <fieldset>
              <legend class="sr-only">Contact Form Fields</legend>
              <div class="form-row">
                <div class="form-group">
                  <label for="name">Full Name <span aria-label="required">*</span></label>
                  <input type="text" id="name" name="name" placeholder="Marcus Dreyden"
                    value="${formData.name || ''}" required autocomplete="name" aria-required="true" />
                  <span class="form-error" id="name-error" role="alert"></span>
                </div>
                <div class="form-group">
                  <label for="email">Email <span aria-label="required">*</span></label>
                  <input type="email" id="email" name="email" placeholder="you@example.com"
                    value="${formData.email || ''}" required autocomplete="email" aria-required="true" />
                  <span class="form-error" id="email-error" role="alert"></span>
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label for="phone">Phone</label>
                  <input type="tel" id="phone" name="phone" placeholder="+1 555 000 0000"
                    value="${formData.phone || ''}" autocomplete="tel" />
                </div>
                <div class="form-group">
                  <label for="service">Service Interested In <span aria-label="required">*</span></label>
                  <select id="service" name="service" required aria-required="true">
                    <option value="" disabled ${!formData.service ? 'selected' : ''}>Select a service…</option>
                    ${services.map(s => `<option value="${s}" ${formData.service === s ? 'selected' : ''}>${s}</option>`).join('')}
                  </select>
                  <span class="form-error" id="service-error" role="alert"></span>
                </div>
              </div>
              <div class="form-group form-group--full">
                <label for="message">Your Message <span aria-label="required">*</span></label>
                <textarea id="message" name="message" rows="5"
                  placeholder="Describe your car, current mods, and what you're looking to achieve…"
                  required aria-required="true">${formData.message || ''}</textarea>
                <span class="form-error" id="message-error" role="alert"></span>
              </div>
            </fieldset>
            <div class="form-actions">
              <button type="submit" class="btn btn--primary btn--submit" id="submit-btn">
                <span class="btn-text">Send Message</span>
                <span class="btn-spinner hidden">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="spin" aria-hidden="true">
                    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                  </svg>
                </span>
              </button>
            </div>
            ${formData.error ? `<p class="form-global-error" role="alert">${formData.error}</p>` : ''}
          </form>

          <div class="contact-info">
            <div class="info-card">
              <div class="info-icon" aria-hidden="true">📍</div>
              <div>
                <h4>Workshop</h4>
                <p>14 Industrial Drive<br>Eastside Tech Park, Unit 7</p>
              </div>
            </div>
            <div class="info-card">
              <div class="info-icon" aria-hidden="true">🕐</div>
              <div>
                <h4>Hours</h4>
                <p>Mon–Fri: 8am – 6pm<br>Sat: 9am – 3pm</p>
              </div>
            </div>
            <div class="info-card">
              <div class="info-icon" aria-hidden="true">📞</div>
              <div>
                <h4>Phone</h4>
                <p>+1 (555) 340-7790</p>
              </div>
            </div>
            <div class="info-card">
              <div class="info-icon" aria-hidden="true">✉️</div>
              <div>
                <h4>Email</h4>
                <p>builds@atp-performance.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
