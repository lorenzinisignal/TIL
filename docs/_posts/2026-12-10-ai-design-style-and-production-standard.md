---
title: "왜 AI가 만든 디자인은 티가 날까? 모델의 기본값에서 사용자 중심 제작 표준으로"
description: "Claude·Gemini·ChatGPT 산출물의 차이를 관찰하고, 반복되는 디자인의 원인과 해결 방법, TIL Design & Editorial Standard v0.2의 구축 및 사용법을 정리했습니다."
category: design
tags: ["AI 디자인", "Art Direction", "디자인 표준", "AI 프롬프트"]
date: 2026-12-10 15:49:00 +0900
---

같은 과제를 Claude, Gemini, ChatGPT에 맡겨도 HTML이나 PPT의 인상은 달라질 수 있습니다. 한편 서로 다른 과제를 맡겼는데도 비슷한 카드, 색상, 아이콘, 문장 구조가 반복되는 경우도 있습니다. 모델마다 결과가 달라지는 문제와 여러 모델이 익숙한 디자인으로 수렴하는 문제는 동시에 일어날 수 있습니다.

이번 학습의 목표는 AI가 사용되었다는 사실을 숨기는 것이 아닙니다. 모델의 관습적인 선택보다 콘텐츠의 목적과 사용자의 디자인 의도가 더 강하게 드러나는 산출물을 만들고, 여러 AI를 교체해 사용하더라도 같은 과제의 기준을 유지하는 것입니다.

이 글은 앞선 [디자인 시스템 비교 조사 및 18개 화면 조합 실습]({{ '/posts/2026/12/10/domain-ui-design-systems/' | relative_url }})에서 시작한 문제의식과, 이를 바탕으로 구축한 TIL Design & Editorial Standard v0.2를 정리한 학습 기록입니다.

## 1. 왜 AI마다 스타일이 다르고 AI가 만든 느낌이 드는가?

### 1-1. 세 가지 HTML 실습에서 관찰한 차이

2026년 12월 10일 공개한 세 AI의 HTML은 엔터프라이즈·클라우드·금융 화면 구조와 정보 밀도라는 공통 주제를 다루지만, 기술 선택과 시각적 표현은 서로 다릅니다. 아래 표는 기존 실습의 소스 코드를 직접 확인한 결과입니다.

| 산출물 | 구현 및 라이브러리 | 관찰된 표현 |
| --- | --- | --- |
| [Claude]({{ '/labs/domain-ui-design-systems/claude.html' | relative_url }}) | Tailwind CDN, Lucide 1.89.0 | Slate 계열, Indigo 클래스, rounded-xl 카드 |
| [Gemini]({{ '/labs/domain-ui-design-systems/gemini.html' | relative_url }}) | Tailwind 3.4.17 CDN, Lucide 0.460.0, Google Fonts | Slate 계열, rounded-xl 카드, Inter 및 Noto Sans KR 서체 선언 |
| [ChatGPT]({{ '/labs/domain-ui-design-systems/chatgpt.html' | relative_url }}) | 자체 CSS 변수와 내장 JavaScript | 녹색 강조색, system-ui 서체 스택, 모노스페이스 서체 |
{: .design-reference-table tabindex="0" aria-label="세 AI 실습의 소스 관찰"}

Claude와 Gemini의 실습은 라이브러리와 회색조, 카드 모서리에서 유사성이 나타났고 ChatGPT의 실습은 구현 방법과 강조색에서 차이가 있었습니다. 각 실습에는 도메인별 화면 구조와 독자적인 콘텐츠도 있으므로, 외형의 일부 유사성이 전체 디자인의 동일함을 뜻하지는 않습니다.

<a href="{{ '/labs/domain-ui-design-systems/claude.html' | relative_url }}" target="_blank" rel="noopener noreferrer">Claude 원본 (새 창)</a> · <a href="{{ '/labs/domain-ui-design-systems/gemini.html' | relative_url }}" target="_blank" rel="noopener noreferrer">Gemini 원본 (새 창)</a> · <a href="{{ '/labs/domain-ui-design-systems/chatgpt.html' | relative_url }}" target="_blank" rel="noopener noreferrer">ChatGPT 원본 (새 창)</a>

**관찰의 한계:** 이 자료는 모델당 한 개의 산출물이며 동일한 모델 버전·프롬프트·도구·생성 설정을 통제한 실험이 아닙니다. 모델의 정확한 버전과 전체 생성 조건도 확정하지 못했습니다. 따라서 Claude는 항상 Indigo, Gemini는 항상 Inter, ChatGPT는 항상 녹색을 선택한다고 일반화할 수 없습니다. 이번 게시물에서 세 화면을 다시 렌더링하지는 않았으며, 확인 범위는 소스 코드와 기존 실습 기록입니다.

### 1-2. 스타일 차이가 발생하는 원인

| 원인 | 산출물에 나타나는 영향 |
| --- | --- |
| 학습과 후속 최적화의 차이 | 학습한 패턴과 지시를 따르는 방식이 달라, 같은 요구를 다른 구조·문체로 해석할 수 있음 |
| 제품 및 실행 환경 | 시스템·프로젝트 지침, 이전 대화, 도구, 사용 가능한 템플릿과 라이브러리가 선택에 영향을 줄 수 있음 |
| 불명확한 제작 요청 | '모던하고 전문적인 화면'처럼 기준이 모호하면 모델이 서체·색·레이아웃을 스스로 결정함 |
| 익숙한 구현 방식 | 널리 쓰이는 UI 프레임워크, 기본 테마와 컴포넌트에 의존하면 비슷한 외형이 반복될 수 있음 |
| 생성 과정의 비결정성 | 동일 모델과 동일 요청에서도 결과가 항상 같지는 않으며, 모델 업데이트에 따라 달라질 수도 있음 |
| 검토 방식의 부재 | 기능 구현만 확인하고 실제 화면과 편집 품질을 검토하지 않으면 관습적인 디자인이 그대로 남음 |
{: .design-reference-table tabindex="0" aria-label="AI 산출물 스타일 차이의 원인"}

이 표는 일반적인 생성 모델의 특성과 디자인 작업에 대한 해석을 연결한 설명입니다. 세 회사의 비공개 학습 데이터, 제품 내부 지침이나 최적화 방식까지 확인한 결과는 아니며, 어느 요인이 세 실습의 차이를 얼마나 설명하는지는 미확인입니다.

[OpenAI의 Prompt engineering 문서](https://developers.openai.com/api/docs/guides/prompt-engineering)는 생성 결과의 비결정성과 모델 버전 간 차이를 설명하고, 일관성이 필요한 작업의 평가 기준과 검증을 권장합니다. [Google의 Prompt design strategies](https://aistudio.google.com/docs/prompting-strategies) 역시 명확한 지시, 예시, 제약 조건과 반복적인 개선을 제안합니다.

[Anthropic의 프런트엔드 디자인 관련 연구(2026-03-24)](https://www.anthropic.com/research/harness-design-long-running-apps)에서는 별도 지침이 없을 때 Claude가 익숙한 레이아웃으로 수렴하는 사례를 설명합니다. 디자인 기준을 구체화하고 제작과 평가를 분리하는 실험도 소개합니다. 이는 특정 Claude 환경의 사례이며 모든 모델이나 모든 문서 형식에 동일한 효과가 입증되었다는 뜻은 아닙니다.

### 1-3. AI가 만든 느낌을 주는 것은 어떤 요소인가?

| 형식 | 습관적인 표현의 예 | 문제 |
| --- | --- | --- |
| HTML·홈페이지 | 보라·파랑 그라데이션, 반복 카드, 동일한 3열 그리드, 장식 아이콘 | 정보 중요도와 업무 흐름이 시각적 구조에 반영되지 않음 |
| PPT | 매 장 같은 제목·3개 카드, 균일한 강조, 추상적인 문구 | 핵심 메시지와 근거의 차이가 사라지고 스토리라인이 약해짐 |
| DOCX·PDF | 반복 요약 박스, 과도한 소제목·볼드, 동일한 문단 구성 | 논리적 읽기 흐름이 끊기고 편집 위계가 약해짐 |
| 공통 문체 | '새로운 가능성을 열어갑니다' 같은 추상적인 홍보 문구 | 구체적 사실·근거·작성자의 관점보다 상투적인 표현이 앞섬 |
{: .design-reference-table tabindex="0" aria-label="산출물별 디자인 안티 패턴 예시"}

이 표는 회피할 습관을 설명한 예시로, 앞의 HTML 세 편에서 모든 항목이 발견되었다는 의미는 아닙니다. 카드나 그라데이션, Inter, Lucide 자체가 나쁜 디자인 요소인 것도 아닙니다. 사람이 만든 디자인도 같은 요소를 사용합니다. 핵심은 **선택한 이유 없이 반복되는 것**이며, 외형만 보고 AI 사용 여부나 제작 모델을 신뢰성 있게 판별할 수는 없습니다.

## 2. 어떻게 개선할 수 있는가?

### 2-1. AI의 기본값보다 사용자의 Art Direction을 우선한다

Art Direction(디자인 방향)은 색을 고르는 작업만이 아닙니다. 제작 목적과 콘텐츠를 어떤 구조와 인상으로 전달할지 결정하는 기준입니다. 사용자가 모든 디자인 용어를 알아야 하는 것은 아닙니다. AI가 과제에 맞는 방향을 제안하고 사람이 선택할 수 있습니다.

| 결정 축 | 질문 | 선택 예시 |
| --- | --- | --- |
| Style | 어떤 인상을 전달하는가? | 편집형, 미니멀, 장식적 표현 |
| Pattern | 정보 및 업무 구조는 무엇인가? | 목록–상세, 대시보드, 위저드, 연구 보고서 |
| Format | 어떤 매체에서 사용할 것인가? | HTML, PPTX, DOCX, PDF |
| Density | 얼마나 많은 정보를 동시에 보여줄 것인가? | Low, Medium, High |
{: .design-reference-table tabindex="0" aria-label="디자인 선택의 네 가지 축"}

여기에 한글·영문 서체와 대체 서체, 주요 색상 2~3개 및 역할, 그리드·정렬·여백, Tone & Mood(톤과 분위기), 참고 자료를 정합니다. 스타일 명칭은 설명용이며 TIL의 승인된 스타일 카탈로그를 뜻하지 않습니다.

같은 색상과 서체를 써도 업무 화면과 보고서의 구조는 다를 수 있습니다. 반대로 같은 대시보드 패턴을 여러 스타일로 구현할 수도 있습니다. 이처럼 시각적 표현과 정보 구조를 분리하면 모든 과제를 하나의 레이아웃으로 처리하는 문제를 줄일 수 있습니다.

### 2-2. 구체적인 제작 기준과 레퍼런스를 제공한다

- 목적과 독자를 먼저 정의하고 콘텐츠의 중요도에 맞춰 제목, 문단, 표, 차트, 목록 등을 선택합니다.
- 실제 디자인 레퍼런스에서 정보 위계, 그리드, 정렬, 여백 등 필요한 원칙을 추출합니다. 예를 들어 [IBM Carbon의 2x Grid](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview)는 여러 요소의 정렬과 일관된 공간 구조를 이해하는 참고 자료입니다. 특정 브랜드의 외형을 그대로 복제하지는 않습니다.
- 동일 과제에서는 색 역할, 서체, 여백 등 선택된 규칙을 공유합니다. 승인된 템플릿이 있다면 HTML의 CSS, PPT의 마스터, 문서의 제목·문단 스타일을 재사용합니다.
- 그라데이션, 반복 카드, 아이콘, 배지, 둥근 모서리는 자동으로 선택하지 않고 기능적·시각적 목적이 있을 때 사용합니다.
- 원고는 추상적인 수식어보다 구체적인 결론, 근거, 숫자와 단위, 자연스러운 문단을 중심으로 편집합니다.

기존 [디자인 스타일 19선]({{ '/posts/2026/12/09/design-styles-ai-workflow/' | relative_url }})은 모티프·장식·질감 탐색에, [도메인별 18개 화면 조합]({{ '/posts/2026/12/10/domain-ui-design-systems/' | relative_url }})은 Pattern과 Density 선택에 활용합니다. 기존 학습 자료를 복제하지 않고 필요한 용도에 연결합니다.

### 2-3. 작업 규모에 맞게 제작과 검토를 구분한다

| 작업 등급 | 적용 방법 |
| --- | --- |
| Simple | Brief(제작 요약) → 제작 → 자체 점검. 작은 문서·수정에는 별도 승인 절차를 추가하지 않음 |
| Standard | Brief → Art Direction → 와이어프레임 → 제작·검증. 방향 미확정 시 색만 바꾼 시안이 아닌 서로 다른 2~3안을 비교하고 사용자가 선택 |
| Critical | Standard 절차 + 독립 검토 및 사용자 승인. 공통 표준이나 중요한 산출물에 적용 |
{: .design-reference-table tabindex="0" aria-label="제작 작업 등급별 절차"}

기존 디자인이 승인되었다면 다시 시안을 선택할 필요가 없습니다. 정보 구조를 먼저 설계하고 그 위에 디자인을 적용한 뒤 실제 화면·문서를 확인합니다. 탐색 단계의 다양한 선택은 허용하되 구현 단계에서는 선택한 방향을 유지합니다.

### 2-4. 산출물 형식에 맞게 검증한다

| 형식 | 핵심 기준 |
| --- | --- |
| HTML | WCAG 2.2 AA 목표, 의미 구조·키보드·대비·반응형, 한국어 줄바꿈 및 넘침 예외, 불필요한 외부 의존 최소화 |
| PPT | 슬라이드당 핵심 메시지 하나, 분석 제목은 결론 중심, 마스터 레이아웃, 실제 발표 환경에서 읽기와 잘림 확인 |
| DOCX | 제목·본문·캡션 스타일, 필요 시 자동 목차, 표 머리글 반복, 페이지 나눔과 한글 가독성 |
| PDF | 허용된 서체 임베딩 확인, 텍스트 검색·선택, 필요한 북마크·접근성 태그, 원문·수치·표·출처 보존 |
{: .design-reference-table tabindex="0" aria-label="형식별 제작 및 확인 기준"}

HTML의 접근성은 [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/)를 참조합니다. 한글 본문의 `word-break: keep-all`은 긴 URL이나 코드·표에 예외를 적용하고 가로 넘침을 검토합니다. 위 항목은 TIL의 제작 기준이지 모든 접근성 요구사항을 대신하는 인증 목록은 아닙니다.

품질 평가는 가중치가 있는 100점제가 아니라 두 단계로 진행합니다.

- 필수 게이트: 기능 및 주요 레이아웃, 접근성 최소 기준, 콘텐츠 누락·데이터 왜곡, 출처·권리, 개인정보·업무 기밀을 확인합니다. 실패 또는 필수 항목의 미확인이 있으면 발행 후보가 될 수 없습니다.
- 정성 평가: 목적·콘텐츠 적합성, 정보 구조·시각적 위계, Art Direction·일관성, 가독성·시각적 절제, 형식·사용 환경 적합성을 각각 충족 / 보완 / 미흡으로 판정하고 근거를 한 줄 기록합니다.

모두 충족하면 발행 후보, 부분 수정으로 해결하기 어려운 구조적 미흡은 재설계 검토, 그 밖의 보완·미흡이나 게이트 실패·미확인은 수정 및 검증 필요로 판정합니다. 작성 AI의 자체 점검과 다른 AI의 독립 검토는 구분합니다.

## 3. TIL에 무엇이 구축되었고, 앞으로 어떻게 사용하는가?

### 3-1. 구축 결과: Design & Editorial Standard v0.2

2026년 12월 10일 [PR #7](https://github.com/lorenzinisignal/TIL/pull/7)이 사용자에 의해 머지되면서 두 개의 공통 기준 문서가 TIL의 main 브랜치에 반영되었습니다.

| 파일 | 상태 | 역할 |
| --- | --- | --- |
| [design/README.md](https://github.com/lorenzinisignal/TIL/blob/main/design/README.md) | 신규 | 디자인·편집 원칙, 4축 분류, Art Direction, 형식별 기준, 품질 게이트 및 기존 자료 연결 |
| [design/brief.md](https://github.com/lorenzinisignal/TIL/blob/main/design/brief.md) | 신규 | 붙여넣기용 Brief, Art Direction, 형식별 핵심 기준과 자체 점검 |
| [AGENTS.md](https://github.com/lorenzinisignal/TIL/blob/main/AGENTS.md) | 수정 | 일반 업무·과제의 디자인 산출물 작업 시 현행 표준 참조 |
| [README.md](https://github.com/lorenzinisignal/TIL/blob/main/README.md) | 수정 | 공통 표준의 관리 목적과 진입점 안내 |
{: .design-reference-table tabindex="0" aria-label="TIL 공통 제작 표준 반영 파일"}

초기 v0.1 설계는 신규 문서 5개, 관리 영역 10개, 7단계 절차와 100점 평가제를 제안했습니다. Claude의 사전 설계 검토를 통해 사용 사례에 비해 관리 체계가 과하다는 문제를 확인했고, v0.2에서 문서 2개, 분류 4축, 작업 등급 3개, 필수 게이트와 정성 판정으로 간소화했습니다.

구현 후 [Claude의 검토](https://github.com/lorenzinisignal/TIL/pull/7#issuecomment-7577263981)에서는 ChatGPT 실습의 서체 사용에 관한 사실 오류 한 건과 권장 개선 다섯 건이 발견되었습니다. 실제 CSS 선언을 다시 읽어 system-ui로 정정하고, Brief의 형식별 기준, 판정 규칙, 줄바꿈 예외 및 지침 문구를 개선했습니다. [Claude 최종 재검토](https://github.com/lorenzinisignal/TIL/pull/7#issuecomment-7577592376)에서 승인받은 뒤 사용자가 머지했습니다.

기준 커밋: [main 7af68de](https://github.com/lorenzinisignal/TIL/commit/7af68de6fbf0d3e455484b5a909d05be9ba6214d). 당시 변경 파일은 정확히 네 개였고 기존 Pages 발행 폴더와 실습 HTML은 변경하지 않았습니다.

TIL은 브랜드와 무관한 공개 방법론 및 학습 사례를 관리합니다. LORENZINI는 전용 브랜드, 디자인 토큰, 로고, 금융 UI 및 보고서 템플릿을 독립적으로 관리합니다. TIL에 전용 브랜드 값이나 비공개 자료를 복사하지 않으며, LORENZINI에서 TIL의 공개 지식을 참고하는 단방향 관계를 유지합니다.

표준 문서는 공개 GitHub 저장소에서 열람할 수 있지만 Pages의 발행 소스인 docs/ 바깥에 위치합니다. 이 글은 그 내용의 사용 안내입니다. 별도의 웹앱, 신규 템플릿, 자동화, AI 프로젝트 설정을 배포한 것은 아닙니다.

### 3-2. 실제 요청 방법: 사용자는 목적을 설명한다

GitHub 접근이 가능한 AI에는 현행 표준을 직접 읽고 적용하도록 요청합니다. 디자인 방향이 정해지지 않은 경우에는 AI가 적절한 후보를 제안하도록 맡기면 됩니다.

> TIL의 현행 Design & Editorial Standard와 Design Brief를 읽고 적용해 줘. 프로젝트 진행 상황과 리스크를 경영진에게 보고하기 위한 편집 가능한 PPTX를 만들어 줘. Standard 작업으로 진행하고, 디자인 방향 후보와 추천 이유를 먼저 제안해 줘. 선택한 방향에 따라 제작하고 실제 렌더링 및 품질을 검증해 줘.

아래는 산출물별로 요청을 구체화하는 예시입니다.

| 과제 | 요청할 핵심 조건 |
| --- | --- |
| 홈페이지·HTML | 대상 사용자, 업무 흐름, 핵심 콘텐츠, 화면 유형, 반응형, 기능 범위 및 외부 의존성 |
| PPT | 발표 대상, 목적, 스토리라인, 장수, 분석 메시지, 편집 가능한 파일 |
| DOCX·PDF 보고서 | 독자, 조사 목적, 논리 구조, 표·차트·출처, 원문 보존 및 페이지 검증 |
| 기존 산출물 개선 | 기존 콘텐츠·기능은 유지하고 위계·정렬·가독성·불필요한 장식만 개선 |
{: .design-reference-table tabindex="0" aria-label="산출물별 요청 조건"}

GitHub에 접근할 수 없는 AI에는 [brief.md](https://github.com/lorenzinisignal/TIL/blob/main/design/brief.md)의 원문을 복사하여 전달합니다. 중요한 작업이나 세부 기준이 필요한 경우 표준 원문도 함께 제공합니다.

### 3-3. ChatGPT·Claude 프로젝트 지침에 적용하는 방법

매번 긴 프롬프트를 입력하는 대신 프로젝트 지침에 아래 내용을 추가할 수 있습니다. 이는 적용을 위한 공통 지침 예시이며, 이 표준을 만든 것만으로 모든 AI 환경의 설정이 자동 변경되지는 않습니다.

```text
[산출물 디자인 및 편집 지침]

홈페이지, HTML, PPT, DOCX, PDF, 보고서, 대시보드 등
디자인·편집이 필요한 제작 또는 개선 요청을 인식한다.
별도의 실행 키워드를 요구하지 않는다.

작업 전 다음 TIL 현행 문서를 직접 읽고 적용한다.
https://github.com/lorenzinisignal/TIL/blob/main/design/README.md
https://github.com/lorenzinisignal/TIL/blob/main/design/brief.md

접근이 불가능하면 미확인으로 표시하고 필요한 원문을 요청한다.
이미 제공된 정보는 반복해서 묻지 않는다.

Simple: 바로 제작하고 자체 점검한다.
Standard: 방향 미확정 시 서로 다른 Art Direction 2~3안을
제안하고 특징·장단점·추천 이유를 설명한다.
Critical: Standard + 독립 검토 및 사용자 승인.

제안에는 Style, Pattern, Format, Density, Typography,
Color, Grid & Layout, Tone & Mood를 포함한다.
승인된 방향이나 템플릿은 재사용한다.

주요 제작 요청에 대한 첫 답변은 다음을 설명한다.
- 제작 목적과 산출물에 대한 이해
- 작업 등급과 진행 방법
- 디자인 방향 후보와 추천 이유
- 사용자 선택 사항
- 최종 산출물 및 검증 방법

선택된 디자인 방향으로 제작하고 실제 결과를 검증한다.
필수 게이트·정성 평가·미검증·중요 판단을 보고한다.
단순 질문과 학습에는 제작 절차를 강제하지 않는다.
LORENZINI 관련 산출물은 전용 디자인 시스템을 우선한다.
별도 요청 없이 저장소 변경·업무 자료 업로드·공개 발행을 하지 않는다.
```

| 환경 | 적용 위치와 방법 |
| --- | --- |
| ChatGPT Projects | 프로젝트 지침에 추가하고 제작 요청 시 현행 문서를 읽도록 유도 |
| Claude Projects | 프로젝트 지침에 동일한 내용 추가 |
| Claude Code | 저장소의 AGENTS.md 및 design/ 현행 문서 참조 |
| Gemini 및 일반 웹 채팅 | 현행 문서 링크 또는 Brief 원문 전달 |
{: .design-reference-table tabindex="0" aria-label="AI 환경별 지침 적용"}

예를 들어 경영진 보고용 PPT를 요청하면 AI는 제작 등급과 예상 구성을 제시한 뒤, 메시지 중심 편집형, 표와 수치 중심 분석형, 여백 중심 간결한 보고형 등 실제 구조가 다른 방향을 제안할 수 있습니다. 사용자가 분석형을 선택하면 해당 서체·색 역할·레이아웃·밀도를 유지하여 제작합니다. 이미 디자인 방향이 승인된 작업이라면 이 선택 절차를 반복하지 않습니다.

### 3-4. 앞으로 검증할 사항

현재 완료된 것은 공통 제작 표준과 사용 지시문의 구축입니다. 그 효과가 실험으로 입증되었다고 볼 수는 없습니다. Brief의 실제 A4 출력 분량과 여러 형식의 실사용 효과는 후속 학습에서 확인합니다.

다음 비교 실험에서는 동일한 콘텐츠·목적·산출물 조건을 고정하고 세 모델에서 표준 적용 전후의 결과를 각각 제작합니다. 모델 버전, 도구 환경, 프롬프트, 참조 자료, 생성 조건을 기록하고 가능하면 반복 생성과 모델명을 가린 평가를 실시합니다. 사용자 의도 반영, 가독성, 동일 과제 내 일관성, 수정 비용을 비교하며 한 번의 실험으로 일반적인 모델 성향을 결론 내리지 않습니다.

실제 업무에서 재사용 가치가 확인된 산출물만 템플릿 후보로 발전시킵니다. 공개 저장소에는 가상 데이터 기반 예시를 사용하고, 회사 내부 자료와 개인정보, 이용 권한 없는 이미지·서체 파일을 등록하지 않습니다.

## 정리

AI의 디자인 능력을 동일하게 만드는 것보다 각 AI가 어떤 판단 기준으로 작업하는지를 통일하는 것이 중요합니다. 탐색 단계에서는 다양한 아이디어를 활용하고, 구현 단계에서는 사용자가 선택한 Art Direction을 유지하며, 발행 단계에서는 실제 결과와 콘텐츠의 품질을 검토합니다.

복잡한 프롬프트를 사용자에게 요구하는 대신 AI가 제작 방법을 제안하고 사용자가 중요한 방향만 선택하는 방식입니다. TIL은 그 경험을 축적하고 검증하는 공통 지식 기반으로 활용합니다.

## 참고 자료

외부 기술 자료는 2026년 12월 10일 확인했습니다. 외부 문서는 일반적인 프롬프트와 프런트엔드 설계 원칙의 근거이며 TIL 표준 적용 효과의 직접적인 검증 자료는 아닙니다.

- [OpenAI — Prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering)
- [Google — Prompt design strategies](https://aistudio.google.com/docs/prompting-strategies)
- [Anthropic — Harness design for long-running application development, 2026-03-24](https://www.anthropic.com/research/harness-design-long-running-apps)
- [Anthropic — Prompting best practices, Frontend design](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [IBM — Carbon Design System, 2x Grid](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview)
- [W3C — WCAG 2.2](https://www.w3.org/TR/WCAG22/) (TIL 현행 표준에서 연결한 공식 기준)
- [TIL — Design & Editorial Standard v0.2](https://github.com/lorenzinisignal/TIL/blob/main/design/README.md) · [Design Brief](https://github.com/lorenzinisignal/TIL/blob/main/design/brief.md)
