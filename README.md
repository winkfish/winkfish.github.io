# GitHub Pages Developer Portfolio

정적 GitHub Pages 배포를 위한 Vite + React + TypeScript 포트폴리오입니다.

## Local Development

```bash
pnpm install
pnpm dev
```

## Build

```bash
pnpm build
pnpm preview
```

## Customize

이름, 소개, 프로젝트, 기술 스택, 연락처 링크는 `src/data/portfolio.ts`에서 교체합니다.

사용자 Pages 루트 사이트를 기준으로 `vite.config.ts`의 `base`는 `/`입니다. 저장소 이름은 `<github-username>.github.io` 형식을 사용하세요.
