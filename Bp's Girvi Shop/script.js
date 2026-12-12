/* ==========================================================================
   Bp's Girvi Shop — Pure JavaScript Interactions
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderAndDrawer();
  initRates();
  initActiveNav();
  initOpenStatusBadge();
  initCollateralFilters();
  initAssetQuickSelect();
  initInquiryForm();
  initFaqAccordion();
  initCopyPhone();
  initInteractiveMap();
  initScrollReveal();
  initCurrentYear();
});

function initHeaderAndDrawer() {
  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  window.addEventListener(
    'scroll',
    () => {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    },
    { passive: true }
  );

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isExpanded));
      mobileDrawer.hidden = isExpanded;
    });

    const closeDrawer = () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileDrawer.hidden = true;
    };

    mobileDrawer.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeDrawer));

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeDrawer();
    });

    window.matchMedia('(min-width: 1141px)').addEventListener('change', (event) => {
      if (event.matches) closeDrawer();
    });
  }
}

function initActiveNav() {
  const links = document.querySelectorAll('.nav__link');
  const sections = document.querySelectorAll('main > section[id]');
  if (!links.length || !sections.length || !('IntersectionObserver' in window)) return;

  // A thin band near the middle of the screen decides the current section
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          link.classList.toggle('is-current', link.getAttribute('href') === `#${entry.target.id}`);
        });
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}

function initOpenStatusBadge() {
  const badge = document.getElementById('openStatusBadge');
  if (!badge) return;

  // Compute current time in IST (Asia/Kolkata) so hours match Yeshwanthpur store hours
  try {
    const now = new Date();
    const istHour = Number(
      new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kolkata',
        hour: 'numeric',
        hour12: false,
      }).format(now)
    );
    const isOpen = istHour >= 10 && istHour < 20;
    badge.textContent = isOpen ? 'Open Now · Until 8:00 PM' : 'Opens Daily 10:00 AM';
    badge.classList.toggle('is-closed', !isOpen);
  } catch {
    badge.textContent = 'Open Mon–Sun · 10 AM – 8 PM';
  }
}

function initCollateralFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const assetCards = document.querySelectorAll('.asset-card');
  if (!filterButtons.length || !assetCards.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      assetCards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.group === filter;
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });
}

function initAssetQuickSelect() {
  const buttons = document.querySelectorAll('[data-select-asset]');
  const assetSelect = document.getElementById('assetCategory');
  const inquirySection = document.getElementById('inquiry');
  const nameInput = document.getElementById('customerName');

  if (!buttons.length || !assetSelect || !inquirySection) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetAsset = btn.dataset.selectAsset;
      if (targetAsset) {
        assetSelect.value = targetAsset;
      }
      inquirySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => {
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 450);
    });
  });
}

function initInquiryForm() {
  const form = document.getElementById('inquiryForm');
  const feedback = document.getElementById('formFeedback');
  if (!form || !feedback) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('customerName').value.trim();
    const phone = document.getElementById('customerPhone').value.trim();
    const serviceType = document.getElementById('serviceType').value;
    const assetCategory = document.getElementById('assetCategory').value;
    const notes = document.getElementById('assetNotes').value.trim();

    if (!name || phone.replace(/\D/g, '').length < 10) {
      feedback.textContent = 'Please enter your name and a valid 10-digit phone number.';
      feedback.className = 'form-feedback is-error';
      return;
    }

    const messageLines = [
      `Hello Bp's Girvi Shop,`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service: ${serviceType}`,
      `Category: ${assetCategory}`,
    ];
    if (notes) {
      messageLines.push(`Details: ${notes}`);
    }

    const whatsappUrl = `https://wa.me/919886997363?text=${encodeURIComponent(messageLines.join('\n'))}`;

    feedback.textContent = 'Opening WhatsApp with your inquiry details...';
    feedback.className = 'form-feedback is-success';
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  });
}

function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!trigger || !answer) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      faqItems.forEach((other) => {
        other.classList.remove('is-open');
        const otherBtn = other.querySelector('.faq-question');
        const otherAns = other.querySelector('.faq-answer');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        if (otherAns) otherAns.hidden = true;
      });

      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        answer.hidden = false;
      }
    });
  });
}

function initCopyPhone() {
  const copyBtn = document.getElementById('copyPhoneBtn');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', async () => {
    const phoneText = '+91 9886997363';
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(phoneText);
      } else {
        const tempInput = document.createElement('input');
        tempInput.value = phoneText;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      showToast('Phone number +91 9886997363 copied!');
    } catch {
      showToast('Call or text us at +91 9886997363');
    }
  });
}

function initInteractiveMap() {
  const loadMapBtn = document.getElementById('loadMapBtn');
  const mapCard = document.getElementById('mapCard');
  if (!loadMapBtn || !mapCard) return;

  loadMapBtn.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.title = "Bp Girvi's Store Location Map — S.C Road, Yeshwanthpur, Bangalore 560054";
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    iframe.src =
      'https://maps.google.com/maps?q=S.C%20Road%20Yeshwanthpur%20Bangalore%20560054&t=&z=15&ie=UTF8&iwloc=&output=embed';
    mapCard.innerHTML = '';
    mapCard.appendChild(iframe);
  });
}

function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  if (!('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  reveals.forEach((el) => observer.observe(el));
}

function initCurrentYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

// Published Google Sheet with columns: Item, Rate, Unit (plus an "Updated" row)
const RATES_CSV_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vTGvK-XrQDstVPT85ZAZNOf8NuEYW-VEzE_yBifDoFshbK3T_94O4bU6-8Ze5PXL-4vd3yNekI0HaRh/pub?gid=0&single=true&output=csv';

function parseCsv(text) {
  return text
    .trim()
    .split(/\r?\n/)
    .map((line) =>
      // Split on commas that are outside quotes, then strip the quotes
      line.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/).map((cell) => cell.trim().replace(/^"|"$/g, '').replace(/""/g, '"'))
    );
}

async function initRates() {
  const section = document.getElementById('rates');
  const list = document.getElementById('ratesList');
  const updated = document.getElementById('ratesUpdated');
  if (!section || !list || !updated) return;

  try {
    const response = await fetch(RATES_CSV_URL, { cache: 'no-store' });
    if (!response.ok) throw new Error('Sheet returned ' + response.status);

    const [header, ...rows] = parseCsv(await response.text());
    // Find columns by heading, so extra columns (such as serial numbers) do not matter
    const columns = ['item', 'rate', 'unit'].map((key) => header.findIndex((cell) => cell.toLowerCase() === key));

    rows.forEach((cells) => {
        const [item, rate, unit] = columns.map((index) => cells[index] ?? '');
        if (!item || !rate) return;
        if (item.toLowerCase() === 'updated') {
          updated.textContent = `Updated: ${rate}`;
          return;
        }
        const amount = Number(rate.replace(/[₹,\s]/g, ''));
        const row = document.createElement('li');
        const name = document.createElement('span');
        const value = document.createElement('strong');
        const per = document.createElement('small');
        name.textContent = item;
        value.textContent = Number.isFinite(amount) ? `₹${amount.toLocaleString('en-IN')}` : rate;
        per.textContent = unit;
        row.append(name, value, per);
        list.appendChild(row);
      });

    section.hidden = !list.children.length;
    if (section.hidden) console.warn('Rates: the sheet loaded but no row has both an Item and a Rate.');
  } catch (error) {
    console.warn('Rates could not load:', error);
    // Sheet unreachable: the section stays hidden rather than showing stale or empty rates
  }
}
