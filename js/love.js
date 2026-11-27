/* ============================================================
 * 点击爱心特效
 *
 * 改写自经典 love.js（旋转方块 + 两个圆拼成心形）。
 * 关键改动：绑定从 click 改成 pointerdown，
 * 这样手机触摸、电脑鼠标都能触发（修复手机上点不出爱心的问题）。
 * ============================================================ */
(function (window, document) {
  var hearts = [];

  var css =
    '.click-heart{width:10px;height:10px;position:fixed;background:#f00;' +
    'transform:rotate(45deg);pointer-events:none;z-index:99999;}' +
    '.click-heart:after,.click-heart:before{content:"";width:inherit;height:inherit;' +
    'background:inherit;border-radius:50%;position:fixed;}' +
    '.click-heart:after{top:-5px;}' +
    '.click-heart:before{left:-5px;}';

  var style = document.createElement('style');
  style.appendChild(document.createTextNode(css));
  document.head.appendChild(style);

  function randColor() {
    return 'rgb(' +
      Math.floor(Math.random() * 256) + ',' +
      Math.floor(Math.random() * 256) + ',' +
      Math.floor(Math.random() * 256) + ')';
  }

  function spawnAt(x, y) {
    var color = randColor();
    var el = document.createElement('div');
    el.className = 'click-heart';
    el.style.left = (x - 5) + 'px';
    el.style.top = (y - 5) + 'px';
    el.style.background = color;
    document.body.appendChild(el);
    hearts.push({ el: el, x: x - 5, y: y - 5, scale: 1, alpha: 1, color: color });
  }

  function tick() {
    for (var i = hearts.length - 1; i >= 0; i--) {
      var h = hearts[i];
      h.alpha -= 0.013;
      if (h.alpha <= 0) {
        if (h.el.parentNode) h.el.parentNode.removeChild(h.el);
        hearts.splice(i, 1);
        continue;
      }
      h.y -= 1;
      h.scale += 0.004;
      h.el.style.cssText =
        'left:' + h.x + 'px;top:' + h.y + 'px;opacity:' + h.alpha + ';' +
        'transform:scale(' + h.scale + ',' + h.scale + ') rotate(45deg);' +
        'background:' + h.color + ';z-index:99999;';
    }
    window.requestAnimationFrame(tick);
  }

  function onPointerDown(e) {
    if (typeof e.button === 'number' && e.button !== 0) return;
    spawnAt(e.clientX, e.clientY);
  }

  function onTouchStart(e) {
    var t = e.changedTouches && e.changedTouches[0];
    if (t) spawnAt(t.clientX, t.clientY);
  }

  if (window.PointerEvent) {
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
  } else {
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('mousedown', onPointerDown);
  }

  window.requestAnimationFrame(tick);
})(window, document);
