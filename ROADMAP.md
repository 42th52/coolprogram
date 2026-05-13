# ROADMAP — 연구자 웹 이력서

HTML + CSS 기반 정적 웹 이력서 제작 로드맵.

---

## 기술 스택

| 역할 | 도구 |
|------|------|
| 마크업 | HTML5 |
| 스타일링 | CSS3 (Flexbox / Grid) |
| 타이포그래피 | Google Fonts |
| 아이콘 | Font Awesome |
| 배포 | GitHub Pages |

---

## Phase 1 — 기초 구조 (1~2일)

- [ ] 프로젝트 폴더 구성 (`index.html`, `style.css`, `assets/`)
- [ ] HTML 시맨틱 레이아웃 (header, main, section, footer)
- [ ] CSS Reset 및 변수(--color-primary 등) 정의
- [ ] 기본 섹션 작성
  - 상단 프로필 (이름, 소속, 이메일, 링크)
  - About / 연구 소개
  - 학력
  - 연구 경력 / 프로젝트
  - 논문 / 출판물
  - 기술 및 도구
  - 연락처

---

## Phase 2 — 디자인 완성 (2~3일)

- [ ] 반응형 레이아웃 (`@media` 쿼리, 모바일 우선)
- [ ] 헤더 고정(sticky) 및 내비게이션 링크
- [ ] 카드형 논문 목록 스타일링
- [ ] 타임라인 스타일 학력 / 경력 섹션
- [ ] 다크 모드 지원 (`prefers-color-scheme`)

---

## Phase 3 — 마무리 및 배포 (1일)

- [ ] 크로스 브라우저 확인 (Chrome, Firefox, Safari)
- [ ] GitHub 저장소 생성 및 코드 푸시
- [ ] GitHub Pages 활성화
- [ ] 커스텀 도메인 연결 (선택)

---

## 파일 구조

```
web-resume/
├── index.html
├── style.css
└── assets/
    ├── profile.jpg
    └── resume.pdf       # 다운로드용 PDF 이력서
```

---

## Phase 4 — 기타 (언젠가)

- [ ] 커피 한 잔 마시기
- [ ] 아무 생각 없이 유튜브 보기
- [x] 아무 의미 없는 TODO 추가하기

---

## 참고

- 논문 목록은 APA/MLA 형식 권장
- Google Scholar, ORCID, ResearchGate 링크 상단 노출
- `resume.pdf` 다운로드 버튼 헤더에 배치
- 이 파일은 사실 별로 중요하지 않음
