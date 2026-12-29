import {
  STORE_CONFIG,
  PARTNER_BRANDS,
  BIKES,
  BATTERY_GROUPS,
  WORKFLOW_STEPS,
  SERVICE_PACKAGES,
  FAQS,
} from './data/store.js';
import { GALLERY_PHOTOS } from './data/gallery.js';
import { createLightboxController, renderGalleryGrid } from './gallery.js';

/**
 * Helper to create an element cleanly with attributes and children.
 */
function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, val] of Object.entries(attrs)) {
    if (key === 'className') {
      node.className = val;
    } else if (key === 'dataset') {
      for (const [dk, dv] of Object.entries(val)) {
        node.dataset[dk] = dv;
      }
    } else if (key.startsWith('aria-') || key === 'role' || key === 'type' || key === 'href' || key === 'target' || key === 'rel' || key === 'src' || key === 'alt' || key === 'loading' || key === 'width' || key === 'height' || key === 'name' || key === 'value' || key === 'id' || key === 'tabindex') {
      node.setAttribute(key, String(val));
    } else if (val === true) {
      node.setAttribute(key, '');
    }
  }
  for (const child of Array.isArray(children) ? children : [children]) {
    if (child == null) continue;
    node.append(typeof child === 'string' ? document.createTextNode(child) : child);
  }
  return node;
}

/**
 * State
 */
let activeCategory = 'all';
let activeBrandFilter = null;
let activeBatteryId = BATTERY_GROUPS[0].id;

/**
 * 1. Hydrate static text bindings from STORE_CONFIG
 */
function hydrateStoreBindings() {
  document.title = `${STORE_CONFIG.fullName} — E-Bikes, Two-Wheelers, Batteries & Service`;

  document.querySelectorAll('[data-bind]').forEach((node) => {
    const key = node.dataset.bind;
    if (STORE_CONFIG[key]) {
      node.textContent = STORE_CONFIG[key];
    }
  });

  // Update Google Maps & Call / WhatsApp links from single source of truth
  const mapLinks = ['hero-maps-link', 'visit-maps-link', 'footer-maps-link', 'drawer-maps-link'];
  mapLinks.forEach((id) => {
    const link = document.getElementById(id);
    if (link) link.href = STORE_CONFIG.mapsUrl;
  });

  const callLink = document.getElementById('visit-call-link');
  if (callLink) {
    if (STORE_CONFIG.phoneHref) {
      callLink.href = `tel:${STORE_CONFIG.phoneHref}`;
    } else {
      callLink.hidden = true;
    }
  }

  const waLink = document.getElementById('visit-wa-link');
  if (waLink) {
    if (STORE_CONFIG.whatsappNumber) {
      const msg = encodeURIComponent(`Hello ${STORE_CONFIG.fullName}, I would like details about your e-bikes / two-wheelers / batteries / service.`);
      waLink.href = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${msg}`;
    } else {
      waLink.hidden = true;
    }
  }

  const yearEl = document.getElementById('copyright-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Hero metrics
  const metricsEl = document.getElementById('hero-metrics');
  if (metricsEl) {
    metricsEl.replaceChildren(
      ...STORE_CONFIG.metrics.map((m) =>
        el('div', { className: 'metric-item' }, [
          el('dt', {}, m.label),
          el('dd', {}, m.value),
        ])
      )
    );
  }

  // Contact list
  const contactList = document.getElementById('contact-list');
  if (contactList) {
    const addressNodes = [];
    STORE_CONFIG.addressLines.forEach((line, idx) => {
      addressNodes.push(document.createTextNode(line));
      if (idx < STORE_CONFIG.addressLines.length - 1) addressNodes.push(el('br'));
    });

    const hoursNodes = STORE_CONFIG.hours.map((h) =>
      el('div', {}, [el('strong', {}, `${h.days}: `), h.time])
    );

    const phoneNode = STORE_CONFIG.phoneHref
      ? el('a', { href: `tel:${STORE_CONFIG.phoneHref}` }, STORE_CONFIG.phoneDisplay)
      : document.createTextNode(STORE_CONFIG.phoneDisplay);

    contactList.replaceChildren(
      el('div', { className: 'contact-item' }, [
        el('dt', {}, 'Showroom Address'),
        el('dd', {}, addressNodes),
      ]),
      el('div', { className: 'contact-item' }, [
        el('dt', {}, 'Phone & WhatsApp'),
        el('dd', {}, [phoneNode]),
      ]),
      el('div', { className: 'contact-item' }, [
        el('dt', {}, 'Opening Hours'),
        el('dd', {}, hoursNodes),
      ]),
      el('div', { className: 'contact-item' }, [
        el('dt', {}, 'Divisions'),
        el('dd', {}, 'E-Bikes & Two-Wheelers · Bike & CPU/UPS Batteries · Partner-Brand Repairs'),
      ])
    );
  }

  // Footer address & contact links
  const footerAddr = document.getElementById('footer-address');
  if (footerAddr) {
    const parts = [];
    STORE_CONFIG.addressLines.forEach((line, idx) => {
      parts.push(document.createTextNode(line));
      if (idx < STORE_CONFIG.addressLines.length - 1) parts.push(el('br'));
    });
    footerAddr.replaceChildren(...parts);
  }

  const footerPhone = document.getElementById('footer-phone-link');
  if (footerPhone && STORE_CONFIG.phoneHref) {
    footerPhone.href = `tel:${STORE_CONFIG.phoneHref}`;
    footerPhone.textContent = STORE_CONFIG.phoneDisplay;
  }

  const footerWa = document.getElementById('footer-wa-link');
  if (footerWa && STORE_CONFIG.whatsappNumber) {
    const msg = encodeURIComponent(`Hello ${STORE_CONFIG.fullName}, I have an enquiry about e-bikes, batteries, or service.`);
    footerWa.href = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${msg}`;
  }
}

/**
 * 2. Partner brands strip + selects
 */
function renderPartnerBrands() {
  const list = document.getElementById('partner-brands-list');
  if (list) {
    list.replaceChildren(
      ...PARTNER_BRANDS.map((brand) => {
        const btn = el(
          'button',
          {
            type: 'button',
            className: 'brand-chip-btn',
            'aria-pressed': String(activeBrandFilter === brand.id),
            dataset: { brandFilter: brand.id },
          },
          [el('strong', {}, brand.name), el('span', {}, brand.specialty)]
        );
        btn.addEventListener('click', () => {
          activeBrandFilter = activeBrandFilter === brand.id ? null : brand.id;
          activeCategory = 'all';
          syncCategoryTabs();
          renderPartnerBrands();
          renderBikes();
          document.getElementById('lineup')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        return el('li', {}, [btn]);
      })
    );
  }

  // Populate eligibility dropdown
  const eligSelect = document.getElementById('eligibility-brand-select');
  if (eligSelect && eligSelect.options.length === 1) {
    PARTNER_BRANDS.forEach((b) => {
      eligSelect.append(el('option', { value: b.id }, `${b.name} (Sold Here)`));
    });
    eligSelect.append(el('option', { value: 'other' }, 'Another Brand (Not Sold Here)'));
  }

  // Populate enquiry brand dropdown
  const enqSelect = document.getElementById('enquiry-brand');
  if (enqSelect && enqSelect.options.length === 0) {
    PARTNER_BRANDS.forEach((b) => {
      enqSelect.append(el('option', { value: b.name }, b.name));
    });
    enqSelect.append(el('option', { value: 'Battery / Non-Bike Query' }, 'CPU / UPS / Other Battery Query'));
    enqSelect.append(el('option', { value: 'Other Brand' }, 'Other Bike Brand (Battery Only)'));
  }
}

/**
 * 3. Two-Wheeler Lineup Cards & Filters
 */
function syncCategoryTabs() {
  document.querySelectorAll('#bike-filter-tabs .filter-tab').forEach((tab) => {
    const selected = tab.dataset.filter === activeCategory && !activeBrandFilter;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected || (activeBrandFilter && tab.dataset.filter === 'all') ? 0 : -1;
  });
}

function renderBikes() {
  const grid = document.getElementById('bike-grid');
  const status = document.getElementById('lineup-status');
  if (!grid) return;

  const filtered = BIKES.filter((bike) => {
    if (activeBrandFilter) return bike.brandId === activeBrandFilter;
    if (activeCategory !== 'all') return bike.category === activeCategory;
    return true;
  });

  grid.replaceChildren(
    ...filtered.map((bike) => {
      const specsBtn = el(
        'button',
        { type: 'button', className: 'btn btn-outline-dark btn-sm' },
        'View Specifications'
      );
      specsBtn.addEventListener('click', () => openBikeDialog(bike));

      const enquireBtn = el(
        'button',
        { type: 'button', className: 'btn btn-primary btn-sm' },
        'Enquire Now'
      );
      enquireBtn.addEventListener('click', () =>
        openEnquiryDialog('bike', bike.brandName, `Interested in ${bike.brandName} ${bike.name} (${bike.priceLabel}).`)
      );

      return el('article', { className: 'bike-card' }, [
        el('div', { className: 'bike-card-media' }, [
          el('img', {
            src: bike.image,
            alt: bike.imageAlt,
            width: 1152,
            height: 864,
            loading: 'lazy',
          }),
        ]),
        el('div', { className: 'bike-card-body' }, [
          el('div', { className: 'bike-card-top' }, [
            el('div', {}, [
              el('span', { className: 'mono-tag' }, `${bike.brandName} · ${bike.categoryLabel}`),
              el('h3', { className: 'bike-card-title' }, bike.name),
            ]),
            el('div', { className: 'bike-price' }, [
              el('strong', {}, bike.priceLabel),
              el('span', {}, bike.priceNote),
            ]),
          ]),
          el('p', { className: 'bike-subtitle' }, bike.subtitle),
          el(
            'ul',
            { className: 'bike-specs-row' },
            bike.highlights.map((h) => el('li', {}, h))
          ),
          el('div', { className: 'bike-card-actions' }, [specsBtn, enquireBtn]),
        ]),
      ]);
    })
  );

  if (status) {
    const label = activeBrandFilter
      ? PARTNER_BRANDS.find((b) => b.id === activeBrandFilter)?.name || 'selected brand'
      : activeCategory === 'all'
        ? 'all categories'
        : activeCategory;
    status.textContent = `Showing ${filtered.length} model${filtered.length === 1 ? '' : 's'} for ${label}.`;
  }
}

function initBikeFilterTabs() {
  const tabs = Array.from(document.querySelectorAll('#bike-filter-tabs .filter-tab'));
  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      activeBrandFilter = null;
      activeCategory = tab.dataset.filter;
      renderPartnerBrands();
      syncCategoryTabs();
      renderBikes();
    });
    tab.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const next = tabs[(idx + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
      next.focus();
      next.click();
    });
  });
}

/**
 * 4. Batteries Interactive Tabs
 */
function renderBatteries() {
  const tabList = document.getElementById('battery-tabs');
  const panel = document.getElementById('battery-panel');
  if (!tabList || !panel) return;

  tabList.replaceChildren(
    ...BATTERY_GROUPS.map((group, idx) => {
      const selected = group.id === activeBatteryId;
      const btn = el(
        'button',
        {
          type: 'button',
          className: 'battery-tab',
          role: 'tab',
          id: `bat-tab-${group.id}`,
          'aria-selected': String(selected),
          'aria-controls': 'battery-panel',
          tabindex: selected ? 0 : -1,
        },
        group.label
      );
      btn.addEventListener('click', () => {
        activeBatteryId = group.id;
        renderBatteries();
      });
      btn.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const nextIdx = (idx + (e.key === 'ArrowRight' ? 1 : -1) + BATTERY_GROUPS.length) % BATTERY_GROUPS.length;
        activeBatteryId = BATTERY_GROUPS[nextIdx].id;
        renderBatteries();
        document.getElementById(`bat-tab-${activeBatteryId}`)?.focus();
      });
      return btn;
    })
  );

  const current = BATTERY_GROUPS.find((g) => g.id === activeBatteryId) || BATTERY_GROUPS[0];
  panel.setAttribute('aria-labelledby', `bat-tab-${current.id}`);

  const tbody = el(
    'tbody',
    {},
    current.specs.map((row) =>
      el('tr', {}, [
        el('td', {}, row.name),
        el('td', {}, row.fit),
        el('td', {}, row.warranty),
      ])
    )
  );

  panel.replaceChildren(
    el('h3', { className: 'battery-panel-headline' }, current.headline),
    el('p', { className: 'battery-panel-summary' }, current.summary),
    el('table', { className: 'battery-spec-table' }, [
      el('thead', {}, [
        el('tr', {}, [
          el('th', { scope: 'col' }, 'Capacity / Series'),
          el('th', { scope: 'col' }, 'Ideal Application'),
          el('th', { scope: 'col' }, 'Warranty'),
        ]),
      ]),
      tbody,
    ]),
    el(
      'ul',
      { className: 'battery-perks' },
      current.perks.map((p) => el('li', {}, p))
    )
  );
}

/**
 * 5. Service Workflow, Packages & FAQ
 */
function renderWorkshopAndFaq() {
  const wfGrid = document.getElementById('workflow-grid');
  if (wfGrid) {
    wfGrid.replaceChildren(
      ...WORKFLOW_STEPS.map((s) =>
        el('li', { className: 'workflow-step' }, [
          el('span', { className: 'workflow-num' }, `STEP ${s.step}`),
          el('h3', {}, s.title),
          el('p', {}, s.desc),
        ])
      )
    );
  }

  const pkgGrid = document.getElementById('packages-grid');
  if (pkgGrid) {
    pkgGrid.replaceChildren(
      ...SERVICE_PACKAGES.map((pkg) =>
        el('article', { className: 'package-card' }, [
          el('div', { className: 'package-meta' }, [
            el('span', {}, pkg.turnaround),
            el('span', {}, 'OEM Only'),
          ]),
          el('h4', {}, pkg.name),
          el('p', {}, pkg.includes),
          el('div', { className: 'package-price' }, pkg.price),
        ])
      )
    );
  }

  const faqList = document.getElementById('faq-list');
  if (faqList) {
    faqList.replaceChildren(
      ...FAQS.map((item, idx) =>
        el('details', { className: 'faq-item', name: 'faq', open: idx === 0 }, [
          el('summary', {}, item.q),
          el('p', { className: 'faq-answer' }, item.a),
        ])
      )
    );
  }
}

/**
 * 6. Repair Eligibility Checker
 */
function initEligibilityChecker() {
  const select = document.getElementById('eligibility-brand-select');
  const result = document.getElementById('eligibility-result');
  if (!select || !result) return;

  select.addEventListener('change', () => {
    const val = select.value;
    result.className = 'eligibility-result';
    if (!val) {
      result.textContent = '';
      return;
    }

    const match = PARTNER_BRANDS.find((b) => b.id === val);
    if (match) {
      result.classList.add('is-ok');
      const bookLink = el(
        'button',
        { type: 'button', className: 'inline-action-link' },
        'Book slot →'
      );
      bookLink.addEventListener('click', () => openEnquiryDialog('service', match.name, ''));
      result.replaceChildren(
        document.createTextNode(`✓ Yes — ${match.name} bikes are serviced in-house with genuine parts.`),
        bookLink
      );
    } else {
      result.classList.add('is-outside');
      result.textContent = '✕ Outside repair scope: we only repair partner brands we sell. Battery checks & replacements are available for all bikes & CPU/UPS units.';
    }
  });
}

/**
 * 7. Native Modal Dialogs & Light-Dismiss Fallback
 */
const bikeDialog = document.getElementById('bike-detail-dialog');
const enquiryDialog = document.getElementById('enquiry-dialog');
const mobileDrawer = document.getElementById('mobile-nav-drawer');

function openBikeDialog(bike) {
  if (!bikeDialog) return;
  document.getElementById('bike-dialog-brand').textContent = `${bike.brandName} · ${bike.categoryLabel}`;
  document.getElementById('bike-dialog-title').textContent = bike.name;

  const leftCol = el('div', {}, [
    el('img', {
      src: bike.image,
      alt: bike.imageAlt,
      width: 1152,
      height: 864,
      className: 'bike-modal-img',
    }),
    el('div', { className: 'bike-modal-price-box' }, [
      el('strong', {}, bike.priceLabel),
      el('span', {}, `${bike.priceNote} · Exact on-road quote confirmed in store`),
    ]),
  ]);

  const enquireBtn = el(
    'button',
    { type: 'button', className: 'btn btn-primary btn-block' },
    `Enquire / Test Ride ${bike.name}`
  );
  enquireBtn.addEventListener('click', () => {
    bikeDialog.close();
    openEnquiryDialog('bike', bike.brandName, `Requesting on-road quote and test ride for ${bike.brandName} ${bike.name}.`);
  });

  const rightCol = el('div', {}, [
    el(
      'dl',
      { className: 'spec-dl' },
      bike.specs.map((s) =>
        el('div', { className: 'spec-dl-row' }, [
          el('dt', {}, s.label),
          el('dd', {}, s.value),
        ])
      )
    ),
    el('div', { className: 'bike-modal-cta-wrap' }, [enquireBtn]),
  ]);

  document.getElementById('bike-dialog-content').replaceChildren(leftCol, rightCol);
  bikeDialog.showModal();
}

function openEnquiryDialog(type = 'service', brand = '', notes = '') {
  if (!enquiryDialog) return;
  const typeSelect = document.getElementById('enquiry-type');
  const brandSelect = document.getElementById('enquiry-brand');
  const notesInput = document.getElementById('enquiry-notes');
  const feedback = document.getElementById('enquiry-feedback');

  if (typeSelect) typeSelect.value = type;
  if (brandSelect && brand) brandSelect.value = brand;
  if (notesInput && notes) notesInput.value = notes;
  if (feedback) {
    feedback.textContent = '';
    feedback.className = 'form-feedback';
  }
  updateBrandHint();
  enquiryDialog.showModal();
}

function updateBrandHint() {
  const typeSelect = document.getElementById('enquiry-type');
  const hint = document.getElementById('brand-policy-hint');
  if (!typeSelect || !hint) return;
  if (typeSelect.value === 'service') {
    hint.textContent = 'Repair bays accept partner companies sold at our showroom only.';
  } else if (typeSelect.value === 'battery') {
    hint.textContent = 'Bikes, scooters, desktop CPU UPS & inverter batteries available for all brands.';
  } else {
    hint.textContent = 'Select a showroom brand for current stock & ready-delivery colors.';
  }
}

function initDialogs() {
  // Always clear stale returnValue on close per modern HTML dialog guidance
  [bikeDialog, enquiryDialog, mobileDrawer].forEach((dlg) => {
    if (!dlg) return;
    dlg.addEventListener('close', () => {
      dlg.returnValue = '';
      if (dlg === mobileDrawer) {
        document.getElementById('mobile-menu-open')?.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Fallback for browsers without <dialog closedby="any"> (e.g. Safari)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = outside(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && outside(e, dialog)) dialog.close();
      });
    });
  }

  // Cancel button closes enquiry dialog cleanly without nested forms
  document.getElementById('enquiry-cancel-btn')?.addEventListener('click', () => {
    enquiryDialog?.close();
  });

  // Open Enquiry triggers
  document.querySelectorAll('[data-open-enquiry]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.hasAttribute('data-drawer-close') && mobileDrawer?.open) {
        mobileDrawer.close();
      }
      openEnquiryDialog(btn.dataset.openEnquiry || 'service');
    });
  });

  // Mobile Menu Drawer triggers
  const menuBtn = document.getElementById('mobile-menu-open');
  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', () => {
      mobileDrawer.showModal();
      menuBtn.setAttribute('aria-expanded', 'true');
    });
  }
  document.querySelectorAll('[data-drawer-link]').forEach((link) => {
    link.addEventListener('click', () => {
      if (mobileDrawer?.open) mobileDrawer.close();
    });
  });

  // Enquiry Form handling
  const typeSelect = document.getElementById('enquiry-type');
  typeSelect?.addEventListener('change', updateBrandHint);

  const form = document.getElementById('enquiry-form');
  const feedback = document.getElementById('enquiry-feedback');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const type = String(data.get('enquiryType') || 'service');
    const brand = String(data.get('brand') || '');
    const notes = String(data.get('notes') || '').trim();

    if (!name || phone.replace(/\D/g, '').length < 8) {
      feedback.className = 'form-feedback is-error';
      feedback.textContent = '⚠ Please enter your name and a valid phone/WhatsApp number.';
      return;
    }

    if (type === 'service' && brand === 'Other Brand') {
      feedback.className = 'form-feedback is-error';
      feedback.textContent = '⚠ Our workshop repairs only the partner brands we sell. Choose "Battery Enquiry" if you need a replacement battery.';
      return;
    }

    const typeLabels = {
      service: 'Two-Wheeler Service Slot',
      bike: 'New Bike / Scooter Enquiry',
      battery: 'Battery Enquiry (Bike / CPU / UPS)',
    };
    const msg = [
      `Hello ${STORE_CONFIG.fullName},`,
      `Request: ${typeLabels[type] || type}`,
      brand ? `Brand/Category: ${brand}` : null,
      `Name: ${name}`,
      `Phone: ${phone}`,
      notes ? `Details: ${notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    feedback.className = 'form-feedback is-success';
    if (STORE_CONFIG.whatsappNumber) {
      const waHref = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
      feedback.replaceChildren(
        document.createTextNode('✓ Enquiry ready! Tap below to send it straight to the showroom WhatsApp desk: '),
        el('a', { href: waHref, target: '_blank', rel: 'noopener noreferrer', className: 'wa-ready-link' }, 'Open WhatsApp Message →')
      );
    } else {
      feedback.replaceChildren(
        document.createTextNode('✓ Enquiry note prepared! Add the store WhatsApp number in src/data/store.js to enable direct WhatsApp chat, or '),
        el('a', { href: STORE_CONFIG.mapsUrl, target: '_blank', rel: 'noopener noreferrer', className: 'wa-ready-link' }, 'Open Momin E-bike and Batteries on Google Maps →')
      );
    }
  });
}

/**
 * 8. Progressive Enhancement Fallbacks for Scroll-Driven Animations
 */
function initScrollFallbacks() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.getElementById('site-header');

  if (header && !CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)')) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 60);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (
    !prefersReduced &&
    !CSS.supports('(animation-timeline: view()) and (animation-range: entry)')
  ) {
    const els = document.querySelectorAll('.scroll-reveal');
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      els.forEach((node) => obs.observe(node));
    }
  }
}

/* Home Gallery Preview */
function initHomeGallery() {
  const grid = document.getElementById('home-gallery-grid');
  const viewAllBtn = document.getElementById('gallery-view-all-btn');
  if (!grid || !GALLERY_PHOTOS.length) return;
  const preview = GALLERY_PHOTOS.slice(0, 6);
  const lightbox = createLightboxController(GALLERY_PHOTOS);
  renderGalleryGrid(grid, preview, lightbox.openAt);
  if (viewAllBtn) {
    viewAllBtn.textContent = `View All ${GALLERY_PHOTOS.length} Photos →`;
  }
}

/* Boot */
hydrateStoreBindings();
renderPartnerBrands();
initBikeFilterTabs();
renderBikes();
renderBatteries();
renderWorkshopAndFaq();
initEligibilityChecker();
initDialogs();
initHomeGallery();
initScrollFallbacks();
