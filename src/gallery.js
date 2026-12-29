import { STORE_CONFIG } from './data/store.js';
import { GALLERY_PHOTOS } from './data/gallery.js';

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, val] of Object.entries(attrs)) {
    if (key === 'className') {
      node.className = val;
    } else if (key === 'dataset') {
      for (const [dk, dv] of Object.entries(val)) node.dataset[dk] = dv;
    } else if (
      key.startsWith('aria-') ||
      ['type', 'href', 'target', 'rel', 'src', 'alt', 'loading', 'referrerpolicy', 'decoding', 'id'].includes(key)
    ) {
      node.setAttribute(key, String(val));
    }
  }
  for (const child of Array.isArray(children) ? children : [children]) {
    if (child == null) continue;
    node.append(typeof child === 'string' ? document.createTextNode(child) : child);
  }
  return node;
}

/**
 * Shared lightbox controller usable on both index.html preview and gallery.html
 */
export function createLightboxController(photos) {
  const dialog = document.getElementById('lightbox-dialog');
  const img = document.getElementById('lightbox-img');
  const counter = document.getElementById('lightbox-counter');
  const caption = document.getElementById('lightbox-caption');
  const openRaw = document.getElementById('lightbox-open-raw');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  if (!dialog || !img || !photos.length) return { openAt: () => {} };

  let currentIdx = 0;

  function render() {
    const item = photos[currentIdx];
    img.src = item.fullSrc || item.src;
    img.alt = item.alt || `Momin E-bike and Batteries store photo ${currentIdx + 1}`;
    img.setAttribute('referrerpolicy', 'no-referrer');
    if (counter) counter.textContent = `${currentIdx + 1} / ${photos.length}`;
    if (caption) caption.textContent = item.label || `Store Photo ${currentIdx + 1}`;
    if (openRaw) openRaw.href = item.fullSrc || item.src;
  }

  function step(delta) {
    currentIdx = (currentIdx + delta + photos.length) % photos.length;
    render();
  }

  prevBtn?.addEventListener('click', () => step(-1));
  nextBtn?.addEventListener('click', () => step(1));

  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    }
  });

  dialog.addEventListener('close', () => {
    dialog.returnValue = '';
  });

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = outside(e);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e)) dialog.close();
    });
  }

  return {
    openAt(idx) {
      currentIdx = Math.max(0, Math.min(photos.length - 1, idx));
      render();
      dialog.showModal();
    },
  };
}

/**
 * Render gallery tiles into a container element
 */
export function renderGalleryGrid(container, photos, openAt) {
  if (!container) return;
  container.replaceChildren(
    ...photos.map((photo, idx) => {
      const btn = el(
        'button',
        {
          type: 'button',
          className: 'gallery-tile',
          'aria-label': `View photo ${idx + 1} of ${photos.length} full size`,
        },
        [
          el('img', {
            src: photo.src,
            alt: photo.alt || `Momin E-bike and Batteries photo ${idx + 1}`,
            loading: idx < 6 ? 'eager' : 'lazy',
            decoding: 'async',
            referrerpolicy: 'no-referrer',
          }),
          el('span', { className: 'gallery-tile-index', 'aria-hidden': 'true' }, String(idx + 1).padStart(2, '0')),
        ]
      );
      btn.addEventListener('click', () => openAt(idx));
      return btn;
    })
  );
}

/* Auto-boot standalone gallery.html */
if (document.body.dataset.page === 'gallery') {
  document.title = `Gallery — ${STORE_CONFIG.fullName}`;

  document.querySelectorAll('[data-bind]').forEach((node) => {
    const key = node.dataset.bind;
    if (STORE_CONFIG[key]) node.textContent = STORE_CONFIG[key];
  });

  ['header-maps-link', 'gallery-maps-link', 'drawer-maps-link', 'footer-maps-link'].forEach((id) => {
    const a = document.getElementById(id);
    if (a) a.href = STORE_CONFIG.mapsUrl;
  });

  const yearEl = document.getElementById('copyright-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const countEl = document.getElementById('gallery-count');
  if (countEl) {
    countEl.textContent = `${GALLERY_PHOTOS.length} Photo${GALLERY_PHOTOS.length === 1 ? '' : 's'}`;
  }

  const footerAddr = document.getElementById('footer-address');
  if (footerAddr) {
    const nodes = [];
    STORE_CONFIG.addressLines.forEach((line, idx) => {
      nodes.push(document.createTextNode(line));
      if (idx < STORE_CONFIG.addressLines.length - 1) nodes.push(el('br'));
    });
    footerAddr.replaceChildren(...nodes);
  }

  const footerPhone = document.getElementById('footer-phone-link');
  if (footerPhone && STORE_CONFIG.phoneHref) {
    footerPhone.href = `tel:${STORE_CONFIG.phoneHref}`;
    footerPhone.textContent = STORE_CONFIG.phoneDisplay;
  }

  const footerWa = document.getElementById('footer-wa-link');
  if (footerWa && STORE_CONFIG.whatsappNumber) {
    const msg = encodeURIComponent(`Hello ${STORE_CONFIG.fullName}, I saw your gallery and have an enquiry.`);
    footerWa.href = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${msg}`;
  }

  const lightbox = createLightboxController(GALLERY_PHOTOS);
  renderGalleryGrid(document.getElementById('full-gallery-grid'), GALLERY_PHOTOS, lightbox.openAt);

  // Mobile drawer
  const mobileDrawer = document.getElementById('mobile-nav-drawer');
  const menuBtn = document.getElementById('mobile-menu-open');
  menuBtn?.addEventListener('click', () => {
    mobileDrawer?.showModal();
    menuBtn.setAttribute('aria-expanded', 'true');
  });
  mobileDrawer?.addEventListener('close', () => {
    mobileDrawer.returnValue = '';
    menuBtn?.setAttribute('aria-expanded', 'false');
  });
  if (mobileDrawer && !('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e) => {
      const r = mobileDrawer.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    mobileDrawer.addEventListener('pointerdown', (e) => (pressedOutside = outside(e)));
    mobileDrawer.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e)) mobileDrawer.close();
    });
  }
  document.querySelectorAll('[data-drawer-link]').forEach((a) => {
    a.addEventListener('click', () => mobileDrawer?.open && mobileDrawer.close());
  });

  // Scroll header fallback
  const header = document.getElementById('site-header');
  if (header && !CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)')) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
}
