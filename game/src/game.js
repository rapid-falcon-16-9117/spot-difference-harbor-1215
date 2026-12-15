// Mirror Quay: hunt seven planted lies in each of six painted scenes.
// Classic scripts (levels, scene-painter, audio) load before this file, so
// the game also plays when index.html is opened straight from disk.

const $ = (id) => document.getElementById(id);
const canvases = [$('panel-left'), $('panel-right')];
const contexts = canvases.map((c) => c.getContext('2d'));

const state = {
  levelIndex: 0, found: new Set(), score: 0, combo: 0, mistakes: 0,
  timeLeft: 0, running: false, paused: false, frozenUntil: 0,
  hintAt: null, hintUntil: 0, wrongMarks: [], cursor: { panel: 1, x: 300, y: 220 },
  tools: { hint: 3, freeze: 2, reveal: 1 }, cleared: new Set(), lastTickSecond: -1,
};

function level() { return LEVELS[state.levelIndex]; }
function remaining() { return level().diffs.length - state.found.size; }
function fmtClock(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function startLevel(index, keepScore = true) {
  state.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
  state.found = new Set(); state.combo = 0; state.mistakes = 0;
  state.timeLeft = level().seconds; state.running = true; state.paused = false;
  state.hintAt = null; state.wrongMarks = []; state.frozenUntil = 0;
  state.tools = { hint: 3, freeze: 2, reveal: 1 };
  if (!keepScore) state.score = 0;
  $('overlay').hidden = true;
  say(`${level().blurb} Find all 7.`);
  syncHud(); draw();
}

function say(text) { $('message').textContent = text; }

function syncHud() {
  $('level-line').textContent =
    `Level ${state.levelIndex + 1} of 6 · ${level().name} — ${level().place}`;
  $('remaining').textContent = remaining();
  $('found-line').textContent = `Found ${state.found.size} / ${level().diffs.length}`;
  $('clock').textContent = fmtClock(state.timeLeft);
  $('clock').classList.toggle('low', state.timeLeft <= 20);
  const fill = $('time-fill');
  fill.style.width = `${Math.max(0, (state.timeLeft / level().seconds) * 100)}%`;
  fill.classList.toggle('low', state.timeLeft <= 20);
  $('score-line').textContent =
    `Score ${state.score} · Combo ×${1 + Math.floor(state.combo / 2)} · Mistakes ${state.mistakes}`;
  $('tool-hint').innerHTML = `◉ Hint Lens <b>×${state.tools.hint}</b> <kbd>H</kbd>`;
  $('tool-freeze').innerHTML = `❄ Freeze Clock <b>×${state.tools.freeze}</b> <kbd>F</kbd>`;
  $('tool-reveal').innerHTML = `✦ Reveal One <b>×${state.tools.reveal}</b> <kbd>R</kbd>`;
  $('tool-hint').disabled = state.tools.hint <= 0 || !state.running;
  $('tool-freeze').disabled = state.tools.freeze <= 0 || !state.running;
  $('tool-reveal').disabled = state.tools.reveal <= 0 || !state.running || remaining() <= 0;
  $('tool-pause').innerHTML = state.paused ? '▶ Resume <kbd>P</kbd>' : '❚❚ Pause <kbd>P</kbd>';
  const dotsKey = `${state.levelIndex}|${[...state.cleared].sort().join(',')}`;
  if (syncHud.dotsKey === dotsKey) return;
  syncHud.dotsKey = dotsKey;
  const dots = $('level-dots');
  dots.innerHTML = '';
  LEVELS.forEach((lv, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = `${state.cleared.has(i) ? '✓ ' : ''}${i + 1} ${lv.name}`;
    b.className = i === state.levelIndex ? 'current' : state.cleared.has(i) ? 'cleared' : '';
    b.addEventListener('click', () => startLevel(i));
    dots.appendChild(b);
  });
}

function drawPanel(ctx, alt) {
  paintScene(ctx, level().id, alt);
  const now = performance.now();
  for (const diff of level().diffs) {
    if (!state.found.has(diff.id)) continue;
    ctx.strokeStyle = '#e63946'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(diff.x, diff.y, level().radius + 4, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(diff.x, diff.y, level().radius + 9, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#e63946';
    ctx.beginPath(); ctx.arc(diff.x + level().radius + 2, diff.y - level().radius - 2, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = 'bold 14px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('✓', diff.x + level().radius + 2, diff.y - level().radius + 3);
  }
  if (state.hintAt && now < state.hintUntil) {
    const pulse = 46 + Math.sin(now / 130) * 10;
    ctx.strokeStyle = 'rgba(255,209,102,.95)'; ctx.lineWidth = 5; ctx.setLineDash([10, 8]);
    ctx.beginPath(); ctx.arc(state.hintAt.x, state.hintAt.y, pulse, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
  }
  for (const mark of state.wrongMarks) {
    if (mark.alt !== alt || now - mark.at > 900) continue;
    ctx.strokeStyle = '#e63946'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    const r = 15;
    ctx.beginPath();
    ctx.moveTo(mark.x - r, mark.y - r); ctx.lineTo(mark.x + r, mark.y + r);
    ctx.moveTo(mark.x + r, mark.y - r); ctx.lineTo(mark.x - r, mark.y + r);
    ctx.stroke();
  }
  if (state.cursor.panel === (alt ? 1 : 0) && state.cursorVisible) {
    ctx.strokeStyle = 'rgba(34,48,60,.85)'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(state.cursor.x, state.cursor.y, 17, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(state.cursor.x - 24, state.cursor.y); ctx.lineTo(state.cursor.x - 8, state.cursor.y);
    ctx.moveTo(state.cursor.x + 8, state.cursor.y); ctx.lineTo(state.cursor.x + 24, state.cursor.y);
    ctx.moveTo(state.cursor.x, state.cursor.y - 24); ctx.lineTo(state.cursor.x, state.cursor.y - 8);
    ctx.moveTo(state.cursor.x, state.cursor.y + 8); ctx.lineTo(state.cursor.x, state.cursor.y + 24);
    ctx.stroke();
  }
  if (state.paused) {
    ctx.fillStyle = 'rgba(16,28,43,.72)'; ctx.fillRect(0, 0, PANEL_W, PANEL_H);
    ctx.fillStyle = '#f6ead2'; ctx.font = 'bold 44px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('PAUSED', PANEL_W / 2, PANEL_H / 2);
  }
}

function draw() {
  drawPanel(contexts[0], false);
  drawPanel(contexts[1], true);
}

function registerFind(diff, viaReveal = false) {
  state.found.add(diff.id);
  state.combo += 1;
  const gained = viaReveal ? 40 : 100 * (1 + Math.floor((state.combo - 1) / 2)) + Math.ceil(state.timeLeft / 3);
  state.score += gained;
  sfx.found(state.combo);
  say(remaining()
    ? `Found: ${diff.label}. +${gained} — ${remaining()} still hiding.`
    : `Found: ${diff.label}. That was the last lie!`);
  syncHud(); draw();
  if (remaining() === 0) finishLevel(true);
}

function guess(x, y, alt) {
  if (!state.running || state.paused) return;
  const hit = level().diffs.find((d) =>
    !state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= level().radius + 6);
  if (hit) { registerFind(hit); return; }
  const already = level().diffs.some((d) =>
    state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= level().radius + 6);
  if (already) { say('Already circled — hunt somewhere new.'); return; }
  state.mistakes += 1; state.combo = 0; state.timeLeft = Math.max(0, state.timeLeft - 5);
  state.wrongMarks.push({ x, y, alt, at: performance.now() });
  sfx.wrong();
  say('No difference there. −5 seconds.');
  syncHud(); draw();
  if (state.timeLeft <= 0) finishLevel(false);
}

function starsFor() {
  if (state.mistakes === 0 && state.timeLeft > level().seconds * 0.35) return 3;
  if (state.mistakes <= 2) return 2;
  return 1;
}

function finishLevel(won) {
  state.running = false;
  if (won) {
    state.cleared.add(state.levelIndex);
    const bonus = Math.ceil(state.timeLeft) * 5;
    state.score += bonus;
    sfx.win();
    const last = state.levelIndex === LEVELS.length - 1;
    $('overlay-title').textContent = last ? 'All 42 lies found!' : `${level().name} cleared!`;
    $('overlay-stars').textContent = '★'.repeat(starsFor()) + '☆'.repeat(3 - starsFor());
    $('overlay-body').textContent = last
      ? `Six scenes, 42 differences, final score ${state.score}. The quay mirrors itself again.`
      : `7 of 7 found with ${fmtClock(state.timeLeft)} to spare (+${bonus} time bonus). ` +
        `Mistakes: ${state.mistakes}. Score ${state.score}.`;
    $('overlay-next').textContent = last ? 'Play again from Harbor Dawn' : `Next: ${LEVELS[state.levelIndex + 1].name} →`;
  } else {
    sfx.lose();
    $('overlay-title').textContent = 'Time ran out';
    $('overlay-stars').textContent = '☆☆☆';
    $('overlay-body').textContent =
      `You found ${state.found.size} of 7 in ${level().name}; ${remaining()} ` +
      `${remaining() === 1 ? 'lie' : 'lies'} slipped away. Score ${state.score}.`;
    $('overlay-next').textContent = `Retry ${level().name}`;
  }
  $('overlay').hidden = false;
  syncHud(); draw();
}

function useHint() {
  if (!state.running || state.tools.hint <= 0) return;
  const hidden = level().diffs.filter((d) => !state.found.has(d.id));
  if (!hidden.length) return;
  const target = hidden[Math.floor(Math.random() * hidden.length)];
  state.tools.hint -= 1;
  state.hintAt = { x: target.x, y: target.y };
  state.hintUntil = performance.now() + 2600;
  sfx.hint();
  say('The lens glows around one hiding place…');
  syncHud(); draw();
}
function useFreeze() {
  if (!state.running || state.tools.freeze <= 0) return;
  state.tools.freeze -= 1;
  state.frozenUntil = performance.now() + 10000;
  sfx.hint();
  say('Clock frozen for 10 seconds. Hunt calmly.');
  syncHud();
}
function useReveal() {
  if (!state.running || state.tools.reveal <= 0) return;
  const hidden = level().diffs.filter((d) => !state.found.has(d.id));
  if (!hidden.length) return;
  state.tools.reveal -= 1;
  registerFind(hidden[0], true);
}
function togglePause() {
  if (!state.running) return;
  state.paused = !state.paused;
  say(state.paused ? 'Paused. The lies wait politely.' : 'Back to the hunt.');
  syncHud(); draw();
}
function toggleSound() {
  const muted = sfx.toggleMute();
  $('tool-sound').innerHTML = muted ? '♪ Sound Off <kbd>M</kbd>' : '♪ Sound On <kbd>M</kbd>';
}

canvases.forEach((canvas, panel) => {
  canvas.addEventListener('click', (event) => {
    const box = canvas.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * PANEL_W;
    const y = ((event.clientY - box.top) / box.height) * PANEL_H;
    state.cursor = { panel, x, y };
    guess(x, y, panel === 1);
  });
});
$('tool-hint').addEventListener('click', useHint);
$('tool-freeze').addEventListener('click', useFreeze);
$('tool-reveal').addEventListener('click', useReveal);
$('tool-pause').addEventListener('click', togglePause);
$('tool-sound').addEventListener('click', toggleSound);
$('overlay-next').addEventListener('click', () => {
  const won = remaining() === 0;
  if (won && state.levelIndex < LEVELS.length - 1) startLevel(state.levelIndex + 1);
  else if (won) startLevel(0, false);
  else startLevel(state.levelIndex);
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'h') useHint();
  else if (key === 'f') useFreeze();
  else if (key === 'r') useReveal();
  else if (key === 'p') togglePause();
  else if (key === 'm') toggleSound();
  else if (key === 'tab') {
    event.preventDefault();
    state.cursor.panel = state.cursor.panel ? 0 : 1;
    state.cursorVisible = true; draw();
  } else if (key.startsWith('arrow')) {
    event.preventDefault();
    state.cursorVisible = true;
    const step = event.shiftKey ? 42 : 14;
    if (key === 'arrowleft') state.cursor.x -= step;
    if (key === 'arrowright') state.cursor.x += step;
    if (key === 'arrowup') state.cursor.y -= step;
    if (key === 'arrowdown') state.cursor.y += step;
    state.cursor.x = Math.max(8, Math.min(PANEL_W - 8, state.cursor.x));
    state.cursor.y = Math.max(8, Math.min(PANEL_H - 8, state.cursor.y));
    draw();
  } else if (key === 'enter' || key === ' ') {
    if (document.activeElement?.tagName === 'BUTTON' && key === ' ') return;
    event.preventDefault();
    guess(state.cursor.x, state.cursor.y, state.cursor.panel === 1);
  } else if (/^[1-6]$/.test(key)) startLevel(Number(key) - 1);
});

let previous = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - previous) / 1000);
  previous = now;
  if (state.running && !state.paused && now >= state.frozenUntil) {
    state.timeLeft -= dt;
    const whole = Math.ceil(state.timeLeft);
    if (whole <= 10 && whole > 0 && whole !== state.lastTickSecond) {
      state.lastTickSecond = whole; sfx.tick();
    }
    if (state.timeLeft <= 0) { state.timeLeft = 0; syncHud(); finishLevel(false); }
    else syncHud();
  }
  if (state.hintAt && now < state.hintUntil) draw();
  else if (state.hintAt) { state.hintAt = null; draw(); }
  if (state.wrongMarks.some((m) => now - m.at <= 900)) draw();
  requestAnimationFrame(frame);
}

// Screenshot presets: ?shot=cover|garden|fair|cleared stages a real mid-hunt
// state of this same game so the maker can photograph it honestly.
function stageShot(name) {
  const presets = {
    cover: { level: 0, found: ['sail', 'tower', 'buoy'], time: 107, score: 1240, combo: 3 },
    garden: { level: 2, found: ['flowers', 'apples'], time: 84, score: 2860, combo: 2, hint: 'fountain' },
    fair: { level: 5, found: ['wheel', 'tent', 'ticket', 'firework', 'balloons'], time: 41, score: 7410, combo: 5 },
    cleared: { level: 3, found: 'all', time: 58, score: 5120, combo: 7 },
  };
  const preset = presets[name];
  if (!preset) return false;
  startLevel(preset.level, false);
  const ids = preset.found === 'all' ? level().diffs.map((d) => d.id) : preset.found;
  ids.forEach((id) => state.found.add(id));
  state.timeLeft = preset.time; state.score = preset.score; state.combo = preset.combo;
  if (preset.hint) {
    const target = level().diffs.find((d) => d.id === preset.hint);
    state.hintAt = { x: target.x, y: target.y };
    state.hintUntil = performance.now() + 600000;
    state.tools.hint = 2;
  }
  if (preset.found === 'all') { state.cleared = new Set([0, 1, 2, 3]); finishLevel(true); }
  else { say(`Found ${state.found.size} of 7 — ${remaining()} still hiding in ${level().name}.`); syncHud(); draw(); }
  return true;
}

const shot = new URLSearchParams(location.search).get('shot');
if (!shot || !stageShot(shot)) startLevel(0, false);
requestAnimationFrame(frame);
