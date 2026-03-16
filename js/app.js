// ── Resource filter tabs ──
document.querySelectorAll('.res-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.res-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const f = tab.dataset.filter;
    document.querySelectorAll('.res-card').forEach(c => {
      c.classList.toggle('hidden', f !== 'all' && c.dataset.cat !== f);
    });
  });
});

// ── Progress tracker (localStorage) ──
const STORAGE_KEY = 'llm-roadmap-progress';
function loadProgress() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch { return {}; }
}
function saveProgress(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
function updateProgressUI() {
  const boxes = document.querySelectorAll('#checklist input[type=checkbox]');
  if (!boxes.length) return;
  const total = boxes.length;
  const checked = [...boxes].filter(b => b.checked).length;
  const pct = Math.round((checked / total) * 100);
  const pctEl = document.querySelector('.progress-pct');
  if (pctEl) pctEl.textContent = pct + '%';
  const circle = document.querySelector('.progress-ring .fg');
  if (circle) {
    const circ = 2 * Math.PI * 34;
    circle.style.strokeDashoffset = circ - (circ * pct / 100);
  }
  boxes.forEach(b => {
    b.closest('li').classList.toggle('done', b.checked);
  });
}

// init progress
const saved = loadProgress();
document.querySelectorAll('#checklist input[type=checkbox]').forEach(box => {
  box.checked = !!saved[box.dataset.id];
  box.addEventListener('change', () => {
    const d = loadProgress();
    d[box.dataset.id] = box.checked;
    saveProgress(d);
    updateProgressUI();
  });
});
updateProgressUI();

// ── Active nav highlight ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav ul li a');
window.addEventListener('scroll', () => {
  const y = window.scrollY + 80;
  sections.forEach(s => {
    if (y >= s.offsetTop && y < s.offsetTop + s.offsetHeight) {
      navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + s.id));
    }
  });
  const backTop = document.getElementById('backTop');
  if (backTop) backTop.classList.toggle('show', window.scrollY > 600);
});

// ── Animate skill bars on scroll ──
const observed = new Set();
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting && !observed.has(e.target)) {
      observed.add(e.target);
      e.target.querySelectorAll('.bar-fill').forEach(bar => {
        const w = bar.style.width;
        bar.style.width = '0';
        requestAnimationFrame(() => { bar.style.width = w; });
      });
    }
  });
}, { threshold: 0.2 });
document.querySelectorAll('.skills-table').forEach(el => observer.observe(el));

// ── Mobile hamburger menu ──
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('nav ul');
if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('show');
  });
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('show'));
  });
}
