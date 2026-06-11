/* ═══════════════════════════════════════════════
   THE URBAN ESCAPE — MAIN JAVASCRIPT
   ═══════════════════════════════════════════════ */

/* ──────────────────────────────────────────────
   1. AOS — Animate On Scroll
   ────────────────────────────────────────────── */
AOS.init({
  duration: 800,
  easing: 'ease-out-quart',
  once: true,
  offset: 60,
});

/* ──────────────────────────────────────────────
   2. Sticky Header — Scroll-based background
   ────────────────────────────────────────────── */
const header = document.getElementById('header');

function handleHeaderScroll() {
  if (window.scrollY > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', handleHeaderScroll, { passive: true });
handleHeaderScroll(); // run once on load

/* ──────────────────────────────────────────────
   3. Mobile Navigation — Hamburger Menu
   ────────────────────────────────────────────── */
const hamburger   = document.getElementById('hamburger');
const navLinks    = document.getElementById('navLinks');
const navLinkEls  = navLinks.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

// Close nav on link click
navLinkEls.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Close on click outside
document.addEventListener('click', (e) => {
  if (navLinks.classList.contains('open') &&
      !navLinks.contains(e.target) &&
      !hamburger.contains(e.target)) {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  }
});

/* ──────────────────────────────────────────────
   4. Flatpickr — Date Pickers
   ────────────────────────────────────────────── */
const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);

const dayAfter = new Date();
dayAfter.setDate(dayAfter.getDate() + 2);

// Hero booking widget
const checkinPicker = flatpickr('#checkin', {
  minDate: 'today',
  dateFormat: 'D, d M Y',
  defaultDate: tomorrow,
  disableMobile: true,
  onChange: function(selectedDates) {
    const nextDay = new Date(selectedDates[0]);
    nextDay.setDate(nextDay.getDate() + 1);
    checkoutPicker.set('minDate', nextDay);
    if (checkoutPicker.selectedDates[0] <= selectedDates[0]) {
      checkoutPicker.setDate(nextDay);
    }
  }
});

const checkoutPicker = flatpickr('#checkout', {
  minDate: tomorrow,
  dateFormat: 'D, d M Y',
  defaultDate: dayAfter,
  disableMobile: true,
});

// Contact form date pickers
if (document.getElementById('fCheckin')) {
  const fCheckinPicker = flatpickr('#fCheckin', {
    minDate: 'today',
    dateFormat: 'D, d M Y',
    disableMobile: true,
    onChange: function(selectedDates) {
      const nextDay = new Date(selectedDates[0]);
      nextDay.setDate(nextDay.getDate() + 1);
      fCheckoutPicker.set('minDate', nextDay);
    }
  });

  const fCheckoutPicker = flatpickr('#fCheckout', {
    minDate: tomorrow,
    dateFormat: 'D, d M Y',
    disableMobile: true,
  });
}

/* ──────────────────────────────────────────────
   5. Booking Search Button
   ────────────────────────────────────────────── */
const bookingSearchBtn = document.getElementById('bookingSearchBtn');
if (bookingSearchBtn) {
  bookingSearchBtn.addEventListener('click', () => {
    const checkin  = document.getElementById('checkin').value;
    const checkout = document.getElementById('checkout').value;
    const guests   = document.getElementById('guests').value;
    const room     = document.getElementById('roomtype').value;

    if (!checkin || !checkout) {
      showToast('Please select both check-in and check-out dates.', 'warning');
      return;
    }

    // Scroll to rooms section
    document.getElementById('rooms').scrollIntoView({ behavior: 'smooth' });

    setTimeout(() => {
      showToast(`Showing availability for ${guests} · ${room} · ${checkin} → ${checkout}`, 'success');
    }, 700);
  });
}

/* ──────────────────────────────────────────────
   6. Gallery Lightbox
   ────────────────────────────────────────────── */
const galleryImages = [
  { src: 'room-premium.jpg',  caption: 'Premium Suite' },
  { src: 'room-deluxe.jpg',   caption: 'Deluxe Room' },
  { src: 'room-standard.jpg', caption: 'Standard Room' },
  { src: 'outdoor.jpg',       caption: 'Garden & Outdoor Area' },
  { src: 'recreation.jpg',    caption: 'Recreation Lounge' },
];

let currentLightboxIndex = 0;
const lightbox = document.getElementById('lightbox');
const lbImg    = document.getElementById('lbImg');
const lbCaption = document.getElementById('lbCaption');

function openLightbox(index) {
  currentLightboxIndex = index;
  updateLightbox();
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

function changeLightbox(dir) {
  currentLightboxIndex = (currentLightboxIndex + dir + galleryImages.length) % galleryImages.length;
  updateLightbox();
}

function updateLightbox() {
  const item = galleryImages[currentLightboxIndex];
  lbImg.style.opacity = '0';
  lbImg.style.transform = 'scale(0.95)';
  setTimeout(() => {
    lbImg.src = item.src;
    lbImg.alt = item.caption;
    lbCaption.textContent = item.caption;
    lbImg.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    lbImg.style.opacity = '1';
    lbImg.style.transform = 'scale(1)';
  }, 150);
}

// Wire up lightbox controls
document.getElementById('lbClose').addEventListener('click', closeLightbox);
document.getElementById('lbPrev').addEventListener('click', (e) => { e.stopPropagation(); changeLightbox(-1); });
document.getElementById('lbNext').addEventListener('click', (e) => { e.stopPropagation(); changeLightbox(1); });

// Close on backdrop click
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('active')) return;
  if (e.key === 'Escape')      closeLightbox();
  if (e.key === 'ArrowLeft')   changeLightbox(-1);
  if (e.key === 'ArrowRight')  changeLightbox(1);
});

/* ──────────────────────────────────────────────
   7. Touch Swipe for Lightbox
   ────────────────────────────────────────────── */
let touchStartX = 0;
lightbox.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
lightbox.addEventListener('touchend', (e) => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) changeLightbox(diff > 0 ? 1 : -1);
}, { passive: true });

/* ──────────────────────────────────────────────
   8. Testimonials Swiper
   ────────────────────────────────────────────── */
new Swiper('.testimonial-swiper', {
  slidesPerView: 1,
  spaceBetween: 20,
  loop: true,
  autoplay: {
    delay: 5500,
    disableOnInteraction: false,
    pauseOnMouseEnter: true,
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  breakpoints: {
    640: { slidesPerView: 1 },
    900: { slidesPerView: 2, spaceBetween: 24 },
    1200: { slidesPerView: 3, spaceBetween: 24 },
  },
  effect: 'slide',
});

/* ──────────────────────────────────────────────
   9. Contact Form Submit
   ────────────────────────────────────────────── */
const contactForm    = document.getElementById('contactForm');
const formSuccess    = document.getElementById('formSuccess');
const submitBtn      = document.getElementById('submitBtn');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Simple loading state
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;

    // Simulate form submission (replace with real endpoint)
    setTimeout(() => {
      contactForm.style.display = 'none';
      formSuccess.classList.add('show');
      showToast('Booking enquiry sent! We\'ll reach out soon.', 'success');
    }, 1800);
  });
}

/* ──────────────────────────────────────────────
   10. Smooth Scroll for anchor links
   ────────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ──────────────────────────────────────────────
   11. Active Nav Link on Scroll
   ────────────────────────────────────────────── */
const sections   = document.querySelectorAll('section[id]');
const allNavLinks = document.querySelectorAll('.nav-link');

function highlightNavOnScroll() {
  let currentSection = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute('id');
    }
  });

  allNavLinks.forEach(link => {
    link.classList.remove('active-nav');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active-nav');
    }
  });
}
window.addEventListener('scroll', highlightNavOnScroll, { passive: true });

/* ──────────────────────────────────────────────
   12. Toast Notification
   ────────────────────────────────────────────── */
function showToast(message, type = 'info') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
    <span>${message}</span>
  `;

  const styles = {
    position: 'fixed',
    bottom: '5.5rem',
    right: '2rem',
    zIndex: '9998',
    display: 'flex',
    alignItems: 'center',
    gap: '0.6rem',
    padding: '0.9rem 1.4rem',
    borderRadius: '10px',
    fontSize: '0.88rem',
    fontWeight: '500',
    fontFamily: "'Jost', sans-serif",
    boxShadow: '0 8px 30px rgba(0,0,0,0.2)',
    transform: 'translateY(20px)',
    opacity: '0',
    transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
    maxWidth: '360px',
    background: type === 'success' ? '#0a1812' : type === 'warning' ? '#0a1812' : '#0a1812',
    color: type === 'success' ? '#4ade80' : type === 'warning' ? '#fbbf24' : '#60a5fa',
    border: `1px solid ${type === 'success' ? 'rgba(74,222,128,0.3)' : type === 'warning' ? 'rgba(251,191,36,0.3)' : 'rgba(96,165,250,0.3)'}`,
  };

  Object.assign(toast.style, styles);
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    setTimeout(() => {
      toast.style.transform = 'translateY(0)';
      toast.style.opacity = '1';
    }, 10);
  });

  setTimeout(() => {
    toast.style.transform = 'translateY(20px)';
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}

/* ──────────────────────────────────────────────
   13. Parallax Hero (subtle)
   ────────────────────────────────────────────── */
const heroImg = document.getElementById('heroImg');
if (heroImg) {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      heroImg.style.transform = `scale(1.04) translateY(${scrolled * 0.18}px)`;
    }
  }, { passive: true });
}

/* ──────────────────────────────────────────────
   14. Counter Animation for Stats
   ────────────────────────────────────────────── */
function animateCounter(el, target, suffix = '', isDecimal = false) {
  const duration = 1800;
  const step     = 16;
  const steps    = duration / step;
  let  current   = 0;
  const increment = target / steps;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      el.textContent = isDecimal ? target.toFixed(1) + suffix : Math.floor(target) + suffix;
      clearInterval(timer);
    } else {
      el.textContent = isDecimal ? current.toFixed(1) + suffix : Math.floor(current) + suffix;
    }
  }, step);
}

// Observe stats section
const statsBar = document.querySelector('.stats-bar');
if (statsBar) {
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      document.querySelector('.stat-item:nth-child(1) .stat-number').textContent = '3+';
      animateCounter(document.querySelector('.stat-item:nth-child(3) .stat-number'), 8.0, '', true);
      observer.disconnect();
    }
  }, { threshold: 0.5 });
  observer.observe(statsBar);
}

/* ──────────────────────────────────────────────
   15. Active Nav link CSS injection
   ────────────────────────────────────────────── */
const style = document.createElement('style');
style.textContent = `
  .nav-link.active-nav { color: var(--gold) !important; }
  .nav-link.active-nav::after { width: 100% !important; }
`;
document.head.appendChild(style);

console.log('✦ The Urban Escape — Website loaded successfully');
