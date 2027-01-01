# 웨이트 오답노트 운동 정보 사이트 — GitHub Pages 배포 가이드 (0원)

> **현재 상태**: 이 폴더(`site/`)는 **로컬 완성본**입니다. 아직 어디에도 배포·푸시하지 않았습니다.
> 아침에 사용자가 검수·승인하면 아래 순서대로 GitHub Pages(무료)에 올리면 됩니다.
> 비용: **0원** (GitHub Pages 공개 저장소 무료 호스팅 · 유료 API·CDN·플러그인 0개).

---

## 0. 이 폴더에 들어 있는 것

| 파일 | 역할 |
|---|---|
| `index.html` | 사이트 본문 (히어로·퀴즈·아티클 그리드·계산기 3종·채널/고지·모달) |
| `styles.css` | 전체 스타일 (크림/차콜/코랄·핑크, 반응형, 다크 모드 없음) |
| `app.js` | 순수 JS: 필터·검색·정렬, 상세 모달(해시 라우팅), 퀴즈, 계산기 3종, 체크리스트 localStorage 저장 |
| `data/articles.json` | **아티클 원본 데이터** (아티클 14편 · 퀴즈 6문항 · 카테고리 · 판정 배지 정의) |
| `data/articles.js` | `articles.json`을 `window.WODAP_DATA`로 감싼 자동 생성본 (`file://`로 열어도 동작하게) |
| `assets/img/mascot_hero.webp` | 정품 마스코트 크롭 (하단 워터마크 영역 제외) |
| `assets/img/mascot_avatar.webp` | 헤더·푸터 아바타 (얼굴 크롭) |
| `assets/img/covers/*.webp` | 아티클 카드 커버 14장 (720×900, 4:5) — 기존 정품 커버·썸네일에서 변환 |
| `assets/img/favicon.svg` | 파비콘 (핑크 수염 얼굴) |
| `assets/fonts/Pretendard-*.subset.woff` | Pretendard 서브셋 4종 (500/600/700/800, 각 ~55KB) + `PRETENDARD_LICENSE.txt` |
| `DEPLOY_GUIDE.md` | 이 문서 |
| `.nojekyll` | GitHub Pages의 Jekyll 처리 생략 |
| `robots.txt` | 검색엔진 수집 허용 |

- 외부 CDN·외부 폰트 링크·트래커·분석 스크립트 **0개**. 모든 파일이 `site/` 안에 있습니다.
- `site/` 밖의 파일(영상·`studio/`·`work/` 등)은 **배포 대상이 아닙니다.** 절대 함께 올리지 마세요.

---

## 1. 배포 전 검수 체크리스트 (사용자 승인 항목)

- [ ] `site/index.html`을 열어 히어로·아티클 14편·계산기 3종·푸터를 눈으로 확인
- [ ] 공개 문구에 내부 제작·검증용 라벨(검증 범위 표기, 대본 메모 등)이 없는지 확인 — 자동 스캔 0건
- [ ] 아직 공개하지 않은 LF 07·08·09 아티클 3편이 카드에서 **공개 예정** 으로 표시되는지 확인
- [ ] 의료 자문 대체 불가 안내(모달 하단·about 카드·푸터) 표시 확인
- [ ] GitHub에 올릴 저장소 공개 범위(Public) 확인 — GitHub Pages 무료는 Public 저장소에서만 동작

---

## 2. 로컬 미리보기 (배포 전)

```bash
cd site
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/ 열기
```

- `index.html`을 파일 탐색기에서 더블클릭(`file://`)해도 동작합니다(`data/articles.js` 덕분).
- 서버는 확인 후 `Ctrl+C`로 끄면 됩니다.

---

## 3. GitHub Pages 배포 (승인 후, 0원)

GitHub 계정: `@jin-8640` (이 작업 환경의 `gh`는 이미 로그인되어 있습니다).

### 3-1. `site/`만 별도 저장소로 올리기

```bash
cd site
git init -b main
git add .
git commit -m "웨이트 오답노트 운동 정보 사이트 v1 (아티클 14편, 계산기 3종)"
gh repo create weight-odapnote-site --public --source=. --remote=origin --push \
  --description "웨이트 오답노트 — 헬스장 상식을 논문으로 채점하는 운동 정보 사이트"
```

> 저장소 이름 `weight-odapnote-site`는 예시입니다. 다른 이름을 써도 됩니다.
> **주의**: `site/` 폴더 안에서 `git init` 해야 다른 작업 파일이 딸려 올라가지 않습니다.

### 3-2. GitHub Pages 켜기

1. 저장소 페이지 → **Settings → Pages**
2. **Build and deployment → Source**: `Deploy from a branch`
3. **Branch**: `main` / `/ (root)` → **Save**
4. 1~3분 뒤 공개 주소가 나옵니다:
   `https://jin-8640.github.io/weight-odapnote-site/`

명령줄로 한 번에 하려면(gh 확장 없이 API 사용):

```bash
gh api -X POST repos/jin-8640/weight-odapnote-site/pages \
  -f "source[branch]=main" -f "source[path]=/"
```

### 3-3. 배포 확인

- 위 주소를 휴대폰·PC에서 열어 ① 히어로·마스코트 ② 카드 14장 ③ 모달 ④ 계산기 3종 ⑤ 퀴즈 동작을 확인
- 개발자도구 콘솔 에러 0, 가로 스크롤 없음 확인

### 3-4. (선택) 커스텀 도메인

- 도메인 구매 비용이 들므로 **추천하지 않습니다(0원 원칙)**. 기본 `github.io` 주소로 충분합니다.

---

## 4. 나중에 내용을 고칠 때

1. `site/data/articles.json`을 수정합니다. (아티클 추가·문구 수정·수치 변경)
   - 새 아티클은 기존 항목을 복제해 `id`, `category`, `verdict`, `title`, `dek`, `conclusions`(3줄), `bars`, `limits`, `checklist`(5개), `papers`, `links`를 채웁니다.
   - 커버는 `site/assets/img/covers/<id>.webp` (720×900, 4:5)로 넣고 `cover` 경로를 맞춥니다.
   - `verdict`는 `reversal`(반전) · `equivalent`(조건부 동등) · `partial`(부분 사실) 중 하나.
   - 공개 전 영상은 `links[].url`을 빈 문자열로 두고 `"status": "공개 예정"`, 아티클은 `"status": "scheduled"`로 둡니다.
2. 아래를 실행해 `articles.js`와 폰트 서브셋을 다시 만듭니다(새 글자가 들어갔을 때 필요).

   ```bash
   cd /workspace
   python3 work/build_site_data.py
   ```

3. `site/`에서 커밋·푸시하면 1~2분 뒤 Pages에 반영됩니다.

   ```bash
   cd site && git add -A && git commit -m "아티클 추가/수정" && git push
   ```

4. **공개 문구 금지 규칙**은 계속 지켜 주세요: 내부 제작 라벨, 의료 단정·진단·치료 과장, 확인되지 않은 수치, 과장된 효능 표현 금지.

---

## 5. 검증 기록 (2027-01-01 · 로컬 headless Chromium)

- 사용 도구: Playwright 1.66.1 + Chromium headless shell 161 (검증 전용, `site/`에는 어떤 스크립트도 들어가지 않음)
- 실행: `python3 work/verify_site_render.py` → 결과 `work/site_verify_report.json`
- 결과 요약:
  - 데스크톱 1280px · 모바일 390px 모두 **가로 오버플로 0** (`scrollWidth <= viewport`, 넘친 요소 0)
  - 콘솔 에러 0 · 페이지 에러 0 (데스크톱·모바일·`file://`)
  - 이미지 17개 전부 로드 (`naturalWidth > 0`), 로드 실패 0
  - 본문·UI 명암비 최소 5.33:1 (WCAG AA 4.5:1 통과, 계산값 기준)
  - 내부 라벨 6종 스캔 0건 (초기 화면·모달·모바일)
  - 계산기: 80kg×5회 → 1RM 93.3kg · 80kg 단백질 128~176g · 60kg×10회×3세트×주2회 → 3,600kg
  - 모달: 해시 `#article/<id>` 직행, Esc 닫기·포커스 복귀·배경 스크롤 잠금 동작
  - `file://` 직접 열기에서도 카드 14개·퀴즈 렌더링 (콘솔 에러 0)
- 스크린샷 (`clips_review/`):
  - `site_desktop_preview.png` (1280px 전체), `site_desktop_hero.png`, `site_desktop_modal.png`, `site_desktop_modal_bottom.png`, `site_desktop_modal_scheduled.png`
  - `site_mobile_preview.png` (390px 전체), `site_mobile_hero.png`, `site_mobile_cards.png`, `site_mobile_modal.png`, `site_mobile_modal_bottom.png`, `site_mobile_calculators.png`

---

## 6. 라이선스·출처

- **콘텐츠·이미지**: 웨이트 오답노트 제작물(정품 마스코트·커버·썸네일)만 사용. 새 이미지 생성 0회.
- **폰트**: Pretendard — SIL Open Font License 1.1 (`assets/fonts/PRETENDARD_LICENSE.txt`). 서브셋은 이 사이트에 쓰인 글자만 포함.
- **참고한 MIT 스킬**(코드 복사 0, 원칙만 참고): `Leonxlnx/taste-skill`, `0x61A/frontend-dev-skill`, `mailes/free-ai-website-skills` — 검토 기록 `work/web_skill_audit_20270101.md`.
- **논문 링크**: PubMed / PMC 공개 페이지로만 연결합니다.
