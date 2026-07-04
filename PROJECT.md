# PROJECT.md

## 1. Product Overview

- Product name: `말투탐정`
- One-line description: 상대방 카톡 말투를 넣으면 숨은 뜻, 대화 온도, 위험도, 답장 추천을 알려주는 쓸데없는 분석기.
- Main value: 짧은 말투 하나로 바로 웃긴 결과를 만들고, 이미지로 저장해 SNS에 공유할 수 있다.
- Target users: 카톡 말투 밈, 연애/친구 대화 해석, 릴스/틱톡용 가벼운 웹앱을 좋아하는 사용자.
- Current stage: MVP prototype.

## 2. Problem

Users currently struggle with:

- 짧은 답장이 애매해서 친구들과 장난스럽게 해석하고 싶다.
- SNS에 올릴 만한 가볍고 이해 쉬운 웹앱 소재가 필요하다.
- AI API 없이도 바로 테스트 가능한 말투 분석 MVP가 필요하다.

## 3. Solution

This product helps users:

- 상대 문장과 관계만 고르면 즉시 분석 결과를 본다.
- 숨은 뜻, 온도, 위험도, 답장 추천, 최종 판정을 한 카드에서 확인한다.
- 결과를 9:16 이미지로 저장해 릴스/틱톡/스토리에 활용한다.

## 4. MVP Scope

### Must Have

- [x] 상대 문장 입력
- [x] 관계 선택: 친구, 썸, 전남친/전여친, 직장, 가족
- [x] 규칙 기반 분석 결과
- [x] 결과 카드 표시
- [x] 결과 이미지 저장
- [x] 다시 분석하기

### Should Have

- [x] 인기 예시 빠른 입력
- [x] 모르는 문장 기본 분석

### Nice to Have

- [ ] 결과 다시 뽑기
- [ ] 공유 링크
- [ ] 오늘의 말투 랭킹

## 5. Out of Scope

- 로그인
- 실제 AI API 분석
- 서버 저장
- 결제
- 사용자별 히스토리

## 6. Main User Flow

```txt
[Main]
  -> [Enter message]
  -> [Select relationship]
  -> [Analyze]
  -> [Result card]
  -> [Save image or analyze again]
```

## 7. Pages and Routes

| Route | Purpose | Main Components | Status |
|---|---|---|---|
| `/` | Main app experience | InputPanel, RelationPicker, ResultPanel, ShareCard | Built |

## 8. Feature Details

### Feature: Rule-Based Tone Analysis

**Goal**  
사용자가 입력한 문장과 관계에 맞는 재미있는 분석 결과를 즉시 보여준다.

**Acceptance criteria**

- [x] `아 그래? + 썸` 조합은 기획된 결과가 나온다.
- [x] 10개 기본 문장에 대한 규칙이 있다.
- [x] 관계별 결과가 다르게 나올 수 있다.
- [x] 매칭되지 않는 문장도 기본 결과가 나온다.
- [x] 모바일 레이아웃이 깨지지 않는다.

### Feature: Result Image Export

**Goal**  
결과를 9:16 이미지로 저장해 SNS 콘텐츠로 바로 활용하게 한다.

**Acceptance criteria**

- [x] 버튼 클릭 시 PNG 파일이 다운로드된다.
- [x] 저장 이미지에 앱 이름, 입력 문장, 온도, 위험도, 숨은 뜻, 최종 판정이 포함된다.
- [x] 외부 이미지 생성 API 없이 브라우저 캔버스로 동작한다.

## 9. Data Model

No server-side storage in the MVP.

Client-side rule shape:

```txt
AnalysisRule
- id
- patterns
- relationships
- hiddenMeaning
- temperature
- risk
- reply
- verdict
```

## 10. Auth and Permissions

Auth is not part of the current MVP.
Do not add login, signup, profile, or account pages unless requested.

## 11. UI Direction

- Style keywords: playful, sharp, mobile-first, shareable.
- Mood: 가볍고 킹받지만 읽기 편한 리포트.
- Avoid: generic AI gradients, heavy dashboards, marketing landing pages.
- Must keep: 입력 -> 분석 -> 저장 흐름을 첫 화면에서 바로 이해할 수 있어야 한다.

## 12. Content Tone

- Language: Korean.
- Tone: 친구에게 보여주는 장난스러운 분석.
- Avoid: 진지한 심리 진단처럼 보이는 표현, 과한 의학/상담 뉘앙스.

## 13. Quality Checklist

- [x] Main flow works from start to finish.
- [x] Mobile layout supports 360px width.
- [x] Desktop layout supports wide screens.
- [x] No secrets are included.
- [x] README has setup instructions.

## 14. Decision Log

| Date | Decision | Reason |
|---|---|---|
| 2026-07-04 | Use static HTML/CSS/JS | Fast SNS MVP, no API cost, can open locally |
| 2026-07-04 | Use canvas export instead of html2canvas | Avoid dependency/network requirement |

## 15. Roadmap

### Next

- [ ] Add more relationship-specific rules.
- [ ] Add randomized alternate verdicts.
- [ ] Add more card templates.

### Later

- [ ] Add share links.
- [ ] Add AI mode as optional upgrade.
- [ ] Add community-submitted phrases.

