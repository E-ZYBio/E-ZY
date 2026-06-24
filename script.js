const content = window.EZY_BIO_CONTENT;

const icons = {
  instagram: `
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="igGradient" x1="9" x2="41" y1="43" y2="6" gradientUnits="userSpaceOnUse">
          <stop stop-color="#ffdc80"/>
          <stop offset=".28" stop-color="#fcaf45"/>
          <stop offset=".55" stop-color="#e1306c"/>
          <stop offset=".8" stop-color="#833ab4"/>
          <stop offset="1" stop-color="#405de6"/>
        </linearGradient>
      </defs>
      <rect width="40" height="40" x="4" y="4" rx="11" fill="url(#igGradient)"/>
      <rect width="23" height="23" x="12.5" y="12.5" rx="7" fill="none" stroke="#fff" stroke-width="3"/>
      <circle cx="24" cy="24" r="6.2" fill="none" stroke="#fff" stroke-width="3"/>
      <circle cx="32" cy="16" r="2.1" fill="#fff"/>
    </svg>`,
  tiktok: `
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <rect width="40" height="40" x="4" y="4" rx="9" fill="#080808"/>
      <path d="M28.5 12.5c.9 5.4 3.8 8.4 8.5 8.8v6.2c-2.8-.1-5.4-.9-7.8-2.5v9.5c0 6-4.5 10.5-10.8 10.5-5.7 0-9.7-3.6-9.7-8.9 0-5.2 4.2-9.1 10-9.1.8 0 1.5.1 2.2.3v6.3a5.4 5.4 0 0 0-2-.4c-2.2 0-3.7 1.1-3.7 2.9 0 1.7 1.4 2.8 3.3 2.8 2.1 0 3.4-1.2 3.4-3.7V12.5h6.6Z" fill="#25f4ee"/>
      <path d="M30.2 12.5c.9 5.4 3.8 8.4 8.5 8.8v5.2c-2.8-.1-5.4-.9-7.8-2.5v9.5c0 6-4.5 10.5-10.8 10.5-4.5 0-7.9-2.2-9.2-5.8 1.7 1.5 3.9 2.3 6.5 2.3 6.3 0 10.8-4.5 10.8-10.5v-9.5c2.4 1.6 5 2.4 7.8 2.5v-.8c-4.7-.4-7.6-3.4-8.5-8.8h2.7Z" fill="#fe2c55"/>
      <path d="M26.6 12.5c.9 5.4 3.8 8.4 8.5 8.8v4.8c-2.8-.1-5.4-.9-7.8-2.5v9.5c0 6-4.5 10.5-10.8 10.5-5.7 0-9.7-3.6-9.7-8.9 0-5.2 4.2-9.1 10-9.1.8 0 1.5.1 2.2.3v5.5a5.4 5.4 0 0 0-2-.4c-2.2 0-3.7 1.1-3.7 2.9 0 1.7 1.4 2.8 3.3 2.8 2.1 0 3.4-1.2 3.4-3.7V12.5h6.6Z" fill="#fff"/>
    </svg>`,
  youtube: `
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path d="M43.3 15.3a5.4 5.4 0 0 0-3.8-3.8C36.1 10.6 24 10.6 24 10.6s-12.1 0-15.5.9a5.4 5.4 0 0 0-3.8 3.8c-.9 3.4-.9 8.7-.9 8.7s0 5.3.9 8.7a5.4 5.4 0 0 0 3.8 3.8c3.4.9 15.5.9 15.5.9s12.1 0 15.5-.9a5.4 5.4 0 0 0 3.8-3.8c.9-3.4.9-8.7.9-8.7s0-5.3-.9-8.7Z" fill="#ff0033"/>
      <path d="m20.2 30.1 10.2-6.1-10.2-6.1v12.2Z" fill="#fff"/>
    </svg>`,
  spotify: `
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="20" fill="#1ed760"/>
      <path d="M15 18.5c6.3-1.9 14.6-1.1 20 2" fill="none" stroke="#111" stroke-linecap="round" stroke-width="3.3"/>
      <path d="M16.2 24c5.4-1.5 12.2-.9 16.6 1.5" fill="none" stroke="#111" stroke-linecap="round" stroke-width="2.8"/>
      <path d="M17.5 29.2c4.1-1 9.2-.5 12.5 1.4" fill="none" stroke="#111" stroke-linecap="round" stroke-width="2.5"/>
    </svg>`,
  appleMusic: `
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="appleMusicGradient" x1="11" x2="37" y1="42" y2="7" gradientUnits="userSpaceOnUse">
          <stop stop-color="#fa233b"/>
          <stop offset=".45" stop-color="#fb5c74"/>
          <stop offset="1" stop-color="#a221ff"/>
        </linearGradient>
      </defs>
      <rect width="40" height="40" x="4" y="4" rx="9" fill="url(#appleMusicGradient)"/>
      <path d="M32.8 12.5v21.4c0 3.2-2.3 5.4-5.6 5.4-2.8 0-4.8-1.6-4.8-3.9 0-2.4 2.1-4 5.1-4 .8 0 1.5.1 2.1.4V19l-12.5 2.3v15.1c0 3.1-2.3 5.3-5.5 5.3-2.8 0-4.8-1.6-4.8-3.9s2.1-4 5-4c.8 0 1.5.1 2.1.4V17.7c0-1.3.7-2.1 2-2.4l15.4-3c1.5-.3 2.5.5 2.5 2.2Z" fill="#fff"/>
    </svg>`
};

function icon(name) {
  return `<span class="brand-icon brand-icon-${name}">${icons[name] || ""}</span>`;
}

function externalAttrs(label) {
  return `target="_blank" rel="noopener noreferrer" aria-label="${label} oeffnen"`;
}

function renderArtist() {
  document.getElementById("artistName").textContent = content.artist.name;
  document.getElementById("artistKicker").textContent = content.artist.kicker;
  document.getElementById("artistTagline").textContent = content.artist.tagline;
  document.getElementById("artistPhoto").src = content.artist.photo;
}

function renderSocialLinks() {
  const target = document.getElementById("socialLinks");
  target.innerHTML = content.socialLinks.map((item) => `
    <a class="social-card social-card-${item.icon}" href="${item.url}" ${externalAttrs(item.label)}>
      ${icon(item.icon)}
      <span>${item.label}</span>
    </a>
  `).join("");
}

function renderReleases() {
  const target = document.getElementById("releaseList");
  target.innerHTML = content.releases.map((release) => `
    <article class="release-card">
      <a class="release-main" href="${release.primaryUrl}" ${externalAttrs(release.title)}>
        <img src="${release.cover}" alt="${release.title} Cover" loading="lazy">
        <span class="release-copy">
          <strong>${release.title}</strong>
          <span>${release.subtitle}</span>
        </span>
      </a>
      <div class="release-actions" aria-label="${release.title} Plattformlinks">
        ${release.links.map((link) => `
          <a class="mini-platform mini-platform-${link.icon}" href="${link.url}" ${externalAttrs(`${release.title} auf ${link.label}`)}>
            ${icon(link.icon)}
            <span>${link.label}</span>
          </a>
        `).join("")}
      </div>
    </article>
  `).join("");
}

function renderPlatforms() {
  const target = document.getElementById("platformLinks");
  target.innerHTML = content.platformLinks.map((item) => `
    <a class="platform-card platform-card-${item.icon}" href="${item.url}" ${externalAttrs(item.label)}>
      ${icon(item.icon)}
      <span>${item.label}</span>
    </a>
  `).join("");
}

renderArtist();
renderSocialLinks();
renderReleases();
renderPlatforms();
