# Markdown 写作速查指南

Markdown 是一种轻量级标记语言，几分钟就能上手，却能覆盖 90% 的写作场景。

## 标题

```markdown
# 一级标题
## 二级标题
### 三级标题
```

## 强调

- *斜体* 用 `*斜体*` 或 `_斜体_`
- **加粗** 用 `**加粗**`
- ~~删除线~~ 用 `~~删除线~~`

## 列表

无序列表：

- 苹果
- 香蕉
- 橘子

有序列表：

1. 第一步
2. 第二步
3. 第三步

## 链接与图片

```markdown
[文字描述](https://example.com)
![图片 alt](https://example.com/image.png)
```

## 代码

行内代码：`const x = 1;`

代码块：

```js
function greet(name) {
  return `Hello, ${name}!`;
}
console.log(greet('Hu'));
```

```python
def fib(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a
```

## 引用

> 简洁是智慧的灵魂。
>
> —— 莎士比亚

## 表格

| 语法     | 示例           |
| -------- | -------------- |
| 加粗     | `**text**`     |
| 链接     | `[txt](url)`   |
| 行内代码 | `` `code` ``   |

## 分割线

---

掌握以上这些就足以日常写作了 ✍️
