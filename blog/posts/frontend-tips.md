# 我常用的几个前端小技巧

这些都是项目里反复用到的"小招数"，不复杂，但很实用。

## 1. 防抖与节流

```js
// 防抖：停止操作 N 毫秒后才触发
function debounce(fn, delay = 300) {
  let timer = null;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// 节流：每 N 毫秒最多触发一次
function throttle(fn, gap = 300) {
  let last = 0;
  return function (...args) {
    const now = Date.now();
    if (now - last >= gap) {
      last = now;
      fn.apply(this, args);
    }
  };
}
```

应用场景：
- 搜索框输入 → **防抖**
- 滚动监听、拖拽 → **节流**

## 2. Intersection Observer 实现懒加载

```js
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      const img = e.target;
      img.src = img.dataset.src;
      io.unobserve(img);
    }
  });
});

document.querySelectorAll('img[data-src]').forEach((img) => io.observe(img));
```

比 `scroll` 监听效率高得多，不再需要手动算位置。

## 3. CSS 变量做主题切换

```css
:root { --bg: #fff; --text: #222; }
html[data-theme="dark"] { --bg: #111; --text: #eee; }

body { background: var(--bg); color: var(--text); }
```

```js
document.documentElement.setAttribute('data-theme', 'dark');
```

一行 JS 就能切主题，所有用到变量的元素自动响应。

## 4. URLSearchParams 解析查询字符串

```js
const p = new URLSearchParams(location.search);
const slug = p.get('slug');         // 取值
const all = Object.fromEntries(p);  // 转对象
```

不要再写正则解析 URL 了 😅

## 5. structuredClone 深拷贝

```js
const original = { a: 1, b: { c: [1, 2, 3] }, d: new Date() };
const copy = structuredClone(original);
```

现代浏览器原生支持，比 `JSON.parse(JSON.stringify(...))` 强多了，能正确处理 `Date`、`Map`、`Set` 等。

---

> 工具不在多，**用得熟**就行。
