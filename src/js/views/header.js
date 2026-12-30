import { esc } from '../dom.js';
import { icon } from '../icons.js';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'analysis', label: 'Analysis' },
  { id: 'probable', label: 'Probable' },
  { id: 'plan', label: 'Study Plan' },
  { id: 'tests', label: 'Tests' },
];

export function renderHeader({ activeTab, mobileMenuOpen }) {
  const desktopButtons = NAV_ITEMS.map((item) => {
    const active = activeTab === item.id;
    return `
      <button type="button" class="nav-btn ${active ? 'active' : ''}" data-action="nav" data-tab="${esc(item.id)}" ${active ? 'aria-current="page"' : ''}>
        ${esc(item.label)}
      </button>
    `;
  }).join('');

  const mobileButtons = NAV_ITEMS.map((item) => {
    const active = activeTab === item.id;
    return `
      <button type="button" class="mobile-nav-item ${active ? 'active' : ''}" data-action="nav" data-tab="${esc(item.id)}">
        <span>${esc(item.label)}</span>
        ${active ? '<span class="text-xs text-blue">Active</span>' : ''}
      </button>
    `;
  }).join('');

  return `
    <header class="site-header">
      <div class="container header-inner">
        <button type="button" class="brand-btn" data-action="nav" data-tab="overview">
          <span class="brand-mark">GT</span>
          <span class="brand-text">
            <span class="brand-name">GanitTRE</span>
            <span class="brand-sub">TRE 4.0 · Class 9–10 Maths</span>
          </span>
        </button>

        <nav aria-label="Primary navigation" class="desktop-nav">${desktopButtons}</nav>

        <div class="header-actions">
          <button type="button" class="btn btn-primary" data-action="start-quick-mock">
            ${icon('play', 'icon icon-sm')}
            <span>Start Mock</span>
          </button>
          <button type="button" class="mobile-menu-btn" data-action="toggle-mobile-menu" aria-label="${mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}" aria-expanded="${mobileMenuOpen ? 'true' : 'false'}">
            ${icon(mobileMenuOpen ? 'x' : 'menu', 'icon')}
          </button>
        </div>
      </div>
      <nav aria-label="Mobile navigation" class="mobile-nav ${mobileMenuOpen ? '' : 'hidden'}">
        ${mobileButtons}
      </nav>
    </header>
  `;
}
