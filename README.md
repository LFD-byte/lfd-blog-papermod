# LFD 的博客

基于 [Hugo](https://gohugo.io/) + [PaperMod](https://github.com/adityatelange/hugo-PaperMod) 主题。

## 本地预览

```bash
brew install hugo          # 需要 Hugo extended ≥ 0.158
hugo server -D             # 打开 http://localhost:1313
```

## 写文章

```bash
hugo new content posts/my-new-post.md
```

## 中英双语

- 中文是默认语言，地址在 `/`；英文在 `/en/`。页头右上角的按钮在两种语言间切换，并且会跳到**当前页面**的对应译文（没有译文时回到该语言首页）。
- 译文按文件名配对：`foo.md` 是中文，`foo.en.md` 是英文，放在同一目录。
- 只写了一种语言的文章，只会出现在那种语言的站点里。
- 站点标题、首页欢迎语、菜单等按语言分别配置，在 `hugo.yaml` 的 `languages:` 下。

```bash
hugo new content posts/my-new-post.md       # 中文
hugo new content posts/my-new-post.en.md    # 英文
```

## 构建

```bash
hugo --gc --minify         # 输出到 public/
```

## 主题

主题以 git submodule 形式放在 `themes/PaperMod`。

```bash
git submodule update --init --recursive    # 克隆仓库后初始化
git submodule update --remote --merge      # 升级主题
```

站点配置在 `hugo.yaml`，其中标了 `TODO` 的地方需要改成你自己的信息。
