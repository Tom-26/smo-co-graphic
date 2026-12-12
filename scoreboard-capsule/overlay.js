(() => {
  'use strict';
  const board = Scoreboard.createBoard(document.getElementById('overlayBoard'));
  const warning = document.getElementById('overlayConnection');
  let connected = false;
  const client = Scoreboard.connect(state => {
    connected = true;
    document.body.classList.toggle('overlay-hidden', !state.visible);
    board.update(state, client.remaining());
  }, online => {
    if (!warning) return;
    warning.hidden = online;
    warning.textContent = connected ? 'НЕТ СВЯЗИ С ПУЛЬТОМ' : 'ПОДКЛЮЧЕНИЕ К ПУЛЬТУ';
  });
  function frame() {
    if (client.state) board.tick(client.remaining());
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
