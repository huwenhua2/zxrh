// 暗色模式：基于 localStorage + 系统偏好
(function () {
  var KEY = 'hu-blog-theme';
  var saved = localStorage.getItem(KEY);
  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  var theme = saved || (prefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', theme);

  function applyHljsTheme(t) {
    var light = document.getElementById('hljs-light');
    var dark = document.getElementById('hljs-dark');
    if (!light || !dark) return;
    if (t === 'dark') { light.disabled = true; dark.disabled = false; }
    else { light.disabled = false; dark.disabled = true; }
  }
  applyHljsTheme(theme);

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('theme-toggle');
    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
    if (!btn) return;

    function refreshIcon() {
      var t = document.documentElement.getAttribute('data-theme');
      btn.textContent = t === 'dark' ? '☀️' : '🌙';
    }
    refreshIcon();

    btn.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme');
      var next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem(KEY, next);
      applyHljsTheme(next);
      refreshIcon();
    });
  });
})();
