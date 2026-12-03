// WORDMELT screenshot presets — drives the game into a fixed, readable
// state for each screenshot, so every shot is a real render of the game
// running, not a mock. Used with ?shot=start|play|win|loss (and ?seed=).
// The play shot is the cover: a round in progress, the word half melted,
// the score and lives visible, big readable tiles.
globalThis.WM_SHOTS = (function () {
  function applyShot(state, shot, now) {
    const game = globalThis.WM_GAME;
    const render = globalThis.WM_RENDER;
    if (shot === 'start') {
      render.showOverlay('howto');
      render.setMessage('Read the rules, then press START.');
      return;
    }
    if (shot === 'play') {
      // A mid-game moment: round 3, word BRAVE, two letters already
      // melted, two typed, score 240, streak 2, three lives.
      game.startGame(state);
      render.hideOverlays();
      state.round = 3;
      state.word = 'BRAVE';
      state.usedWords = new Set(['ABLE', 'MOON', 'BRAVE']);
      state.meltOrder = [2, 4, 0, 1, 3];
      state.melted = new Set([2, 4]);
      state.typed = 'BR';
      state.score = 240;
      state.streak = 2;
      state.bestStreak = 2;
      state.wordsSaved = 2;
      state.lives = 3;
      state.meltStartedAt = now - 3800;
      state.meltDurationMs = 8000;
      state.roundOverAt = 0;
      render.resetFrameCache();
      render.renderHud(state);
      render.renderTiles(state);
      render.setMessage('The word is melting — type it before it drips away!');
      return;
    }
    if (shot === 'win') {
      game.startGame(state);
      state.screen = 'win';
      state.round = 10;
      state.score = 1240;
      state.wordsSaved = 9;
      state.wordsLost = 1;
      state.bestStreak = 5;
      state.guesses = 10;
      state.correctGuesses = 9;
      state.lives = 2;
      render.renderHud(state);
      render.showWin(state);
      return;
    }
    if (shot === 'loss') {
      game.startGame(state);
      state.screen = 'loss';
      state.round = 6;
      state.score = 410;
      state.wordsSaved = 4;
      state.wordsLost = 3;
      state.bestStreak = 3;
      state.guesses = 7;
      state.correctGuesses = 4;
      state.lives = 0;
      state.lastWord = 'GARDEN';
      render.renderHud(state);
      render.showLoss(state);
      return;
    }
  }

  return { applyShot };
})();
