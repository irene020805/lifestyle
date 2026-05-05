/* HabitFlow — app.js */

/* ── Navigation ─────────────────────────────── */
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = link.dataset.page;

    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

    link.classList.add('active');
    document.getElementById('page-' + target).classList.add('active');
  });
});

/* ── Habit Toggle ───────────────────────────── */
function toggleHabit(btn) {
  btn.classList.toggle('checked');
  const row = btn.closest('.habit-row');
  row.classList.toggle('done');
  updateProgress();
}

function updateProgress() {
  const total   = document.querySelectorAll('#today-habits .habit-row').length;
  const done    = document.querySelectorAll('#today-habits .habit-row.done').length;
  const pct     = Math.round((done / total) * 100);

  const valEl   = document.querySelector('.accent-warm .stat-value');
  const barEl   = document.querySelector('.stat-bar-fill');
  if (valEl) valEl.textContent = done + '/' + total;
  if (barEl) barEl.style.width = pct + '%';
}

/* ── Modal ──────────────────────────────────── */
const overlay   = document.getElementById('modal-overlay');
const closeBtn  = document.getElementById('modal-close');

function openModal() { overlay.classList.add('open'); }
function closeModal() { overlay.classList.remove('open'); }

document.getElementById('add-habit-btn')?.addEventListener('click', openModal);
document.getElementById('add-habit-btn2')?.addEventListener('click', openModal);
document.getElementById('add-card-btn')?.addEventListener('click', openModal);
closeBtn?.addEventListener('click', closeModal);
overlay?.addEventListener('click', e => { if (e.target === overlay) closeModal(); });

/* ── Heatmap ────────────────────────────────── */
function buildHeatmap() {
  const container = document.getElementById('heatmap');
  if (!container) return;

  const today = new Date();
  const year  = today.getFullYear();
  const month = today.getMonth();
  const days  = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay(); // 0=Sun

  // Pad to start of week
  for (let i = 0; i < firstDay; i++) {
    const empty = document.createElement('div');
    container.appendChild(empty);
  }

  for (let d = 1; d <= days; d++) {
    const cell = document.createElement('div');
    cell.classList.add('heat-cell');

    const isToday = d === today.getDate();
    if (isToday) cell.classList.add('today');

    // Fake data: past days get random levels, future = empty
    if (d < today.getDate()) {
      const level = [0, 1, 1, 2, 2, 2, 3, 3][Math.floor(Math.random() * 8)];
      cell.dataset.level = level;
    }

    cell.title = `${d} May`;
    container.appendChild(cell);
  }
}

/* ── Weekly Bar Chart ───────────────────────── */
function buildWeeklyChart() {
  const chart = document.getElementById('weekly-chart');
  if (!chart) return;

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const vals = [83, 100, 67, 100, 83, 50, 100];

  days.forEach((day, i) => {
    const col = document.createElement('div');
    col.className = 'bar-col';

    const bar = document.createElement('div');
    bar.className = 'bar';
    bar.style.height = vals[i] + '%';
    bar.title = vals[i] + '%';

    const label = document.createElement('div');
    label.className = 'bar-label';
    label.textContent = day;

    col.appendChild(bar);
    col.appendChild(label);
    chart.appendChild(col);
  });
}

/* ── Mood selector ──────────────────────────── */
document.querySelectorAll('.mood-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
  });
});

/* ── Save Journal ───────────────────────────── */
document.getElementById('save-journal-btn')?.addEventListener('click', () => {
  const ta = document.querySelector('.journal-textarea');
  if (!ta || !ta.value.trim()) return;
  alert('Entry saved! ✦');
  ta.value = '';
});

/* ── Init ───────────────────────────────────── */
buildHeatmap();
buildWeeklyChart();
updateProgress();
