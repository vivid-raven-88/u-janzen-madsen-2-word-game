// WORDMELT bootstrap — wires the state machine, the renderer and the
// input together and runs the frame loop. One rAF loop drives the melt
// timer, the round-end pauses and the win/loss screens.
//
// URL params: ?seed=N (default 7) for a deterministic game,
// ?shot=start|play|win|loss to jump straight into a screenshot state.
(function () {
  const params = new URLSearchParams(window.location.search);
  const seed = Number(params.get('seed') || '7') || 7;
  const shot = params.get('shot') || '';

  const game = globalThis.WM_GAME;
  const render = globalThis.WM_RENDER;
  const state = game.createGame(seed);

  const BEST_KEY = 'wordmelt-best-score';
  function bestScore() {
    try {
      return Number(window.localStorage.getItem(BEST_KEY) || '0') || 0;
    } catch {
      return 0;
    }
  }
  function saveBestScore(score) {
    try {
      if (score > bestScore()) window.localStorage.setItem(BEST_KEY, String(score));
    } catch {
      // storage unavailable: the game plays on without a best score.
    }
  }

  function isPlaying() {
    return state.screen === 'playing';
  }

  function onLetter(letter) {
    if (!isPlaying()) return;
    game.typeLetter(state, letter);
    render.renderTiles(state);
    if (state.typed.length === state.word.length) submit();
  }

  function onBackspace() {
    if (!isPlaying()) return;
    game.eraseLetter(state);
    render.renderTiles(state);
  }

  function onEnter() {
    if (!isPlaying()) return;
    submit();
  }

  function submit() {
    const now = Date.now();
    const result = game.submitGuess(state, now);
    if (result === 'correct') {
      render.flashTiles('good');
      render.showPointsPop(state.lastPoints);
      render.setMessage(`Saved! +${state.lastPoints} points — "${state.lastWord}"`);
    } else if (result === 'wrong') {
      render.flashTiles('bad');
      render.setMessage(`Nope — the word was "${state.lastWord}". A life melts away.`);
    } else if (result === 'incomplete') {
      // Only scold when the round is actually live: during the round-end
      // pause submitGuess also returns 'incomplete', but an Enter then is
      // just a stray keypress, not a half-typed word.
      if (state.roundOverAt === 0) render.setMessage('Type the whole word first!');
    }
    render.renderHud(state);
  }

  // The default hint is written once per round only. Writing it every
  // frame would instantly clobber event messages such as "Type the whole
  // word first!" (submit's 'incomplete' result leaves lastResult null).
  let defaultMessageRound = 0;

  function frame(now) {
    if (state.screen === 'playing') {
      const melt = game.advanceMelt(state, Date.now());
      if (melt === 'melted-out') {
        game.loseRound(state, Date.now(), 'melted');
        render.flashTiles('bad');
        render.setMessage(`It melted away — the word was "${state.lastWord}".`);
        render.renderHud(state);
      }
      game.advanceRound(state, Date.now());
      if (state.screen === 'win') {
        saveBestScore(state.score);
        render.showWin(state);
      } else if (state.screen === 'loss') {
        saveBestScore(state.score);
        render.showLoss(state);
      } else if (state.roundOverAt === 0 && state.lastResult === null
        && defaultMessageRound !== state.round) {
        render.setMessage('The word is melting — type it before it drips away!');
        defaultMessageRound = state.round;
      }
      render.renderTiles(state);
      render.renderMeltBar(state, Date.now());
      render.renderHud(state);
    }
    window.requestAnimationFrame(frame);
  }

  function startPlaying() {
    render.hideOverlays();
    render.resetFrameCache();
    render.clearFlash();
    game.startGame(state);
    defaultMessageRound = state.round;
    render.renderHud(state);
    render.setMessage('The word is melting — type it before it drips away!');
  }

  // Buttons.
  document.getElementById('btn-start').addEventListener('click', startPlaying);
  document.getElementById('btn-howto').addEventListener('click', () => render.showOverlay('howto'));
  document.getElementById('btn-howto-close').addEventListener('click', () => render.showTitle(bestScore()));
  document.getElementById('btn-help').addEventListener('click', () => render.showOverlay('howto'));
  document.getElementById('btn-restart').addEventListener('click', startPlaying);
  document.getElementById('btn-again-win').addEventListener('click', startPlaying);
  document.getElementById('btn-again-loss').addEventListener('click', startPlaying);

  // Input.
  globalThis.WM_INPUT.buildKeyboard(onLetter, onBackspace, onEnter);
  globalThis.WM_INPUT.bindPhysicalKeyboard(onLetter, onBackspace, onEnter, isPlaying);

  // First paint.
  render.showTitle(bestScore());
  render.renderHud(state);

  // Screenshot mode: jump straight into a fixed state.
  if (shot) globalThis.WM_SHOTS.applyShot(state, shot, Date.now());

  window.requestAnimationFrame(frame);
})();
