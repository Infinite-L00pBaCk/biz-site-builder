/* BizSite Builder — shared site script */

// Mobile nav toggle
const nav = document.getElementById('nav');
const hamburger = document.querySelector('.nav__hamburger');
const navLinks = document.querySelector('.nav__links');

hamburger?.addEventListener('click', () => {
  navLinks?.classList.toggle('nav__links--open');
});

// Sticky nav shadow on scroll
window.addEventListener('scroll', () => {
  nav?.classList.toggle('nav--scrolled', window.scrollY > 20);
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Fade-in on scroll (Intersection Observer)
const observer = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  }),
  { threshold: 0.12 }
);
document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Open Now / Closed indicator
function updateHoursStatus() {
  const statusEl = document.getElementById('hours-status');
  if (!statusEl) return;

  const hoursData = window.BUSINESS_HOURS;
  if (!hoursData) { statusEl.textContent = ''; return; }

  const now = new Date();
  const days = ['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];
  const today = days[now.getDay()];
  const todayHours = hoursData[today];

  if (!todayHours || todayHours.toLowerCase().includes('closed')) {
    statusEl.innerHTML = '<span class="status status--closed">Closed Today</span>';
    return;
  }

  const match = todayHours.match(/(\d+)(?::(\d+))?\s*(am|pm)?\s*[-–]\s*(\d+)(?::(\d+))?\s*(am|pm)?/i);
  if (!match) { statusEl.innerHTML = `<span class="status">${todayHours}</span>`; return; }

  const parseHour = (h, m, period) => {
    let hour = parseInt(h);
    const min = parseInt(m || 0);
    if (period?.toLowerCase() === 'pm' && hour < 12) hour += 12;
    if (period?.toLowerCase() === 'am' && hour === 12) hour = 0;
    return hour * 60 + min;
  };

  const openMin = parseHour(match[1], match[2], match[3]);
  const closeMin = parseHour(match[4], match[5], match[6]);
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const isOpen = nowMin >= openMin && nowMin < closeMin;

  statusEl.innerHTML = isOpen
    ? `<span class="status status--open">Open Now · Closes ${todayHours.split(/[-–]/)[1].trim()}</span>`
    : `<span class="status status--closed">Closed · Opens ${todayHours.split(/[-–]/)[0].trim()}</span>`;
}

updateHoursStatus();
