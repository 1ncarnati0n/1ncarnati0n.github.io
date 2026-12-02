# 1ncarnati0n.github.io

SvelteKit + Obsidian Markdown 기반 기술 블로그.

## Workflow

```txt
Obsidian -> contents/blog/**/*.md -> GitHub Actions -> SvelteKit static build -> GitHub Pages
```

## Commands

```bash
pnpm install
pnpm dev
pnpm check
pnpm lint
pnpm test:run
pnpm build
pnpm check:out   # build 결과에 미해결 wikilink·draft 글이 없는지 검사
```

## 포트폴리오 편집 (Works)

`contents/works/NN-<slug>.md`를 직접 편집한다. 필드는 `src/lib/types/content.ts`의 `WorksFrontmatter`를 따르고, `number`(목록 순서)와 `category`(`professional` | `academic` | `computational`)는 반드시 있어야 한다. 이미지는 `static/images/works/<slug>/`에 넣고 `cover`나 `visuals`/`drawings` 항목의 `src`에 경로를 적는다. `src`가 없으면 와이어프레임으로 그린다.

로컬 `pnpm`이 dependency 재설치를 요구하면 현재 repo에서는 직접 실행도 가능하다.

```bash
./node_modules/.bin/vitest run
./node_modules/.bin/svelte-kit sync
./node_modules/.bin/svelte-check --tsconfig ./tsconfig.json
./node_modules/.bin/eslint .
./node_modules/.bin/vite build
```

## Markdown Rules

공개 글은 `contents/blog/**/*.md`에 둔다. `draft: true` 글은 build 대상에서 제외된다.

```md
---
title: "Post title"
description: "120-180자 정도의 목록/SEO 요약"
slug: "post-title"
date: "2026-07-05"
updated: "2026-07-05"
tags:
  - sveltekit
category: "Software Engineering"
series: ""
aliases: []
draft: true
cover: ""
cssclasses: []
---
```

Slug 규칙:

- 영문 소문자, 숫자, hyphen만 사용
- `/`, space, underscore 사용 금지
- 발행 후 변경 금지

이미지 규칙:

```txt
static/images/blog/{slug}/cover.png
static/images/blog/{slug}/diagram.png
```

Markdown:

```md
![Architecture](/images/blog/post-title/diagram.png)
![[images/blog/post-title/diagram.png]]
```

상세 규칙: [docs/markdown-authoring-guide.md](docs/markdown-authoring-guide.md)
