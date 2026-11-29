import { escapeHtml as e } from './security.js';
import { pathFor } from './routing.js';

const NAV_ICONS = {
  home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19v-8.5Z" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/><path d="M9.5 20.5v-5.5h5v5.5" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/></svg>',
  order: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="19.5" r="1.4" fill="currentColor"/><circle cx="17" cy="19.5" r="1.4" fill="currentColor"/><path d="M3.5 5h2.2l2.1 10.2a1.5 1.5 0 0 0 1.5 1.2h7.6a1.5 1.5 0 0 0 1.45-1.1l1.65-6.8H6.5" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.2s-7-4.35-7-9.85A4.15 4.15 0 0 1 9.15 6.2c1.28 0 2.32.62 2.85 1.55.53-.93 1.57-1.55 2.85-1.55A4.15 4.15 0 0 1 19 10.35c0 5.5-7 9.85-7 9.85Z" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/></svg>',
  message: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.2" fill="none" stroke="currentColor" stroke-width="1.65"/><path d="M8.5 12.5c1-1.4 2.3-1.4 3.5 0s2.5 1.4 3.5 0" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"/></svg>',
  history: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.2" fill="none" stroke="currentColor" stroke-width="1.65"/><path d="M9 9.5h6M9 12.5h6M9 15.5h3.8" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"/></svg>',
  bell: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.8 16.5h10.4l-1.1-1.7V11a4.1 4.1 0 1 0-8.2 0v3.8l-1.1 1.7Z" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/><path d="M10.3 18.8a1.9 1.9 0 0 0 3.4 0" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"/></svg>',
  bill: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.2" fill="none" stroke="currentColor" stroke-width="1.65"/><path d="M9 10.5h6M9 13.8h4" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"/></svg>',
  restaurant: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.2" fill="none" stroke="currentColor" stroke-width="1.65"/><path d="M9.5 9.5h5v5h-5z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  drivers: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="9" r="3" fill="none" stroke="currentColor" stroke-width="1.65"/><path d="M5.5 18.5a5.2 5.2 0 0 1 10 0M16.5 11.5h3M18 10v3" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"/></svg>',
  setting: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2.8" fill="none" stroke="currentColor" stroke-width="1.65"/><path d="M12 4.3v2M12 17.7v2M4.3 12h2M17.7 12h2M6.5 6.5l1.4 1.4M16.1 16.1l1.4 1.4M17.5 6.5l-1.4 1.4M7.9 16.1l-1.4 1.4" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"/></svg>',
  chevron: '<svg class="sidebar-nav__chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

export function savoryHexLogoHtml() {
  return `<span class="savory-hex" aria-hidden="true">
    <svg viewBox="0 0 36 36" focusable="false">
      <polygon points="18,2 32,10 32,26 18,34 4,26 4,10" fill="var(--primary, #7ac143)"/>
      <g stroke="#ffffff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path d="M12.5 12.5 23.5 23.5"/>
        <path d="M23.5 12.5 12.5 23.5"/>
        <circle cx="18" cy="10.2" r="1.1" fill="#ffffff" stroke="none"/>
        <circle cx="18" cy="25.8" r="1.1" fill="#ffffff" stroke="none"/>
        <circle cx="10.2" cy="18" r="1.1" fill="#ffffff" stroke="none"/>
        <circle cx="25.8" cy="18" r="1.1" fill="#ffffff" stroke="none"/>
      </g>
    </svg>
  </span>`;
}

export function navigationView(ctx, cmsItems = [], categories = []) {
  const { site, locale, t, path: currentPath } = ctx;
  const homeUrl = pathFor(site, locale, '/');
  const productsUrl = pathFor(site, locale, '/products');
  const postsUrl = pathFor(site, locale, '/posts');
  const searchUrl = pathFor(site, locale, '/search');

  const isMenuRoute = currentPath === '/' || currentPath === '/menu' || currentPath === homeUrl || currentPath === `${homeUrl.replace(/\/$/, '')}/menu`;

  let listMarkup = '';
  if (cmsItems.length) {
    const ids = new Set(cmsItems.map((i) => i.id));
    const iconKeys = ['home', 'order', 'heart', 'message', 'history', 'bell', 'bill', 'restaurant', 'drivers', 'setting'];
    let idx = 0;
    const renderCms = (parent = null, seen = new Set()) => cmsItems.filter((i) => (ids.has(i.parent) ? i.parent : null) === parent).map((i) => {
      if (seen.has(i.id)) return '';
      const next = new Set(seen).add(i.id);
      const children = cmsItems.some((child) => child.parent === i.id);
      const iconSvg = NAV_ICONS[iconKeys[idx++ % iconKeys.length]];
      const active = i.url === currentPath || (isMenuRoute && i.url === homeUrl);
      if (children) {
        return `<li class="sidebar-nav__item sidebar-nav__item--group${active ? ' is-active' : ''}">
          <details${active ? ' open' : ''}>
            <summary class="sidebar-nav__link">${iconSvg}<span>${e(i.label)}</span>${NAV_ICONS.chevron}</summary>
            <ul class="sidebar-nav__sub">${renderCms(i.id, next)}</ul>
          </details>
        </li>`;
      }
      return `<li class="sidebar-nav__item${active ? ' is-active' : ''}">
        <a class="sidebar-nav__link" href="${e(i.url)}"${i.newTab ? ' target="_blank" rel="noopener noreferrer"' : ''}>${iconSvg}<span>${e(i.label)}</span></a>
      </li>`;
    }).join('');
    listMarkup = renderCms();
  } else {
    const catLinks = categories.length
      ? categories.map((cat) => `<li><button type="button" class="sidebar-nav__subbtn" data-category-filter="${e(cat)}">${e(cat)}</button></li>`).join('')
      : `<li><a href="${e(productsUrl)}">${e(t.allCategories)}</a></li>`;

    const defaultItems = [
      { key: 'home', icon: NAV_ICONS.home, label: t.navHome, href: homeUrl, active: false, action: 'reset-filter' },
      { key: 'order', icon: NAV_ICONS.order, label: t.navFoodOrder, href: productsUrl, active: currentPath === productsUrl, action: 'open-cart-or-link' },
      { key: 'fav', icon: NAV_ICONS.heart, label: t.navFavoriteMenu, href: homeUrl, active: isMenuRoute },
      { key: 'msg', icon: NAV_ICONS.message, label: t.navMessage, href: postsUrl, active: currentPath.startsWith('/posts') },
      { key: 'history', icon: NAV_ICONS.history, label: t.navOrderHistory, href: productsUrl, active: false },
      { key: 'notify', icon: NAV_ICONS.bell, label: t.navNotification, href: searchUrl, active: currentPath.startsWith('/search') },
      { key: 'bill', icon: NAV_ICONS.bill, label: t.navBill, href: productsUrl, active: false, action: 'open-cart-or-link' },
    ];

    listMarkup = defaultItems.map((item) => `<li class="sidebar-nav__item${item.active ? ' is-active' : ''}">
      <a class="sidebar-nav__link" href="${e(item.href)}"${item.action ? ` data-nav-action="${e(item.action)}"` : ''}>${item.icon}<span>${e(item.label)}</span></a>
    </li>`).join('') + `
    <li class="sidebar-nav__item sidebar-nav__item--group">
      <details>
        <summary class="sidebar-nav__link">${NAV_ICONS.restaurant}<span>${e(t.navRestaurant)}</span>${NAV_ICONS.chevron}</summary>
        <ul class="sidebar-nav__sub">${catLinks}</ul>
      </details>
    </li>
    <li class="sidebar-nav__item sidebar-nav__item--group">
      <details>
        <summary class="sidebar-nav__link">${NAV_ICONS.drivers}<span>${e(t.navDrivers)}</span>${NAV_ICONS.chevron}</summary>
        <ul class="sidebar-nav__sub">
          <li><span class="sidebar-nav__subnote">${e(t.dineIn)} · ${e(t.takeaway)}</span></li>
        </ul>
      </details>
    </li>
    <li class="sidebar-nav__item">
      <a class="sidebar-nav__link" href="${e(searchUrl)}">${NAV_ICONS.setting}<span>${e(t.navSetting)}</span></a>
    </li>`;
  }

  const languages = site.availableLocales.filter((l) => l !== locale).map((l) => `<a class="sidebar-lang" href="${e(pathFor(site, l))}" hreflang="${e(l)}" lang="${e(l)}">${l === 'fa' ? 'فارسی' : 'EN'}</a>`).join('');

  return `<ul class="sidebar-nav__list">${listMarkup}</ul>${languages ? `<div class="sidebar-langs">${languages}</div>` : ''}`;
}
