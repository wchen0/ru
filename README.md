# 俄罗斯文学课程笔记

一个基于 GitHub Pages 与 Jekyll 的中文阅读站点，收录 12 篇俄罗斯文学课程笔记。

## 发布

1. 将本仓库推送到 GitHub 的 `main` 分支。
2. 打开仓库的 **Settings → Pages**。
3. 在 **Build and deployment → Source** 中选择 **GitHub Actions**。
4. 等待 **Deploy GitHub Pages** 工作流完成。

站点随后会发布到：<https://wchen0.github.io/ru/>

## 本地预览（可选）

需要 Ruby 与 Bundler：

```bash
bundle install
bundle exec jekyll serve
```

浏览器打开 <http://127.0.0.1:4000/ru/>。

## 图片资源

文章图片保存在 `assets/images/lectures/`，并通过 Jekyll 的 `relative_url` 过滤器引用，以兼容项目站点的 `/ru` 基础路径。新增图片时请继续使用项目内文件，避免依赖临时图床或外部热链接。

`assets/images/image-assets.json` 记录了现有图片迁移前的缓存地址、引用文章、替代文字、文件大小和 SHA-256。缓存地址只用于迁移追溯，并不代表图片的原始出版来源或授权信息。

## 添加新文章

在 Markdown 文件顶部加入以下 Front Matter，`order` 用于首页排序：

```yaml
---
layout: article
title: 文章标题
short_title: 首页显示的短标题
order: 14
article: true
permalink: /lectures/14-example/
---
```
