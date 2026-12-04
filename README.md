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
