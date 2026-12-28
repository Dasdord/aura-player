/*
 * Плеер не смог даже начать работу: устаревший движок браузера или повреждённые файлы.
 * Обычный скрипт без новых возможностей языка: он должен выполниться там, где основной не смог.
 */
(function () {
  var reason = '';
  function note(e) {
    if (reason) return;
    var error = e.reason || e.error;
    var file = e.target && (e.target.src || e.target.href);
    reason = String((error && error.message) || e.message || error || (file ? 'Не загрузился файл ' + String(file).split('/').pop() : ''));
  }
  function show() {
    var root = document.getElementById('root');
    if (!root || root.firstChild) return;
    var box = document.createElement('div');
    box.style.cssText = 'box-sizing:border-box;max-width:460px;margin:0 auto;padding:22vh 24px 24px;font:15px/1.5 system-ui,sans-serif;color:#f4f4f8;text-align:center';
    var add = function (tag, text, css) {
      var el = document.createElement(tag);
      el.textContent = text;
      el.style.cssText = css;
      box.appendChild(el);
      return el;
    };
    add('h1', 'Плеер не запустился', 'font-size:22px;margin:0 0 12px');
    add('p', 'Музыка и плейлисты не удалены. Закройте Aura и откройте снова. Если не помогло, обновите систему: на Android — «Android System WebView» и Chrome в Google Play, на Windows — Microsoft Edge WebView2, на iPhone — iOS.', 'margin:0 0 16px;opacity:.75');
    if (reason) add('p', reason, 'margin:0 0 20px;font:13px/1.4 monospace;opacity:.6;word-break:break-word;user-select:text;-webkit-user-select:text');
    add('button', 'Попробовать снова', 'padding:12px 24px;border:0;border-radius:999px;background:#a78bfa;color:#15101f;font:600 15px system-ui,sans-serif').onclick = function () {
      location.reload();
    };
    document.body.style.background = '#0b0b10';
    root.appendChild(box);
  }
  window.addEventListener('error', note, true);
  window.addEventListener('unhandledrejection', note);
  window.addEventListener('load', function () {
    // Интерфейс появляется сразу после загрузки: пустая страница с ошибкой — уже не запустится
    setTimeout(function () {
      if (reason) show();
    }, 1500);
    setTimeout(show, 15000);
  });
})();
