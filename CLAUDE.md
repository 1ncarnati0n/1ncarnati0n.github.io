# 1ncarnati0n.github.io

SvelteKit 2 + Svelte 5 + Tailwind 4, `adapter-static`으로 `out/`에 빌드해 GitHub Pages에 배포한다 (push main → 배포).

## 규칙

- Svelte 5 runes만 쓴다: `$props()`, `$state`, `$derived`, `$effect`, `onclick={...}`. `export let`, `$:`, `on:click`, `<slot>`은 쓰지 않는다.
- 색은 `src/app.css`의 토큰(`--color-*`, Tailwind `bg-background`, `text-accent` 등)만 쓴다. 컴포넌트에 hex나 `neutral-*` 같은 팔레트 클래스를 하드코딩하지 않는다. 팔레트 출처는 math4ai 저장소의 `css/base.css`다.
- 컴포넌트 모양은 ely-gpui-components 규격을 따른다: 컨트롤 h28 · radius 6(태그 4, 카드 8) · 1px hairline · hover/active는 배경 · 포커스는 테두리 색. 클래스는 `app.css`의 `.btn` `.icon-btn` `.tag` `.card` `.input`을 재사용한다. 예외는 메인 네비의 필 버튼 하나다: `Button variant="pill"`(`.btn-pill`, JetBrains Mono Bold · 옅은 배경 · hover/active/포커스는 반전).
- 블로그 글 본문(`.qz-article`의 문단·목록)은 `--articleFont`(한글 마루부리, 영문자·숫자만 JetBrains Mono)를 쓴다. 한글 본문 글꼴 스택에 JetBrains Mono를 그냥 앞에 두면 공백·문장부호까지 고정폭이 되어 단어 간격이 벌어지므로, 영문자·숫자 unicode-range로 묶은 `"JBM Letters"`를 쓴다. 사이트 공통 토큰 `--font-body-serif`/`--font-body-sans`는 아직 예전 방식이다.
- 블로그 페이지(`.qz`)는 Quartz 변수(`--light`, `--gray`, `--secondary` 등)를 쓴다. 값은 `app.css`의 `html:has(.qz)` 블록에서 사이트 토큰으로 연결된다.
- 글은 `contents/blog/`(Obsidian에서 작성)에 있다. 서버 런타임은 없다. 모든 라우트는 prerender된다.
- 포트폴리오는 `contents/works/NN-<slug>.md`에 있다. 원본은 PDF 포트폴리오(저장소 밖)이고, 필드는 `src/lib/types/content.ts`의 `WorksFrontmatter`를 따른다. 목록 순서는 `number`로 정한다. 연도·면적·도구처럼 PDF에 없는 값은 지어내지 말고 비워 둔다. `visuals`/`drawings` 항목에 `src`가 없으면 와이어프레임으로 그린다.

## 검증

```sh
pnpm check && pnpm test:run && pnpm build && pnpm check:out
```
