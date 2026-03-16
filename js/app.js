// ── Theme toggle ──
(function() {
  const toggle = document.getElementById('themeToggle');
  if (!toggle) return;
  function updateIcon() {
    toggle.textContent = document.documentElement.getAttribute('data-theme') === 'light' ? '☀️' : '🌙';
  }
  updateIcon();
  toggle.addEventListener('click', () => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    if (isLight) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('llm-roadmap-theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('llm-roadmap-theme', 'light');
    }
    updateIcon();
    window.dispatchEvent(new Event('themechange'));
  });
})();

// ── Resource filter tabs (with bookmark support) ──
document.querySelectorAll('.res-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.res-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const f = tab.dataset.filter;
    const bm = loadBookmarks();
    document.querySelectorAll('.res-card').forEach(c => {
      if (f === 'bookmarked') {
        const id = c.dataset.bookmarkId;
        c.classList.toggle('hidden', !bm[id]);
      } else {
        c.classList.toggle('hidden', f !== 'all' && c.dataset.cat !== f);
      }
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
  // update phase progress bars
  updatePhaseProgressBars();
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

// ── Phase progress bars on roadmap cards ──
function updatePhaseProgressBars() {
  const prog = loadProgress();
  document.querySelectorAll('.phase[data-checks]').forEach(phase => {
    const checks = phase.dataset.checks.split(',');
    const done = checks.filter(id => prog[id]).length;
    const pct = checks.length > 0 ? Math.round((done / checks.length) * 100) : 0;
    const bar = phase.querySelector('.phase-progress-fill');
    if (bar) bar.style.width = pct + '%';
  });
}
updatePhaseProgressBars();

// ── Export / Import progress ──
const exportBtn = document.getElementById('exportProgress');
const importBtn = document.getElementById('importProgress');
const importFile = document.getElementById('importFile');
if (exportBtn) {
  exportBtn.addEventListener('click', () => {
    const data = {
      progress: loadProgress(),
      notes: loadNotes(),
      time: loadTimeData(),
      bookmarks: loadBookmarks(),
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type:'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'llm-roadmap-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  });
}
if (importBtn && importFile) {
  importBtn.addEventListener('click', () => importFile.click());
  importFile.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        if (data.progress) { localStorage.setItem(STORAGE_KEY, JSON.stringify(data.progress)); }
        if (data.notes) { localStorage.setItem('llm-roadmap-notes', JSON.stringify(data.notes)); }
        if (data.time) { localStorage.setItem('llm-roadmap-time', JSON.stringify(data.time)); }
        if (data.bookmarks) { localStorage.setItem('llm-roadmap-bookmarks', JSON.stringify(data.bookmarks)); }
        location.reload();
      } catch { alert('Invalid backup file.'); }
    };
    reader.readAsText(file);
    importFile.value = '';
  });
}

// ── What's Next ──
const whatsNextBtn = document.getElementById('whatsNext');
if (whatsNextBtn) {
  whatsNextBtn.addEventListener('click', () => {
    document.querySelectorAll('.checklist li.next-item').forEach(li => li.classList.remove('next-item'));
    const boxes = document.querySelectorAll('#checklist input[type=checkbox]');
    for (const box of boxes) {
      if (!box.checked) {
        const li = box.closest('li');
        li.classList.add('next-item');
        li.scrollIntoView({ behavior:'smooth', block:'center' });
        return;
      }
    }
    alert('🎉 All milestones completed! You are an LLM Expert!');
  });
}

// ── Study Notes (localStorage) ──
const NOTES_KEY = 'llm-roadmap-notes';
function loadNotes() {
  try { return JSON.parse(localStorage.getItem(NOTES_KEY)) || {}; } catch { return {}; }
}
function saveNotes(data) { localStorage.setItem(NOTES_KEY, JSON.stringify(data)); }

document.querySelectorAll('.notes-toggle').forEach(btn => {
  const key = btn.dataset.note;
  const area = document.querySelector(`[data-note-area="${key}"]`);
  if (!area) return;
  const notes = loadNotes();
  if (notes[key]) area.value = notes[key];
  btn.addEventListener('click', () => {
    area.classList.toggle('hidden');
    btn.textContent = area.classList.contains('hidden') ? '📝 Study Notes ▾' : '📝 Study Notes ▴';
  });
  area.addEventListener('input', () => {
    const d = loadNotes();
    d[key] = area.value;
    saveNotes(d);
  });
});

// ── Search ──
const searchOverlay = document.getElementById('searchOverlay');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const searchClose = document.getElementById('searchClose');
const openSearchBtn = document.getElementById('openSearch');

const searchIndex = [];
// index roadmap phases
document.querySelectorAll('.phase').forEach((ph, i) => {
  const h = ph.querySelector('h3');
  const items = [...ph.querySelectorAll('li')].map(li => li.textContent);
  const tags = [...ph.querySelectorAll('.tag')].map(t => t.textContent);
  searchIndex.push({
    type:'Roadmap', label: h ? h.textContent : `Phase ${i+1}`,
    text: [h?.textContent, ...items, ...tags].join(' '),
    action: () => { ph.scrollIntoView({behavior:'smooth', block:'center'}); closeSearch(); }
  });
});
// index resource cards
document.querySelectorAll('.res-card').forEach(card => {
  const h = card.querySelector('h4');
  const desc = card.querySelector('.res-desc');
  const link = card.querySelector('.res-link');
  searchIndex.push({
    type:'Resource', label: h?.textContent || '',
    text: [h?.textContent, desc?.textContent, card.dataset.cat].join(' '),
    action: () => { if(link) window.open(link.href, '_blank'); closeSearch(); }
  });
});
// index overview cards
document.querySelectorAll('.overview-card').forEach(card => {
  const h = card.querySelector('h3');
  searchIndex.push({
    type:'Overview', label: h?.textContent || '',
    text: [h?.textContent, card.querySelector('p')?.textContent].join(' '),
    action: () => { document.getElementById('overview')?.scrollIntoView({behavior:'smooth'}); closeSearch(); }
  });
});
// index checklist items
document.querySelectorAll('#checklist li').forEach(li => {
  searchIndex.push({
    type:'Milestone', label: li.querySelector('span')?.textContent || '',
    text: li.textContent,
    action: () => { li.scrollIntoView({behavior:'smooth', block:'center'}); closeSearch(); }
  });
});
// index skills table rows
document.querySelectorAll('.skills-table tbody tr').forEach(tr => {
  const td = tr.querySelector('td');
  searchIndex.push({
    type:'Skill', label: td?.textContent?.split('\n')[0] || '',
    text: td?.textContent || '',
    action: () => { tr.scrollIntoView({behavior:'smooth', block:'center'}); closeSearch(); }
  });
});

function openSearch() {
  searchOverlay?.classList.add('open');
  searchInput?.focus();
  doSearch('');
}
function closeSearch() {
  searchOverlay?.classList.remove('open');
  if(searchInput) searchInput.value = '';
}

function doSearch(q) {
  if (!searchResults) return;
  searchResults.innerHTML = '';
  const term = q.toLowerCase().trim();
  const matches = term ? searchIndex.filter(s => s.text.toLowerCase().includes(term)).slice(0, 15) : searchIndex.slice(0, 8);
  if (matches.length === 0) {
    searchResults.innerHTML = '<li class="no-results">No results found</li>';
    return;
  }
  matches.forEach(m => {
    const li = document.createElement('li');
    li.innerHTML = `<span class="sr-cat">${m.type}</span> ${m.label}`;
    li.addEventListener('click', m.action);
    searchResults.appendChild(li);
  });
}

if (searchInput) searchInput.addEventListener('input', e => doSearch(e.target.value));
if (searchClose) searchClose.addEventListener('click', closeSearch);
if (openSearchBtn) openSearchBtn.addEventListener('click', openSearch);
if (searchOverlay) searchOverlay.addEventListener('click', e => { if(e.target === searchOverlay) closeSearch(); });

// ── Keyboard shortcuts ──
const kbdOverlay = document.getElementById('kbdOverlay');
const kbdClose = document.getElementById('kbdClose');
if (kbdClose) kbdClose.addEventListener('click', () => kbdOverlay?.classList.add('hidden'));

const sectionIds = [];
document.querySelectorAll('section[id]').forEach(s => sectionIds.push(s.id));

document.addEventListener('keydown', e => {
  // ignore when typing in inputs
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
    if (e.key === 'Escape') { closeSearch(); e.target.blur(); }
    return;
  }
  if (e.key === '/' || (e.ctrlKey && e.key === 'k')) {
    e.preventDefault();
    openSearch();
  } else if (e.key === 'Escape') {
    closeSearch();
    kbdOverlay?.classList.add('hidden');
  } else if (e.key === '?') {
    kbdOverlay?.classList.toggle('hidden');
  } else if (e.key === 't' || e.key === 'T') {
    document.getElementById('themeToggle')?.click();
  } else if (e.key === 'n' || e.key === 'N') {
    document.getElementById('whatsNext')?.click();
  } else if (e.key === 'j' || e.key === 'J') {
    navigateSection(1);
  } else if (e.key === 'k' || e.key === 'K') {
    navigateSection(-1);
  }
});

function navigateSection(dir) {
  if (!sectionIds.length) return;
  const y = window.scrollY + 100;
  let current = 0;
  sectionIds.forEach((id, i) => {
    const el = document.getElementById(id);
    if (el && y >= el.offsetTop) current = i;
  });
  const next = Math.max(0, Math.min(sectionIds.length - 1, current + dir));
  document.getElementById(sectionIds[next])?.scrollIntoView({behavior:'smooth'});
}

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

// ── Scroll animations (fade in) ──
const fadeObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      fadeObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.overview-card, .phase, .res-card, .project-card, .tool-cat').forEach(el => {
  el.classList.add('fade-in');
  fadeObserver.observe(el);
});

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

// ── Collapsible phases ──
const COLLAPSE_KEY = 'llm-roadmap-collapsed';
function loadCollapsed() {
  try { return JSON.parse(localStorage.getItem(COLLAPSE_KEY)) || {}; } catch { return {}; }
}
function saveCollapsed(data) { localStorage.setItem(COLLAPSE_KEY, JSON.stringify(data)); }

document.querySelectorAll('.phase-title').forEach(title => {
  const phase = title.closest('.phase');
  const phaseNum = phase?.dataset.phase;
  if (!phaseNum) return;
  // restore state
  const collapsed = loadCollapsed();
  if (collapsed[phaseNum]) phase.classList.add('collapsed');
  title.addEventListener('click', () => {
    phase.classList.toggle('collapsed');
    const c = loadCollapsed();
    c[phaseNum] = phase.classList.contains('collapsed');
    saveCollapsed(c);
  });
});

// ── Resource Bookmarks ──
const BM_KEY = 'llm-roadmap-bookmarks';
function loadBookmarks() {
  try { return JSON.parse(localStorage.getItem(BM_KEY)) || {}; } catch { return {}; }
}
function saveBookmarks(data) { localStorage.setItem(BM_KEY, JSON.stringify(data)); }

document.querySelectorAll('.res-card').forEach((card, i) => {
  const id = 'bm-' + i;
  card.dataset.bookmarkId = id;
  const btn = document.createElement('button');
  btn.className = 'bookmark-btn';
  const bm = loadBookmarks();
  btn.textContent = bm[id] ? '★' : '☆';
  if (bm[id]) btn.classList.add('active');
  btn.addEventListener('click', () => {
    const d = loadBookmarks();
    d[id] = !d[id];
    if (!d[id]) delete d[id];
    saveBookmarks(d);
    btn.textContent = d[id] ? '★' : '☆';
    btn.classList.toggle('active', !!d[id]);
  });
  card.appendChild(btn);
});

// ── Time Tracker ──
const TIME_KEY = 'llm-roadmap-time';
function loadTimeData() {
  try { return JSON.parse(localStorage.getItem(TIME_KEY)) || {}; } catch { return {}; }
}
function saveTimeData(data) { localStorage.setItem(TIME_KEY, JSON.stringify(data)); }
function formatTime(ms) {
  const totalMin = Math.floor(ms / 60000);
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return `${h}h ${m}m`;
}

const activeTimers = {};
function updateTimeDisplay() {
  const data = loadTimeData();
  document.querySelectorAll('.time-val').forEach(el => {
    const p = el.dataset.time;
    el.textContent = formatTime(data[p] || 0);
  });
}
updateTimeDisplay();

document.querySelectorAll('.btn-timer').forEach(btn => {
  const phase = btn.dataset.timer;
  btn.addEventListener('click', () => {
    if (activeTimers[phase]) {
      // stop
      const elapsed = Date.now() - activeTimers[phase];
      delete activeTimers[phase];
      const data = loadTimeData();
      data[phase] = (data[phase] || 0) + elapsed;
      saveTimeData(data);
      updateTimeDisplay();
      btn.textContent = '▶';
      btn.classList.remove('running');
    } else {
      // stop any other running timer
      Object.keys(activeTimers).forEach(k => {
        const elapsed = Date.now() - activeTimers[k];
        delete activeTimers[k];
        const data = loadTimeData();
        data[k] = (data[k] || 0) + elapsed;
        saveTimeData(data);
        const otherBtn = document.querySelector(`[data-timer="${k}"]`);
        if (otherBtn) { otherBtn.textContent = '▶'; otherBtn.classList.remove('running'); }
      });
      updateTimeDisplay();
      // start this one
      activeTimers[phase] = Date.now();
      btn.textContent = '⏸';
      btn.classList.add('running');
    }
  });
});
