/* ═══════════════════════════════════════════════
   Jeya Kirthika V · Portfolio Script
   ═══════════════════════════════════════════════ */

'use strict';

/* ── SVG gradient defs (injected once) ──────── */
(function injectSvgDefs() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '0');
  svg.setAttribute('height', '0');
  svg.style.cssText = 'position:absolute;pointer-events:none';
  svg.innerHTML = `
    <defs>
      <linearGradient id="lg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#7c3aed"/>
        <stop offset="100%" stop-color="#06b6d4"/>
      </linearGradient>
      <linearGradient id="certGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#7c3aed"/>
        <stop offset="100%" stop-color="#06b6d4"/>
      </linearGradient>
    </defs>`;
  document.body.prepend(svg);
})();

/* ── LOADER ─────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) {
      loader.classList.add('fade-out');
      document.body.classList.remove('loading');
    }
  }, 900);
});

/* ── THEME ───────────────────────────────────── */
const THEME_KEY = 'jk-theme';

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_KEY, theme);
  const isDark = theme === 'dark';
  const icon = isDark ? 'fa-moon' : 'fa-sun';
  const label = isDark ? 'Dark' : 'Light';

  ['themeIcon', 'themeIconSm'].forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.className = `fas ${icon}`; }
  });
  const themeLabel = document.getElementById('themeLabel');
  if (themeLabel) themeLabel.textContent = label;
}

(function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || 'dark';
  setTheme(saved);
})();

document.getElementById('themeToggle')?.addEventListener('click', () => {
  const cur = document.documentElement.getAttribute('data-theme');
  setTheme(cur === 'dark' ? 'light' : 'dark');
});
document.getElementById('themeToggleSm')?.addEventListener('click', () => {
  const cur = document.documentElement.getAttribute('data-theme');
  setTheme(cur === 'dark' ? 'light' : 'dark');
});

/* ── SIDEBAR / HAMBURGER ─────────────────────── */
const sidebar   = document.getElementById('sidebar');
const hamburger = document.getElementById('hamburger');
const topbar    = document.getElementById('topbar');
const overlay   = document.createElement('div');
overlay.className = 'sb-overlay';
overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:199;display:none';
document.body.appendChild(overlay);

function openSidebar() {
  sidebar.classList.add('open');
  hamburger.classList.add('open');
  overlay.style.display = 'block';
}
function closeSidebar() {
  sidebar.classList.remove('open');
  hamburger.classList.remove('open');
  overlay.style.display = 'none';
}

hamburger?.addEventListener('click', () => {
  sidebar.classList.contains('open') ? closeSidebar() : openSidebar();
});
overlay.addEventListener('click', closeSidebar);

/* ── PAGE NAVIGATION ─────────────────────────── */
const pages    = document.querySelectorAll('.page');
const sbLinks  = document.querySelectorAll('.sb-link');
const topbarPage = document.getElementById('topbarPage');

const PAGE_LABELS = {
  home: 'Home', about: 'About', skills: 'Skills',
  projects: 'Projects', certificates: 'Certificates',
  achievements: 'Achievements', resume: 'Resume', contact: 'Contact'
};

function navigateTo(pageId) {
  // hide all
  pages.forEach(p => {
    p.classList.remove('active');
    p.style.display = 'none';
  });
  sbLinks.forEach(l => l.classList.remove('active'));

  // show target
  const target = document.getElementById('page-' + pageId);
  if (target) {
    target.style.display = 'block';
    // trigger reflow for animation
    void target.offsetWidth;
    target.classList.add('active');
  }

  // update sidebar
  const link = document.querySelector(`.sb-link[data-page="${pageId}"]`);
  if (link) link.classList.add('active');

  // update topbar title
  if (topbarPage) topbarPage.textContent = PAGE_LABELS[pageId] || pageId;

  // close mobile sidebar
  closeSidebar();

  // run page-specific init
  onPageEnter(pageId);
}

sbLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    navigateTo(link.dataset.page);
  });
});

// data-goto buttons
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-goto]');
  if (btn) navigateTo(btn.dataset.goto);
});

/* ── PAGE-SPECIFIC INIT ──────────────────────── */
const initialized = new Set();

function onPageEnter(pageId) {
  if (pageId === 'home' && !initialized.has('home')) {
    initialized.add('home');
    startTyping();
    animateCounters();
  }
  if (pageId === 'skills' && !initialized.has('skills')) {
    initialized.add('skills');
    setTimeout(animateSkillBars, 200);
  }
  if (pageId === 'certificates' && !initialized.has('certs')) {
    initialized.add('certs');
    // score rings already handled by CSS --dash variable
  }
}

/* init home on load */
navigateTo('home');

/* ── TYPING ANIMATION ────────────────────────── */
const TYPING_WORDS = [
  'CSE Student',
  'Problem Solver',
  'Java Developer',
  'Web Developer',
  'Computational Thinker',
];
let typIdx = 0, charIdx = 0, deleting = false;

function startTyping() {
  const el = document.getElementById('typingEl');
  if (!el) return;

  function tick() {
    const word = TYPING_WORDS[typIdx];
    if (!deleting) {
      el.textContent = word.slice(0, ++charIdx);
      if (charIdx === word.length) {
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }
    } else {
      el.textContent = word.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        typIdx = (typIdx + 1) % TYPING_WORDS.length;
      }
    }
    setTimeout(tick, deleting ? 60 : 90);
  }
  tick();
}

/* ── COUNTER ANIMATION ───────────────────────── */
function animateCounters() {
  document.querySelectorAll('.st-num[data-target]').forEach(el => {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1600;
    const start = performance.now();
    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(ease * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  });
}

/* ── SKILL BARS ──────────────────────────────── */
function animateSkillBars() {
  document.querySelectorAll('.sk-fill').forEach(bar => {
    bar.classList.add('animated');
  });
}

/* ── PROJECT MODAL ───────────────────────────── */
function openProjectModal() {
  document.getElementById('projectModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeProjectModal(e) {
  if (!e || e.target === document.getElementById('projectModal') || e.currentTarget?.classList.contains('modal-close')) {
    document.getElementById('projectModal').classList.remove('open');
    document.body.style.overflow = '';
  }
}

/* ── CERT MODAL ──────────────────────────────── */
const CERT_DATA = {
  nptel1: {
    icon: 'fa-language',
    title: 'Technical English',
    org: 'NPTEL · IIT Madras',
    score: 68,
    grade: 'Elite',
    gradeClass: 'elite',
    desc: 'Completed a comprehensive course on Technical English communication, professional writing, and presentation skills.',
  },
  nptel2: {
    icon: 'fa-laptop-code',
    title: 'Joy of Computing using Python',
    org: 'NPTEL · IIT Ropar',
    score: 72,
    grade: 'Elite',
    gradeClass: 'elite',
    desc: 'Completed the Joy of Computing course covering Python fundamentals, problem-solving, and computational thinking.',
  },
  nptel3: {
    icon: 'fa-cloud',
    title: 'Cloud Computing',
    org: 'NPTEL · IIT Kharagpur',
    score: 55,
    grade: 'Certified',
    gradeClass: 'certified',
    desc: 'Studied cloud architecture, services, deployment models, and cloud service providers.',
  },
  nptel4: {
    icon: 'fa-wifi',
    title: 'Introduction to Internet of Things',
    org: 'NPTEL · IIT Kharagpur',
    score: 72,
    grade: 'Elite',
    gradeClass: 'elite',
    desc: 'Learned IoT fundamentals including sensors, protocols, architectures, and real-world IoT applications.',
  },
};

function openCertModal(certId) {
  const data = CERT_DATA[certId];
  if (!data) return;
  const container = document.getElementById('certModalContent');
  container.innerHTML = `
    <div class="cert-modal-inner">
      <div class="cmi-icon"><i class="fas ${data.icon}"></i></div>
      <h2 class="cmi-title">${data.title}</h2>
      <p class="cmi-org">${data.org}</p>
      <div class="cmi-score-wrap">
        <div>
          <div class="cmi-big-score">${data.score}%</div>
          <div class="cmi-score-label">Score Achieved</div>
        </div>
        <span class="cert-grade ${data.gradeClass}" style="font-size:.88rem;padding:6px 16px">${data.grade}</span>
      </div>
      <p style="font-size:.88rem;color:var(--text-2);line-height:1.75;text-align:left">${data.desc}</p>
    </div>`;
  document.getElementById('certModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCertModal(e) {
  if (!e || e.target === document.getElementById('certModal') || e.currentTarget?.classList.contains('modal-close')) {
    document.getElementById('certModal').classList.remove('open');
    document.body.style.overflow = '';
  }
}

/* ── CONTACT FORM ────────────────────────────── */
document.getElementById('cf-send')?.addEventListener('click', () => {
  const name    = document.getElementById('cf-name').value.trim();
  const email   = document.getElementById('cf-email').value.trim();
  const subject = document.getElementById('cf-subject').value.trim();
  const msg     = document.getElementById('cf-msg').value.trim();
  const note    = document.getElementById('cf-note');

  if (!name || !email || !msg) {
    note.textContent = '⚠ Please fill in all required fields.';
    note.style.color = 'var(--red)';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    note.textContent = '⚠ Please enter a valid email address.';
    note.style.color = 'var(--red)';
    return;
  }

  const mailto = `mailto:Jeyakirthikavjk@gmail.com?subject=${encodeURIComponent(subject || 'Portfolio Inquiry — ' + name)}&body=${encodeURIComponent(`Hi Jeya Kirthika,\n\n${msg}\n\nFrom: ${name}\nEmail: ${email}`)}`;
  window.location.href = mailto;

  note.textContent = '✓ Opening your email client…';
  note.style.color = 'var(--cyan)';

  setTimeout(() => {
    ['cf-name','cf-email','cf-subject','cf-msg'].forEach(id => {
      document.getElementById(id).value = '';
    });
    note.textContent = '';
  }, 3000);
});

/* ── COPY EMAIL ──────────────────────────────── */
function copyEmail() {
  const email = 'Jeyakirthikavjk@gmail.com';
  navigator.clipboard.writeText(email).then(() => {
    showToast('Email copied to clipboard!');
  }).catch(() => {
    showToast('Copy: ' + email);
  });
}

/* ── TOAST ───────────────────────────────────── */
function showToast(msg, duration = 3000) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

/* ── ESC KEY closes modals ───────────────────── */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeProjectModal({ target: null, currentTarget: { classList: { contains: () => true } } });
    closeCertModal({ target: null, currentTarget: { classList: { contains: () => true } } });
  }
});

/* expose for inline handlers */
window.openProjectModal  = openProjectModal;
window.closeProjectModal = closeProjectModal;
window.openCertModal     = openCertModal;
window.closeCertModal    = closeCertModal;
window.copyEmail         = copyEmail;