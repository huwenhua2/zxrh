// 详情页逻辑：根据 ?slug=xxx 拉取 markdown 渲染
(function () {
  var articleEl = document.getElementById('post-article');

  function escapeHTML(str) {
    return String(str || '').replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function formatDate(s) {
    if (!s) return '';
    var d = new Date(s);
    if (isNaN(d.getTime())) return s;
    return d.getFullYear() + '-' +
      String(d.getMonth() + 1).padStart(2, '0') + '-' +
      String(d.getDate()).padStart(2, '0');
  }

  function getSlug() {
    var params = new URLSearchParams(window.location.search);
    return params.get('slug');
  }

  function renderError(msg) {
    articleEl.innerHTML = '<p class="empty">' + escapeHTML(msg) + '</p>';
  }

  var slug = getSlug();
  if (!slug) { renderError('缺少文章参数'); return; }
  // 校验 slug，防止路径穿越
  if (!/^[a-zA-Z0-9_-]+$/.test(slug)) { renderError('非法的文章标识'); return; }

  // 配置 marked + highlight.js
  if (window.marked && window.hljs) {
    marked.setOptions({
      gfm: true,
      breaks: false,
      highlight: function (code, lang) {
        try {
          if (lang && hljs.getLanguage(lang)) {
            return hljs.highlight(code, { language: lang }).value;
          }
          return hljs.highlightAuto(code).value;
        } catch (e) { return code; }
      }
    });
  }

  Promise.all([
    fetch('./posts/posts.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }),
    fetch('./posts/' + slug + '.md', { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error('文章不存在');
      return r.text();
    })
  ]).then(function (results) {
    var meta = (results[0] || []).find(function (p) { return p.slug === slug; }) || {};
    var md = results[1] || '';

    var title = meta.title || slug;
    document.title = title + ' · Hu\'s Blog';

    var headerHtml = [
      '<h1>' + escapeHTML(title) + '</h1>',
      '<div class="post-meta">',
        meta.date ? '<span>📅 ' + escapeHTML(formatDate(meta.date)) + '</span>' : '',
        meta.author ? '<span class="dot">·</span><span>✍️ ' + escapeHTML(meta.author) + '</span>' : '',
        meta.readingTime ? '<span class="dot">·</span><span>⏱ ' + escapeHTML(meta.readingTime) + '</span>' : '',
        (meta.tags || []).length ?
          '<span class="dot">·</span><span>🏷 ' +
          (meta.tags || []).map(function (t) { return '#' + escapeHTML(t); }).join(' ') +
          '</span>' : '',
      '</div>'
    ].join('');

    var bodyHtml = window.marked ? marked.parse(md) : '<pre>' + escapeHTML(md) + '</pre>';
    articleEl.innerHTML = headerHtml + bodyHtml;
  }).catch(function (err) {
    renderError('加载失败：' + err.message);
  });
})();
