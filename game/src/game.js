// WORDMELT game logic — the state machine. No DOM here: this file only
// knows rounds, words, melting letters, lives and score. Rendering lives
// in render.js, input in input.js.
//
// The twist: a round's word is shown whole, then its letters MELT away one
// by one while the player types. A melted letter is gone from the screen —
// the player must remember it. Type the whole word before it melts away.
//
// Screens: 'title' -> 'playing' -> 'win' | 'loss'. A round is won by typing
// the word, lost by a wrong guess or by letting it melt completely.
globalThis.WM_GAME = (function () {
  const TOTAL_ROUNDS = 10;
  const START_LIVES = 3;
  const BASE_MELT_MS = 9000; // round 1 melt time
  const MELT_STEP_MS = 500; // melt gets faster each round
  const MIN_MELT_MS = 4200;

  function meltTimeMs(round) {
    return Math.max(MIN_MELT_MS, BASE_MELT_MS - (round - 1) * MELT_STEP_MS);
  }

  function createGame(seed) {
    return {
      seed,
      rng: globalThis.WM_RNG.makeRng(seed),
      screen: 'title',
      round: 0,
      score: 0,
      lives: START_LIVES,
      streak: 0,
      bestStreak: 0,
      wordsSaved: 0,
      wordsLost: 0,
      guesses: 0,
      correctGuesses: 0,
      word: '',
      usedWords: new Set(),
      meltOrder: [], // tile indexes in the order they melt
      melted: new Set(), // tile indexes already melted
      typed: '', // letters the player has typed this round
      meltStartedAt: 0,
      meltDurationMs: 0,
      roundOverAt: 0, // timestamp when the round-end pause finishes
      lastResult: null, // 'correct' | 'wrong' | 'melted' | null
      lastWord: '', // the word of the round that just ended
      lastPoints: 0,
      flash: null, // 'good' | 'bad' | null, consumed by the renderer
    };
  }

  function startGame(state) {
    state.screen = 'playing';
    state.round = 0;
    state.score = 0;
    state.lives = START_LIVES;
    state.streak = 0;
    state.bestStreak = 0;
    state.wordsSaved = 0;
    state.wordsLost = 0;
    state.guesses = 0;
    state.correctGuesses = 0;
    state.usedWords = new Set();
    state.lastResult = null;
    startRound(state, Date.now());
  }

  function startRound(state, now) {
    state.round += 1;
    const length = globalThis.WM_ROUND_LENGTHS[state.round - 1];
    const list = globalThis.WM_WORDS[length];
    state.word = globalThis.WM_RNG.pickFresh(state.rng, list, state.usedWords);
    state.usedWords.add(state.word);
    // Melt order is random (seeded): the twist is you never know which
    // letter drips away next.
    state.meltOrder = globalThis.WM_RNG.shuffled(
      state.rng,
      state.word.split('').map((_, i) => i),
    );
    state.melted = new Set();
    state.typed = '';
    state.meltStartedAt = now;
    state.meltDurationMs = meltTimeMs(state.round);
    state.roundOverAt = 0;
    state.lastResult = null;
    state.lastPoints = 0;
    state.flash = null;
  }

  // Melt the letters whose time has come. Returns 'melted-out' when the
  // last letter drips away, otherwise 'melting'.
  function advanceMelt(state, now) {
    if (state.screen !== 'playing' || state.roundOverAt !== 0) return 'idle';
    const elapsed = now - state.meltStartedAt;
    const perLetter = state.meltDurationMs / state.word.length;
    const due = Math.min(state.word.length, Math.floor(elapsed / perLetter));
    for (let i = 0; i < due; i += 1) state.melted.add(state.meltOrder[i]);
    if (state.melted.size >= state.word.length) return 'melted-out';
    return 'melting';
  }

  function meltFraction(state, now) {
    if (state.meltDurationMs === 0) return 0;
    return Math.min(1, (now - state.meltStartedAt) / state.meltDurationMs);
  }

  function typeLetter(state, letter) {
    if (state.screen !== 'playing' || state.roundOverAt !== 0) return;
    if (state.typed.length >= state.word.length) return;
    state.typed += letter.toUpperCase();
  }

  function eraseLetter(state) {
    if (state.screen !== 'playing' || state.roundOverAt !== 0) return;
    state.typed = state.typed.slice(0, -1);
  }

  // Submit the typed guess. Returns 'correct' | 'wrong' | 'incomplete'.
  function submitGuess(state, now) {
    if (state.screen !== 'playing' || state.roundOverAt !== 0) return 'incomplete';
    if (state.typed.length !== state.word.length) return 'incomplete';
    state.guesses += 1;
    state.lastWord = state.word;
    if (state.typed === state.word) {
      state.correctGuesses += 1;
      state.wordsSaved += 1;
      state.streak += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
      // Points: word length, speed bonus for what is left unmelted,
      // and a streak bonus. Fast fingers that remember well earn more.
      const remaining = 1 - meltFraction(state, now);
      const points = state.word.length * 10
        + Math.round(remaining * 100)
        + (state.streak - 1) * 10;
      state.score += points;
      state.lastPoints = points;
      state.lastResult = 'correct';
      state.flash = 'good';
      state.roundOverAt = now + 1400;
      return 'correct';
    }
    return loseRound(state, now, 'wrong');
  }

  // A round is lost by a wrong guess or by the word melting away entirely.
  function loseRound(state, now, why) {
    state.wordsLost += 1;
    state.streak = 0;
    state.lives -= 1;
    state.lastWord = state.word;
    state.lastPoints = 0;
    state.lastResult = why; // 'wrong' or 'melted'
    state.flash = 'bad';
    state.roundOverAt = now + 1800;
    return why;
  }

  // Called by the main loop once the round-end pause is over.
  function advanceRound(state, now) {
    if (state.roundOverAt === 0 || now < state.roundOverAt) return;
    state.roundOverAt = 0;
    if (state.lives <= 0) {
      state.screen = 'loss';
      return;
    }
    if (state.round >= TOTAL_ROUNDS) {
      state.screen = 'win';
      return;
    }
    startRound(state, now);
  }

  function accuracy(state) {
    if (state.guesses === 0) return 100;
    return Math.round((state.correctGuesses / state.guesses) * 100);
  }

  return {
    TOTAL_ROUNDS,
    START_LIVES,
    meltTimeMs,
    createGame,
    startGame,
    startRound,
    advanceMelt,
    meltFraction,
    typeLetter,
    eraseLetter,
    submitGuess,
    loseRound,
    advanceRound,
    accuracy,
  };
})();
