# Engineering Notes · Jiseo Yoon

Personal engineering blog, built with Astro and published via GitHub Pages.

- Site: https://g-seo.github.io
- 한국어: https://g-seo.github.io/ko/
- English: https://g-seo.github.io/en/

## 글 작성 / Writing

`src/posts/ko/` 또는 `src/posts/en/`에 Markdown 파일을 추가합니다. 파일명은 영어 소문자와 하이픈으로 작성합니다. 같은 파일명이 양쪽 언어 폴더에 있으면 자동으로 전환 링크가 표시됩니다. 번역 자체는 수동으로 작성하거나 번역 도구를 이용해 검수 후 저장하세요.

Add a Markdown file to either language folder. Identical filenames in both folders link the translations. The site does not generate translations automatically.

```md
---
title: My article
description: A short description of the article.
date: '2026-12-22'
category: AI Engineering
tags: [RAG, Backend]
draft: false
---
## Problem

## Approach

## Implementation

## Result

## Takeaways
```

`draft: true`인 글은 공개 사이트에서 제외됩니다. 단, 공개 GitHub 저장소에는 원본이 보이므로 비공개 초안이나 민감한 정보는 커밋하지 마세요.

## Local development

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Publishing

Push to `main`. GitHub Actions builds and deploys the site automatically. Repository settings → Pages → Source must be set to **GitHub Actions**.

The example articles can be removed when no longer needed.
