# 김진영 career

이력서와 포트폴리오를 담은 정적 사이트입니다. Astro로 빌드하고 [Heeseopark/career](https://github.com/Heeseopark/career)의 구조(내용은 YAML, 화면은 컴포넌트, A4 인쇄 CSS)를 따랐습니다.

## 페이지

| 경로 | 내용 | 원문 |
| --- | --- | --- |
| `/career/` | 기본 이력서로 이동 | — |
| `/career/resume/enterprise/` | 엔터프라이즈 IT 운영·개발 기본 이력서 | `src/content/resume/enterprise.yml` |
| `/career/portfolio/` | 포트폴리오 목록 | `src/content/portfolio/*.yml` (`order` 순) |

회사별 이력서는 `src/content/resume/<slug>.yml`을 복사해 만들면 `/career/resume/<slug>/`로 생성됩니다.

## 내용 작성 규칙

사실·수치는 비공개 경력 원장과 대조한 값만 씁니다. 이 사이트에서 새 숫자를 만들지 않습니다.

- `**굵게**`는 강조로 렌더됩니다.
- 이력서 항목에서 `※`로 시작하는 줄은 측정 범위·팀 성과 구분 같은 제한 문구입니다. 작게 표시될 뿐 지우지 않습니다.
- 포트폴리오의 `scope` 섹션(측정 범위·한계)도 같은 역할입니다.
- 포트폴리오 항목의 `logo`는 `src/assets/logos/`의 기관 가로형 CI(hds-secu.com · sarang.org · ssafy.com 홈페이지 원본)이고, 없으면 `icon`의 선 아이콘을 씁니다. 로고 상표권은 각 기관에 있습니다. 새 로고는 PNG를 넣고 `src/lib/logos.ts`에 등록합니다.

## 로컬 실행

Node.js 22 이상이 필요합니다.

```bash
npm install
npm run dev
```

개발 서버는 http://localhost:4321/career/ 입니다. 인쇄(Ctrl+P → PDF 저장)하면 A4 레이아웃으로 바뀝니다.

```bash
npm run build
npm run preview
```

## 배포

`.github/workflows/deploy.yml`은 이 폴더를 GitHub 저장소로 올리고 `main`에 push할 때 GitHub Pages로 배포합니다. 아직 저장소를 만들거나 배포하지 않았습니다.

배포하면 **휴대폰 번호·이메일이 공개 URL에 노출**됩니다. 페이지에는 `noindex`를 걸었지만 링크를 아는 사람은 볼 수 있습니다. 공개 전에 연락처 노출 범위를 정하고, 처음 한 번은 저장소 **Settings → Pages → Source**를 **GitHub Actions**로 바꿔야 합니다.
