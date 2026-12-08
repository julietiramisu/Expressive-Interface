const desktop = document.querySelector('#desktop');
const introWindow = document.querySelector('#intro-window');
const deadlineWindow = document.querySelector('#deadline-window');
const releaseWindow = document.querySelector('#release-window');
const clock = document.querySelector('#clock');
const clockCaption = document.querySelector('#clock-caption');
const phaseLabel = document.querySelector('#phase-label');
const deadlineTitle = document.querySelector('#deadline-title');
const windowState = document.querySelector('#window-state');
const taskInstructions = document.querySelector('#task-task');
const pressureFill = document.querySelector('#pressure-fill');
const taskCards = [...document.querySelectorAll('.task-card')];
const doneCount = document.querySelector('#done-count');
const doneFill = document.querySelector('#done-fill');
const pushButton = document.querySelector('#push-button');
const pushMeter = pushButton.querySelector('.push-meter i');
const toast = document.querySelector('#toast');

const duration = 45;
const revealDuration = 1100;
const taskHoldTimers = new Map();
let elapsed = 0;
let countdownTimer = null;
let pushTimer = null;
let pushStartedAt = 0;
let pushProgress = 0;
let isPushing = false;
let toastTimer = null;
let currentPhase = 'open';

const phaseDetails = {
  open: {
    label: 'FINALS WEEK | MONDAY',
    title: 'So much stuff to do.<br /><em>Pick one.</em>',
    state: 'ROOM TO THINK',
    hint: 'Hold to see the task. Release, then mark it handled.'
  },
  tightening: {
    label: 'THE CLOCK IS TICKING',
    title: 'The day is getting<br /><em>shorter.</em>',
    state: 'TIGHTENING',
    hint: 'Do not miss the deadlines.'
  },
  cramped: {
    label: 'DEADLINES | ALL AT ONCE',
    title: 'There isn’t room<br /><em>for every thought.</em>',
    state: 'CRAMPED',
    hint: 'Hold the button below to push back. You still have time!'
  },
  critical: {
    label: 'LAST MINUTE',
    title: 'Time ran out.<br /><em>You don\'t.</em>',
    state: 'CRITICAL',
    hint: 'The clock can’t stop you. Keep going!'
  },
  release: {
    label: 'FINALS WEEK | PAUSED',
    title: 'There is room<br /><em>to breathe.</em>',
    state: 'RELEASE',
    hint: 'You made room by completing each task.'
  }
};

function updateLayout() {
  const phaseLayout = {
    open: { pressure: 0, space: 28, gap: 15 },
    tightening: { pressure: 0.3, space: 22, gap: 12 },
    cramped: { pressure: 0.65, space: 14, gap: 8 },
    critical: { pressure: 1, space: 9, gap: 5 },
    release: { pressure: 0, space: 28, gap: 15 }
  }[currentPhase];
  desktop.style.setProperty('--page-space', `${phaseLayout.space}px`);
  desktop.style.setProperty('--card-gap', `${phaseLayout.gap}px`);
  updateWallPush(phaseLayout.pressure);
}

function updateWallPush(pressure = {
  open: 0,
  tightening: 0.3,
  cramped: 0.65,
  critical: 1,
  release: 0
}[currentPhase]) {
  const effectivePressure = Math.max(0, pressure - pushProgress * 0.55);
  const wallLimit = window.innerWidth <= 700 ? 8 : 24;
  desktop.style.setProperty('--wall-inset', `${effectivePressure * wallLimit}vw`);
  pushMeter.style.transform = `scaleX(${pushProgress})`;
}

function setPhase(phase) {
  currentPhase = phase;
  desktop.dataset.phase = phase;
  document.body.dataset.phase = phase;
  updateLayout();
  const details = phaseDetails[phase];
  phaseLabel.textContent = details.label;
  deadlineTitle.innerHTML = details.title;
  windowState.textContent = details.state;
  taskInstructions.textContent = details.hint;
  clockCaption.textContent = phase === 'critical'
    ? 'the clock can’t lock you out'
    : 'no one works well in a panic';

  if (phase === 'release') {
    window.clearInterval(countdownTimer);
    countdownTimer = null;
    isPushing = false;
    pushProgress = 0;
    elapsed = 0;
    desktop.classList.remove('is-pushing');
    updateLayout();
    deadlineWindow.classList.add('is-releasing');
    window.setTimeout(() => {
      deadlineWindow.hidden = true;
      releaseWindow.hidden = false;
    }, 750);
  }
}

function updateCountdown() {
  const elapsedNow = (performance.now() - startedAt) / 1000;
  elapsed = Math.min(duration, elapsedNow);
  const secondsLeft = Math.max(0, Math.ceil(duration - elapsed));
  clock.textContent = `00:${String(secondsLeft).padStart(2, '0')}`;
  pressureFill.style.width = `${Math.min(1, elapsed / duration) * 100}%`;
  if (secondsLeft <= 10) clock.classList.add('is-urgent');
  else clock.classList.remove('is-urgent');

  if (secondsLeft > 32) setPhaseIfChanged('open');
  else if (secondsLeft > 20) setPhaseIfChanged('tightening');
  else if (secondsLeft > 10) setPhaseIfChanged('cramped');
  else setPhaseIfChanged('critical');

  if (secondsLeft === 0) {
    window.clearInterval(countdownTimer);
    countdownTimer = null;
  }
}

let startedAt = 0;

function setPhaseIfChanged(phase) {
  if (currentPhase !== phase) setPhase(phase);
}

function startDay() {
  introWindow.hidden = true;
  deadlineWindow.hidden = false;
  startedAt = performance.now();
  elapsed = 0;
  updateLayout();
  countdownTimer = window.setInterval(updateCountdown, 100);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2200);
}

function updateDoneCount() {
  const completed = taskCards.filter((card) => card.dataset.done === 'true').length;
  doneCount.textContent = String(completed);
  doneFill.style.width = `${(completed / taskCards.length) * 100}%`;
  if (completed === taskCards.length) setPhase('release');
}

function startTaskReveal(card, button, event) {
  if (card.dataset.done === 'true' || card.dataset.unlocked === 'true') return;
  event.preventDefault();
  card.classList.add('is-peeking');
  const started = performance.now();
  button.style.setProperty('--hold-progress', '0');

  const timer = window.setInterval(() => {
    const progress = Math.min(1, (performance.now() - started) / revealDuration);
    button.style.setProperty('--hold-progress', String(progress));
    if (progress === 1) {
      window.clearInterval(timer);
      taskHoldTimers.delete(card);
      card.dataset.unlocked = 'true';
      card.querySelector('.hold-label').textContent = 'Task revealed';
      card.querySelector('.task-status').textContent = 'SEEN';
      card.querySelector('.task-feedback').textContent = 'Good. You found the task.';
      card.querySelector('.task-done').hidden = false;
    }
  }, 30);

  taskHoldTimers.set(card, timer);
}

function stopTaskReveal(card, button) {
  const timer = taskHoldTimers.get(card);
  if (timer) {
    window.clearInterval(timer);
    taskHoldTimers.delete(card);
  }
  card.classList.remove('is-peeking');
  if (card.dataset.unlocked !== 'true') {
    button.style.setProperty('--hold-progress', '0');
    card.querySelector('.task-feedback').textContent = 'Hold to see the task.';
  }
}

function markTaskDone(card) {
  if (card.dataset.unlocked !== 'true' || card.dataset.done === 'true') return;
  card.dataset.done = 'true';
  card.classList.add('is-done');
  card.querySelector('.task-status').textContent = 'HANDLED';
  card.querySelector('.task-feedback').textContent = 'One thing at a time.';
  card.querySelector('.task-done').hidden = true;
  updateDoneCount();
}

function startPush(event) {
  if (isPushing || currentPhase === 'release') return;
  event.preventDefault();
  isPushing = true;
  pushStartedAt = performance.now();
  desktop.classList.add('is-pushing');
  pushButton.classList.add('is-held');
  pushButton.querySelector('.push-copy strong').textContent = 'You’re doing great.';
  pushTimer = window.setInterval(() => {
    pushProgress = Math.min(1, (performance.now() - pushStartedAt) / 700);
    updateWallPush();
  }, 30);
}

function stopPush() {
  if (!isPushing) return;
  isPushing = false;
  window.clearInterval(pushTimer);
  pushTimer = null;
  pushProgress = 0;
  desktop.classList.remove('is-pushing');
  pushButton.classList.remove('is-held');
  pushButton.querySelector('.push-copy strong').textContent = 'Hold to push back';
  updateWallPush();
}

document.querySelector('#start').addEventListener('click', startDay);
document.querySelector('#restart').addEventListener('click', () => window.location.reload());

taskCards.forEach((card) => {
  const revealButton = card.querySelector('.hold-reveal');
  const doneButton = card.querySelector('.task-done');

  revealButton.addEventListener('pointerdown', (event) => {
    revealButton.setPointerCapture(event.pointerId);
    startTaskReveal(card, revealButton, event);
  });
  revealButton.addEventListener('pointerup', () => stopTaskReveal(card, revealButton));
  revealButton.addEventListener('pointercancel', () => stopTaskReveal(card, revealButton));
  revealButton.addEventListener('lostpointercapture', () => stopTaskReveal(card, revealButton));
  revealButton.addEventListener('keydown', (event) => {
    if ((event.key === 'Enter' || event.key === ' ') && !event.repeat) startTaskReveal(card, revealButton, event);
  });
  revealButton.addEventListener('keyup', (event) => {
    if (event.key === 'Enter' || event.key === ' ') stopTaskReveal(card, revealButton);
  });
  doneButton.addEventListener('click', () => markTaskDone(card));
});

pushButton.addEventListener('pointerdown', (event) => {
  pushButton.setPointerCapture(event.pointerId);
  startPush(event);
});
pushButton.addEventListener('pointerup', stopPush);
pushButton.addEventListener('pointercancel', stopPush);
pushButton.addEventListener('lostpointercapture', stopPush);
pushButton.addEventListener('keydown', (event) => {
  if ((event.key === 'Enter' || event.key === ' ') && !event.repeat) startPush(event);
});
pushButton.addEventListener('keyup', (event) => {
  if (event.key === 'Enter' || event.key === ' ') stopPush();
});
window.addEventListener('blur', stopPush);

document.querySelectorAll('.desktop-icon').forEach((icon) => {
  icon.addEventListener('click', () => showToast(icon.dataset.message));
});

window.addEventListener('resize', updateLayout);

updateLayout();
