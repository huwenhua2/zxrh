# Hu's Blog

一个轻量、零构建、纯静态的个人博客。

## 特性

- 📝 **Markdown 写作**：所有文章放在 `posts/` 目录，写完即可发布
- 🎨 **现代 UI**：响应式 + 暗色模式（自动跟随系统/手动切换）
- 🔍 **搜索 & 标签筛选**：浏览器端实时过滤
- 🌈 **代码高亮**：基于 highlight.js
- ⚡ **零构建**：原生 HTML / CSS / JS，部署到任意静态服务器即可

## 目录结构

```
blog/
├── index.html              # 首页（文章列表）
├── post.html               # 文章详情页
├── about.html              # 关于页
├── assets/
│   ├── css/style.css       # 全站样式
│   └── js/
│       ├── main.js         # 首页：搜索、标签、列表
│       ├── post.js         # 详情页：Markdown 渲染
│       └── theme.js        # 暗色模式
├── posts/
│   ├── posts.json          # 文章索引（元数据）
│   └── *.md                # 文章正文
└── README.md
```

## 本地运行

由于浏览器对 `file://` 协议下的 `fetch` 有限制，**必须** 通过本地 HTTP 服务访问：

### 方式 1：Python（自带）

```powershell
cd blog
python -m http.server 8000
# 打开 http://localhost:8000
```

### 方式 2：Node.js

```powershell
cd blog
npx --yes serve -l 8000 .
# 打开 http://localhost:8000
```

### 方式 3：VS Code Live Server 插件

直接右键 `index.html` → Open with Live Server。

## 写一篇新文章

1. 在 `posts/` 目录新建 `your-slug.md`，写正文。
2. 在 `posts/posts.json` 顶部添加一条元数据：

   ```json
   {
     "slug": "your-slug",
     "title": "文章标题",
     "date": "2026-05-20",
     "author": "Hu",
     "readingTime": "4 min",
     "tags": ["标签1", "标签2"],
     "summary": "一句话摘要，会显示在列表卡片上。"
   }
   ```

3. 刷新页面即可看到。

> `slug` 必须与 `.md` 文件名（不含扩展名）一致，且只包含字母/数字/下划线/横线。

## 部署

把整个 `blog/` 目录上传到任意静态站点服务即可：

- GitHub Pages
- Vercel / Netlify
- 阿里云 OSS / 腾讯云 COS 静态网站
- 自建 Nginx

## License

MIT
