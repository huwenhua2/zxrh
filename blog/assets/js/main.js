// 首页逻辑：加载文章索引、标签筛选、搜索
(function () {
  var listEl = document.getElementById('post-list');
  var searchInput = document.getElementById('search-input');
  var tagListEl = document.getElementById('tag-list');

  var allPosts = [];
  var currentTag = 'all';
  var currentKeyword = '';

  function escapeHTML(str) {
    return String(str || '').replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function formatDate(s) {
    if (!s) return '';
    var d = new Date(s);
    if (isNaN(d.getTime())) return s;
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function render() {
    var keyword = currentKeyword.trim().toLowerCase();
    var filtered = allPosts.filter(function (p) {
      var tagOk = currentTag === 'all' || (p.tags || []).indexOf(currentTag) !== -1;
      if (!tagOk) return false;
      if (!keyword) return true;
      var hay = (p.title + ' ' + (p.summary || '') + ' ' + (p.tags || []).join(' ')).toLowerCase();
      return hay.indexOf(keyword) !== -1;
    });

    if (!filtered.length) {
      listEl.innerHTML = '<p class="empty">没有匹配的文章 :(</p>';
      return;
    }

    listEl.innerHTML = filtered.map(function (p) {
      var tagsHtml = (p.tags || []).map(function (t) {
        return '<span>#' + escapeHTML(t) + '</span>';
      }).join('');
      var url = './post.html?slug=' + encodeURIComponent(p.slug);
      return [
        '<a class="post-card" href="' + url + '">',
          '<h2>' + escapeHTML(p.title) + '</h2>',
          '<div class="post-meta">',
            '<span>📅 ' + escapeHTML(formatDate(p.date)) + '</span>',
            p.author ? '<span class="dot">·</span><span>✍️ ' + escapeHTML(p.author) + '</span>' : '',
            p.readingTime ? '<span class="dot">·</span><span>⏱ ' + escapeHTML(p.readingTime) + '</span>' : '',
          '</div>',
          '<p>' + escapeHTML(p.summary || '') + '</p>',
          tagsHtml ? '<div class="card-tags">' + tagsHtml + '</div>' : '',
        '</a>'
      ].join('');
    }).join('');
  }

  function renderTags() {
    var tagSet = {};
    allPosts.forEach(function (p) {
      (p.tags || []).forEach(function (t) { tagSet[t] = (tagSet[t] || 0) + 1; });
    });
    var tags = Object.keys(tagSet).sort();
    var html = '<button class="tag ' + (currentTag === 'all' ? 'active' : '') + '" data-tag="all">全部</button>';
    html += tags.map(function (t) {
      return '<button class="tag' + (currentTag === t ? ' active' : '') +
        '" data-tag="' + escapeHTML(t) + '">' + escapeHTML(t) + ' (' + tagSet[t] + ')</button>';
    }).join('');
    tagListEl.innerHTML = html;
  }

  tagListEl.addEventListener('click', function (e) {
    var btn = e.target.closest('.tag');
    if (!btn) return;
    currentTag = btn.dataset.tag;
    renderTags();
    render();
  });

  searchInput.addEventListener('input', function (e) {
    currentKeyword = e.target.value;
    render();
  });

  fetch('./posts/posts.json', { cache: 'no-cache' })
    .then(function (r) {
      if (!r.ok) throw new Error('加载失败 ' + r.status);
      return r.json();
    })
    .then(function (data) {
      allPosts = (data || []).slice().sort(function (a, b) {
        return (b.date || '').localeCompare(a.date || '');
      });
      renderTags();
      render();
    })
    .catch(function (err) {
      listEl.innerHTML = '<p class="empty">无法加载文章列表：' + escapeHTML(err.message) +
        '<br/><small>提示：请通过本地服务器访问（见 README），不要直接双击打开 <code>file://</code>。</small></p>';
    });
})();
