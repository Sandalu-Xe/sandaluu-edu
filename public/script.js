const notes = [...document.querySelectorAll('.note')];
const search = document.querySelector('#search');
let category = 'all';
function filterNotes() {
  const query = search.value.trim().toLowerCase();
  let count = 0;
  for (const note of notes) {
    note.hidden = !((category === 'all' || note.dataset.category === category) && note.textContent.toLowerCase().includes(query));
    if (!note.hidden) count++;
  }
  document.querySelector('#empty').hidden = count !== 0;
  document.querySelector('#result-count').textContent = `${count} notes found`;
}
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  category = button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(other => {
    other.classList.toggle('active', other === button);
    other.setAttribute('aria-pressed', String(other === button));
  });
  filterNotes();
}));
search.addEventListener('input', filterNotes);
filterNotes();
let remaining = 25 * 60;
let deadline = null;
let interval = null;
const timer = document.querySelector('#timer');
const start = document.querySelector('#start');
const status = document.querySelector('#timer-status');
function renderTime() {
  timer.textContent = `${String(Math.floor(remaining / 60)).padStart(2, '0')}:${String(remaining % 60).padStart(2, '0')}`;
}
function tick() {
  remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  renderTime();
  if (remaining === 0) {
    clearInterval(interval);
    interval = null;
    start.textContent = 'Start again';
    status.textContent = 'Session complete. Take a short break!';
    document.title = 'Session complete | Thushan Ekanayaka';
  }
}
start.addEventListener('click', () => {
  if (interval !== null) {
    tick();
    clearInterval(interval);
    interval = null;
    start.textContent = remaining === 0 ? 'Start again' : 'Resume';
    if (remaining > 0) status.textContent = 'Paused. Take your time.';
  } else {
    if (remaining === 0) remaining = 25 * 60;
    deadline = Date.now() + remaining * 1000;
    interval = setInterval(tick, 250);
    start.textContent = 'Pause';
    status.textContent = 'Focus on one small goal.';
    renderTime();
  }
});
document.querySelector('#reset').addEventListener('click', () => {
  clearInterval(interval);
  interval = null;
  remaining = 25 * 60;
  start.textContent = 'Start';
  status.textContent = 'Ready when you are.';
  document.title = 'Thushan Ekanayaka | Education & Projects';
  renderTime();
});
document.querySelector('#year').textContent = new Date().getFullYear();
