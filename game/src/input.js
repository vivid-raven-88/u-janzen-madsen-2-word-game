// WORDMELT input — keyboard and mouse. Physical keyboard typing, Backspace
// and Enter, plus a clickable on-screen keyboard so the game plays fully
// with a mouse too. All input funnels into the same three game calls.
globalThis.WM_INPUT = (function () {
  const ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];

  function buildKeyboard(onLetter, onBackspace, onEnter) {
    const board = document.getElementById('keyboard');
    board.innerHTML = '';
    for (const row of ROWS) {
      const rowEl = document.createElement('div');
      rowEl.className = 'kb-row';
      for (const letter of row) {
        const key = document.createElement('button');
        key.type = 'button';
        key.className = 'key';
        key.textContent = letter;
        key.addEventListener('click', () => onLetter(letter));
        rowEl.appendChild(key);
      }
      if (row === 'ZXCVBNM') {
        const back = document.createElement('button');
        back.type = 'button';
        back.className = 'key wide';
        back.textContent = '⌫';
        back.addEventListener('click', onBackspace);
        rowEl.appendChild(back);
        const enter = document.createElement('button');
        enter.type = 'button';
        enter.className = 'key wide enter';
        enter.textContent = 'ENTER';
        enter.addEventListener('click', onEnter);
        rowEl.appendChild(enter);
      }
      board.appendChild(rowEl);
    }
  }

  function bindPhysicalKeyboard(onLetter, onBackspace, onEnter, isPlaying) {
    document.addEventListener('keydown', (event) => {
      if (!isPlaying()) return;
      if (/^[a-zA-Z]$/.test(event.key)) {
        onLetter(event.key.toUpperCase());
        event.preventDefault();
      } else if (event.key === 'Backspace') {
        onBackspace();
        event.preventDefault();
      } else if (event.key === 'Enter') {
        onEnter();
        event.preventDefault();
      }
    });
  }

  return { buildKeyboard, bindPhysicalKeyboard };
})();
