// WORDMELT rendering — everything the player sees. Reads the game state
// and updates the DOM; it never changes the state. Tiles, HUD, melt bar,
// messages and the four screens (title, how-to, win, loss) live here.
globalThis.WM_RENDER = (function () {
  const $ = (id) => document.getElementById(id);

  let lastMeltedCount = -1;
  let lastTyped = null;
  let lastFlash = null;

  function livesText(lives) {
    let out = '';
    for (let i = 0; i < 3; i += 1) out += i < lives ? '♥' : '♡';
    return out;
  }

  function renderHud(state) {
    $('hud-score').textContent = String(state.score);
    $('hud-round').textContent = `${state.round} / ${globalThis.WM_GAME.TOTAL_ROUNDS}`;
    $('hud-lives').textContent = livesText(state.lives);
    $('hud-streak').textContent = state.streak > 1 ? `STREAK x${state.streak}` : '';
  }

  // One tile per letter. A tile shows its letter until it melts into a
  // droplet; a letter the player typed shows in the tile instead, so the
  // row is both the word and the answer sheet.
  function renderTiles(state) {
    const box = $('tiles');
    const meltedCount = state.melted.size;
    if (box.childElementCount !== state.word.length || lastTyped !== state.typed || meltedCount !== lastMeltedCount) {
      box.innerHTML = '';
      for (let i = 0; i < state.word.length; i += 1) {
        const tile = document.createElement('div');
        tile.className = 'tile';
        const typedLetter = state.typed[i];
        if (typedLetter) {
          tile.textContent = typedLetter;
          tile.classList.add('typed');
        } else if (state.melted.has(i)) {
          tile.classList.add('melted');
          const drop = document.createElement('span');
          drop.className = 'drop';
          tile.appendChild(drop);
        } else {
          tile.textContent = state.word[i];
        }
        box.appendChild(tile);
      }
      lastTyped = state.typed;
      lastMeltedCount = meltedCount;
    }
  }

  function renderMeltBar(state, now) {
    const remaining = 1 - globalThis.WM_GAME.meltFraction(state, now);
    const fill = $('melt-fill');
    fill.style.width = `${Math.max(0, Math.round(remaining * 100))}%`;
    fill.classList.toggle('low', remaining < 0.3);
    $('melt-label').textContent = state.roundOverAt !== 0
      ? '—'
      : `${Math.max(0, Math.ceil((state.meltDurationMs * remaining) / 1000))}s left`;
  }

  function setMessage(text) {
    $('message').textContent = text;
  }

  function showPointsPop(points) {
    const pop = $('points-pop');
    pop.textContent = `+${points}`;
    pop.classList.remove('show');
    void pop.offsetWidth; // restart the pop animation
    pop.classList.add('show');
  }

  function flashTiles(kind) {
    const box = $('tiles');
    box.classList.remove('flash-good', 'flash-bad');
    if (kind === 'good') box.classList.add('flash-good');
    if (kind === 'bad') box.classList.add('flash-bad');
    lastFlash = kind;
  }

  function clearFlash() {
    $('tiles').classList.remove('flash-good', 'flash-bad');
    lastFlash = null;
  }

  function showOverlay(name) {
    const names = ['title', 'howto', 'win', 'loss'];
    for (const n of names) {
      const el = $(`overlay-${n}`);
      if (el) el.classList.toggle('hidden', n !== name);
    }
  }

  function hideOverlays() {
    showOverlay('');
  }

  function fillEndStats(state, prefix) {
    $(`${prefix}-score`).textContent = String(state.score);
    $(`${prefix}-saved`).textContent = `${state.wordsSaved} / ${globalThis.WM_GAME.TOTAL_ROUNDS}`;
    $(`${prefix}-streak`).textContent = String(state.bestStreak);
    $(`${prefix}-accuracy`).textContent = `${globalThis.WM_GAME.accuracy(state)}%`;
  }

  function showWin(state) {
    fillEndStats(state, 'win');
    showOverlay('win');
  }

  function showLoss(state) {
    fillEndStats(state, 'loss');
    $('loss-round').textContent = `${state.round} / ${globalThis.WM_GAME.TOTAL_ROUNDS}`;
    showOverlay('loss');
  }

  function showTitle(bestScore) {
    $('title-best').textContent = bestScore > 0 ? `Best score: ${bestScore}` : '';
    showOverlay('title');
  }

  function resetFrameCache() {
    lastMeltedCount = -1;
    lastTyped = null;
    lastFlash = null;
  }

  return {
    renderHud,
    renderTiles,
    renderMeltBar,
    setMessage,
    showPointsPop,
    flashTiles,
    clearFlash,
    showOverlay,
    hideOverlays,
    showWin,
    showLoss,
    showTitle,
    resetFrameCache,
  };
})();
