const story = document.querySelector('#launch-sequence');
const stage = document.querySelector('#stage');
const orbitRings = document.querySelector('#orbit-rings');
const progressRail = document.querySelector('#progress-rail');
const progressFill = document.querySelector('#progress-fill');
const progressValue = document.querySelector('#progress-value');
const stageState = document.querySelector('#stage-state');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let framePending = false;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function easeInOutCubic(value) {
  return value < 0.5
    ? 4 * value * value * value
    : 1 - Math.pow(-2 * value + 2, 3) / 2;
}

function updateScene() {
  framePending = false;

  const storyTop = story.getBoundingClientRect().top + window.scrollY;
  const travel = Math.max(0, story.offsetHeight - window.innerHeight);
  const end = storyTop + travel;
  const hasReached = window.scrollY >= storyTop;
  const hasFinished = travel === 0 || window.scrollY >= end;
  const progress = travel > 0
    ? clamp((window.scrollY - storyTop) / travel, 0, 1)
    : 0;

  const reduced = reducedMotion.matches;
  const pinned = !reduced && hasReached && !hasFinished;
  const complete = !reduced && hasFinished && hasReached;

  stage.classList.toggle('is-pinned', pinned);
  stage.classList.toggle('is-complete', complete);

  const peakScale = window.matchMedia('(max-width: 680px)').matches ? 1.18 : 1.58;
  const growEnd = 0.72;
  const scale = reduced
    ? 1
    : progress <= growEnd
      ? 1 + (peakScale - 1) * easeInOutCubic(progress / growEnd)
      : peakScale + (1 - peakScale) * easeInOutCubic((progress - growEnd) / (1 - growEnd));
  const rotation = reduced ? 0 : 900 * progress;

  const radians = rotation * Math.PI / 180;
  const cosine = Math.cos(radians) * scale;
  const sine = Math.sin(radians) * scale;
  const offsetX = 300 - cosine * 300 + sine * 300;
  const offsetY = 300 - sine * 300 - cosine * 300;
  orbitRings.setAttribute(
    'transform',
    `matrix(${cosine} ${sine} ${-sine} ${cosine} ${offsetX} ${offsetY})`
  );

  const percent = Math.round(progress * 100);
  progressFill.style.width = `${percent}%`;
  progressRail.setAttribute('aria-valuenow', String(percent));
  progressValue.textContent = `${percent}%`;

  if (reduced) {
    stageState.textContent = 'Reduced motion: the scene stays in normal flow';
  } else if (pinned) {
    stageState.textContent = 'Pinned to the viewport. Scroll controls the motion.';
  } else if (complete) {
    stageState.textContent = 'Released. The page continues in normal flow.';
  } else {
    stageState.textContent = 'Scroll until the scene reaches you';
  }
}

function scheduleUpdate() {
  if (framePending) return;
  framePending = true;
  window.requestAnimationFrame(updateScene);
}

window.addEventListener('scroll', scheduleUpdate, { passive: true });
window.addEventListener('resize', scheduleUpdate, { passive: true });
reducedMotion.addEventListener('change', scheduleUpdate);
updateScene();
