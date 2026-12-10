---
title: "엔터프라이즈·클라우드·금융 디자인 시스템 비교: 화면 구조와 정보 밀도"
description: "7개 디자인 시스템과 제품 UX를 비교하고 18개 화면 조합을 실험하며 AI 화면 생성 프롬프트를 설계하는 방법을 정리했습니다."
category: design
tags: ["디자인 시스템", "UI Architecture", "Information Density", "AI 프롬프트"]
date: 2026-12-10 14:17:00 +0900
---

같은 데이터 테이블이나 대시보드라도 업무의 목적에 따라 화면의 구조는 달라져야 합니다. 엔터프라이즈 SaaS에서는 업무 객체와 승인 과정, 클라우드 콘솔에서는 리소스의 수명주기와 운영 상태, 금융 플랫폼에서는 숫자 비교와 여러 정보의 동시 조회가 중요합니다.

이 글은 Gemini, Claude, ChatGPT의 디자인 시스템 비교 조사 및 실습 HTML 세 편을 종합한 학습 노트입니다. 공식 스펙, 제품에서 확인되는 UX 패턴, 이를 바탕으로 도출한 설계 권장안과 실습 수치를 구분했습니다. 세 원본은 각각 독립적인 AI 산출물이며 서로의 모든 주장을 검증한 결과는 아닙니다.

## 1. 세 AI의 조사·실습 원본

각 링크는 새 탭 또는 새 창에서 독립적인 HTML 페이지로 열립니다. 화면 유형과 정보 밀도를 바꾸고, 생성된 프롬프트를 비교할 수 있습니다.

- <a href="{{ '/labs/domain-ui-design-systems/gemini.html' | relative_url }}" target="_blank" rel="noopener noreferrer">Gemini — 디자인 시스템 비교 조사 &amp; AI 화면 생성 프롬프트 가이드 (새 창)</a>: 카테고리 비교, 시뮬레이터, 6블록 프롬프트 프레임워크와 실전 템플릿 6종.
- <a href="{{ '/labs/domain-ui-design-systems/claude.html' | relative_url }}" target="_blank" rel="noopener noreferrer">Claude — Design Systems AI Prompt Lab (새 창)</a>: 항목별 출처 칩, 검증 방식 구분, 8블록 프롬프트 프레임워크, 18개 템플릿과 삭제 확인 패턴.
- <a href="{{ '/labs/domain-ui-design-systems/chatgpt.html' | relative_url }}" target="_blank" rel="noopener noreferrer">ChatGPT — Domain UI Architecture &amp; Density Handbook v1.1 (새 창)</a>: 도메인별 독립 레이아웃 9종의 고·저밀도 변형 18개, 프롬프트 빌더, 공식 근거와 실습 토큰 구분.

첨부된 HTML 원본의 내용은 수정하지 않았습니다. Gemini와 Claude의 페이지는 외부 Tailwind 및 아이콘 CDN을 사용하며 Gemini는 Google Fonts도 사용합니다. 해당 리소스의 가용성에 따라 스타일 또는 인터랙션에 차이가 생길 수 있습니다. ChatGPT 원본은 CSS와 JavaScript를 내장합니다. 세 페이지의 예제는 학습용 모형이며 실제 업무 처리·클라우드 제어·금융 거래와 연동되지 않습니다.

## 2. 조사 대상: 일곱 가지 디자인 시스템 및 제품 UX

| 도메인 | 시스템 | 주요 학습 포인트 |
| --- | --- | --- |
| Enterprise SaaS | SAP Fiori | List Report, Object Page, Flexible Column Layout을 통한 업무 객체 탐색 |
| Enterprise SaaS | IBM Carbon | UI Shell, 2x Grid, Data Table과 Batch Actions |
| Cloud Console | AWS Cloudscape | App Layout, Split View, 생성·삭제 패턴, 밀도 설정 |
| Cloud Console | Google Cloud / Material Design 3 | 프로젝트 범위, 로그 탐색, 적응형 레이아웃 참고 |
| Financial | Bloomberg Terminal | Launchpad와 다중 정보 작업공간 |
| Financial | J.P. Morgan Salt | 정보 밀도, 반응형 그리드, 금융 데이터 분석 패턴 |
| Financial | Goldman Sachs Design System | 공통 금융 UI 구현 원칙; 상세 현행 스펙 미확인 |

{: .design-reference-table tabindex="0" aria-label="조사 대상"}

Google Cloud Console의 구현 규칙과 Material Design 3의 Android 적응형 가이드는 동일한 스펙으로 볼 수 없습니다. Bloomberg는 공개 제품·UX 자료를 참고했고, Goldman Sachs의 현행 디자인 사이트는 원본 조사 간 접근 결과가 달라 공개 여부와 상세 토큰을 확정하지 않았습니다. SAP의 일부 버전별 페이지도 본문 접근이 제한되었습니다.

## 3. 화면 셸(Screen Shell)은 업무 목적에 따라 달라진다

다음 표는 공식 패턴에서 도출한 비교·설계 권장안이며, 각 제품이 반드시 이 구조를 사용한다는 뜻은 아닙니다.

| 요소 | Enterprise SaaS | Cloud Console | Financial |
| --- | --- | --- | --- |
| Global Header | 업무 영역·앱 전환 | 계정·프로젝트·리전 | 시장·종목·작업공간 |
| LNB | 역할·업무 메뉴 | 서비스·리소스 계층 | 선택적 레일 또는 상단 탐색 |
| Page Header | 업무 객체·상태·액션 | 리소스 식별·운영 범위 | 종목·기간·통화·갱신 시점 |
| Main | 객체 목록·폼·승인 | 인벤토리·구성·로그 | 숫자 그리드·차트·분석 |
| 보조 영역 | 목록–객체 상세 | Split Panel·Help Drawer | 연구 패널·호가·다중 페인 |

{: .design-reference-table tabindex="0" aria-label="도메인별 화면 셸 비교"}

탐색 메뉴의 위치나 색상만 달리하면 도메인의 차이를 표현하기 어렵습니다. 예를 들어 Fiori의 Flexible Column Layout은 연관된 객체 페이지를 함께 보여주는 패턴이고, Cloudscape의 Split View는 선택한 리소스의 정보와 목록을 함께 제공하며, Carbon의 UI Shell 우측 패널은 시스템 수준 기능용입니다. 이들을 모두 같은 Right Drawer로 취급하지 않는 것이 중요합니다.

## 4. 3대 화면 유형 × 2가지 밀도 = 18개 설계 실험

| 화면·밀도 | Enterprise SaaS | Cloud Console | Financial |
| --- | --- | --- | --- |
| List · High | 업무 목록과 객체 상세 | 인스턴스 표와 하단 검사기 | 전폭 종목 스크리너 |
| List · Low | 고객 디렉터리 | 프로젝트 목록 | 관심종목과 연구 패널 |
| Detail · High | 주문·승인 상세 | 리소스 구성 워크벤치 | 종목 분석 워크시트 |
| Detail · Low | 고객 등록 위저드 | 인스턴스 생성·비용 검토 | 포트폴리오 설정 |
| Dashboard · High | 칸반·SLA 예외 | 지표·경보·로그 | 워치리스트·차트·호가·체결 |
| Dashboard · Low | 부서별 경영 성과 | 클라우드 비용 분석 | 자산 및 비중 요약 |

{: .design-reference-table tabindex="0" aria-label="18개 화면 조합"}

**목록·탐색 (List / Read)**: 가용 폭을 충분히 사용하고 필터, 정렬, 선택, 일괄 처리와 컨텍스트 미리보기를 고려합니다. 목록과 상세를 함께 볼지, 상세를 하단에 표시할지는 비교할 열의 수와 업무 흐름에 따라 달라집니다.

**상세·편집 (Detail / Form / Wizard)**: 객체 요약, 섹션 또는 탭, 입력 검증과 저장·취소를 중심으로 배치합니다. 폼의 폭과 탐색 메뉴를 제한하거나 접어 집중도를 높일 수 있습니다. 복잡한 생성은 단계형으로 나누고 삭제는 영향에 맞춰 확인합니다. 모든 상세 페이지에 위저드나 Sticky Action Bar를 강제하지 않습니다.

**대시보드·관제 (Dashboard / Monitoring)**: 저밀도는 요약 KPI와 차트, 드릴다운 중심의 콘텐츠 흐름형 그리드가 적합합니다. 고밀도 관제는 동시에 비교해야 하는 데이터의 관계가 중요하므로 데스크톱 멀티 페인, 독립 스크롤, 기간 및 갱신 상태를 검토합니다. 실시간 데이터 갱신 여부는 시각적 밀도와 별개입니다.

## 5. 정보 밀도와 접근성

| 시스템 | 공식 문서에 근거한 수치 또는 정책 |
| --- | --- |
| IBM Carbon | Data Table 행 높이 XS/SM/MD/LG/XL: 24/32/40/48/64px. 기본 MD 40px |
| AWS Cloudscape | Comfortable 기본, Compact 선택 가능. 간격을 축소하고 정보성 컴포넌트에 예외 적용 |
| J.P. Morgan Salt | High/Medium/Low/Mobile: size-base 20/28/36/44px, spacing-100 4/8/12/16px |
| SAP Fiori | Cozy/Compact 구분, 일부 테이블의 Condensed. 최신 세부 수치는 본문 미확인 범위를 남김 |
| Google Cloud·Bloomberg·Goldman Sachs | 공통 행 높이 및 밀도 토큰을 확정할 수 없음 |

{: .design-reference-table tabindex="0" aria-label="공식 밀도 및 토큰 비교"}

Carbon의 값은 테이블 행 높이, Salt의 size-base는 기본 컴포넌트 크기이므로 동일 지표로 비교하지 않습니다. 시뮬레이터의 행 높이, LNB 폭, 폼 최대 너비 등은 공식 수치와 별도의 설계 예시입니다.

고밀도가 전문성을 의미하는 것은 아닙니다. Salt는 High Density의 WCAG 2.2 AA 미충족을 명시합니다. WCAG 2.2 AA의 최소 타깃 기준은 원칙적으로 24×24 CSS px이며 간격 등 규정된 예외가 있습니다. 오류·도움말·경고·파괴적 작업 확인·터치 조작·차트 축과 단위는 무리하게 축소하지 않고 색상만으로 상태를 전달하지 않습니다.

## 6. AI 화면 생성 프롬프트 작성법

세 산출물의 프레임워크를 종합하면 AI에게 단순히 “전문적인 대시보드를 만들어 줘”라고 지시하기보다 아래 정보를 구체적으로 전달하는 편이 효과적입니다.

1. 서비스 도메인과 사용자, 실제 업무 목적
2. 참조할 디자인 시스템과 공식 문서, 공식 규칙인지 권장안인지의 구분
3. 화면 유형과 Header·LNB·Page Header·Main·Auxiliary Panel의 배치
4. 콘텐츠 폭, 스크롤 방향, 그리드, 패널 개폐 조건
5. 정보 밀도와 행 높이·간격 등 명시적인 수치 및 수치의 출처
6. 가상 데이터, 컬럼, 필터·선택·저장 등 주요 상호작용과 상태
7. 접근성, 오류·위험 작업 보호, 반응형 조건
8. 산출물 형식과 완료 판단 기준

예시: 금융 고밀도 관제 화면을 생성한다면 워치리스트를 왼쪽, 가격·거래량 차트를 중앙, 호가를 오른쪽, 체결 내역을 하단에 두는 작업공간을 요청합니다. 가격과 거래량의 단위, 가상 데이터라는 표시, 숫자 우측 정렬, 키보드 접근, 작은 화면에서의 재배치도 함께 지정합니다. 이 배치는 Bloomberg의 공식 고정 화면 규격이 아니라 실습용 설계 권장안입니다.

## 7. 공식 레퍼런스 및 조사 한계

아래는 첨부 자료에서 사용한 주요 공식 문서입니다. 조사 기준일은 원본에 기재된 2026-12-10이며 이번 게시 과정에서 모든 URL을 새로 재검증하지는 않았습니다. 세부 항목별 링크와 본문·색인·참조 등 확인 범위는 각 HTML에서 볼 수 있습니다.

- SAP: [Fiori Best Practices v1.154](https://www.sap.com/design-system/fiori-design-web/v1-154/discover/sap-products/sap-s4hana-only/best-practices-for-designing-sap-fiori-apps), [SAPUI5 Content Densities v1.38.65](https://ui5.sap.com/1.38.65/docs/guide/e54f729da8e3405fae5e4fe8ae7784c1.html)
- IBM: [Carbon Data Table — Style](https://carbondesignsystem.com/components/data-table/style/), [Data Table — Usage](https://carbondesignsystem.com/components/data-table/usage/), [2x Grid](https://carbondesignsystem.com/elements/2x-grid/overview/)
- AWS: [Cloudscape App Layout](https://cloudscape.design/components/app-layout/), [Split View](https://cloudscape.design/patterns/resource-management/view/split-view/), [Content Density](https://cloudscape.design/foundation/visual-foundation/content-density/)
- Google: [Logs Explorer](https://docs.cloud.google.com/logging/docs/view/logs-explorer-interface), [Material adaptive guidance (Android)](https://developer.android.com/codelabs/adaptive-material-guidance)
- Bloomberg: [Terminal](https://professional.bloomberg.com/products/bloomberg-terminal/), [Relaunching Launchpad](https://www.bloomberg.com/ux/2017/11/10/relaunching-launchpad-disguising-ux-revolution-within-evolution/)
- J.P. Morgan: [Salt Density](https://www.saltdesignsystem.com/salt/foundations/density), [Size](https://www.saltdesignsystem.com/salt/foundations/size), [Spacing](https://www.saltdesignsystem.com/salt/foundations/spacing)
- Goldman Sachs: [Engineering Principles of the GS Design System](https://developer.gs.com/blog/posts/engineering-principles-of-the-gs-design-system) (공식 대체 자료)
- W3C: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum)

## 정리

디자인 시스템을 선택하는 일은 컴포넌트의 모양을 고르는 데 그치지 않습니다. 업무 목적에 맞춰 화면 구조를 먼저 결정하고, 정보 밀도와 인터랙션을 설정한 다음, 그 기준을 AI 프롬프트로 전달하는 과정입니다. 세 HTML을 같은 조건에서 비교해 보면 레퍼런스와 지시문에 따라 화면 구조가 얼마나 달라지는지 직접 관찰할 수 있습니다.
