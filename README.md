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

## 专题（series）

专题是有阅读顺序和导读的文章合集，按**阅读路线**而不是按机构划分。和标签的分工：**标签负责横向属性**（领域、机构、来源），**专题负责纵向脉络**（一组文章回答同一个问题，有推荐的阅读顺序）。一篇文章可以不属于任何专题。

- 文章 frontmatter 里写稳定的英文 slug，例如 `series: ["virtual-cells"]`，中英文都写同一个。
- 每个专题在 `content/series/<slug>/` 下有一对 `_index.md` / `_index.en.md`，里面写标题、一句话导语（`description`）和正文导读。
- `weight` 决定专题在总览页 `/series/` 的排列顺序，数字小的在前。
- 文章默认按发布时间正序排。如果要往旧专题中间插文章，给该专题下**每一篇**都加上 `series_order: 1`、`2`…，模板会改按它排序。
- 文章页底部会自动出现所属专题的目录并高亮当前篇，不需要手写「相关」链接。

新建一个专题：建好 `content/series/<slug>/_index.md` 和 `_index.en.md`，再把文章的 `series` 指向这个 slug 即可。

## 检索页

`/search/` 把关键词搜索和标签筛选合并在一页：

- 打开就是全部文章列表，不输入也有内容可看。
- 点标签可多选，多个标签取**交集**；再点一次取消。
- 关键词先做精确子串匹配（对中文更准），没有命中时才退回 Fuse 的模糊匹配，所以英文拼错也还能搜到。
- 关键词和标签可以叠加：先选「基因组学」，再输 RNA，就是在该标签内搜索。
- 筛选条件会写进地址栏，`/search/?tag=单细胞&q=RNA` 这样的链接可以直接分享。
- 文章列表由 Hugo 构建时生成，禁用 JS 时页面依然可读，只是没有实时筛选。

涉及的文件（均为覆盖主题的同名文件，`themes/PaperMod` 零改动）：`layouts/search.html`、`layouts/index.json`、`assets/js/fastsearch.js`。
标签总览页 `/tags/` 和单个标签页 `/tags/<标签>/` 仍然保留，只是从顶栏移除了入口。

## 首页与站点图标

- 首页用的是 PaperMod 的名片模式（`profileMode.enabled: true`），显示头像、简介和按钮，**不显示文章列表**。
  想换回「欢迎语 + 最新文章流」，把 `hugo.yaml` 里两处 `profileMode.enabled` 改成 `false`，旁边的 `homeInfoParams` 会重新生效。
- 加头像：把方图放到 `assets/images/avatar.jpg`，再把两处 `imageUrl` 填成 `"images/avatar.jpg"`。
  放在 `assets/` 下 Hugo 会按 `imageWidth`/`imageHeight` 自动缩放；放 `static/` 则不处理，要自己先裁好。
- 站点图标在 `static/` 下（`favicon.svg` 和三个 PNG），由 `hugo.yaml` 的 `params.assets` 指向。
  换图标时替换这几个文件即可，尺寸分别是 16、32 和 180 像素。
- `socialIcons` 按语言分别配置（在 `languages.zh.params` 和 `languages.en.params` 下），
  因为中英文的 RSS 地址不同：`/index.xml` 和 `/en/index.xml`。

## 首页题词

首页名片下方的拉丁文题词在 `layouts/_partials/index_profile.html`（覆盖主题同名文件）里，中英文各一份译文。
拉丁文用哥特花体 UnifrakturMaguntia（SIL OFL 许可），字体已按这段文字做了子集化，
只含用到的 66 个字形，`static/fonts/unifraktur-subset.woff2` 约 12 KB。

**改题词文字时要一并更新字体子集**，否则新出现的字母会掉回默认衬线体。重新生成的办法：

```bash
pip install fonttools brotli
python3 - <<'EOF'
from fontTools import subset
chars = "把题词里用到的全部字符贴在这里"
opts = subset.Options(); opts.flavor = "woff2"
font = subset.load_font("UnifrakturMaguntia-Book.ttf", opts)
s = subset.Subsetter(options=opts); s.populate(text=chars); s.subset(font)
subset.save_font(font, "static/fonts/unifraktur-subset.woff2", opts)
EOF
```

原始字体可从 [google/fonts](https://github.com/google/fonts/tree/main/ofl/unifrakturmaguntia) 下载。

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
