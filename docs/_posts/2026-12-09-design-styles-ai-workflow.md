---
title: "시각적으로는 익숙하지만 이름이 낯선 디자인 스타일 19선 및 AI 실무 워크플로우"
description: "투알 드 주이, 기요셰, 로카유 등 디자인 스타일 19개와 레퍼런스 탐색부터 AI 시안 제작까지의 작업 흐름을 정리했습니다."
category: design
tags: ["디자인 레퍼런스", "패턴", "Midjourney", "Notion"]
date: 2026-12-09 14:40:00 +0900
---

일상 속 명품 패키지, 지폐, 시계 다이얼, 인테리어 벽지 등에서 매우 흔하게 보지만 정확한 명칭은 생소한 디자인 스타일은 주로 유럽 고전 장식미술, 전통 공예, 특수 인쇄 기법에 뿌리를 두고 있습니다.

투알 드 주이(Toile de Jouy), 기요셰(Guilloché), 로카유(Rocaille) 등 19개 항목의 시각적 특징과 AI 프롬프트 키워드를 모았습니다. 각 스타일의 원형을 찾아볼 아카이브, 시안 제작 흐름, 스프레드시트와 Notion으로 가져올 수 있는 통합표와 CSV도 함께 제공합니다.

## 1. 시각적으로는 익숙하지만 이름이 낯선 디자인 스타일 19선

### ① 패턴 & 텍스타일 계열

| 스타일 명칭 | 일상에서 흔히 보는 곳 (시각적 연상) | 핵심 특징 & AI 프롬프트 키워드 | 참고 링크 |
| --- | --- | --- | --- |
| Toile de Jouy (투알 드 주이) | 디올(Dior) 패키지·패브릭, 클래식 유럽 벽지, 침구류 | 흰색 또는 아이보리 바탕 위에 남색·붉은색 등 단색(Monochrome)으로 목가적인 전원 풍경, 인물, 동식물을 동판화처럼 섬세하게 반복 인쇄한 프랑스 전통 패턴. (toile de jouy pattern, monochrome pastoral etching, french botanical fabric) | [The Met 소장품 (Oberkampf 원형)](<https://www.metmuseum.org/art/collection/search/208809>) |
| Damask (다마스크) | 고급 호텔 벽지, 커튼, 명품 화장품 박스 | 바탕과 무늬의 광택 차이(또는 톤온톤)로 표현되는 좌우 대칭의 화려한 식물·꽃무늬 직조 패턴. (damask pattern, symmetrical botanical, tonal jacquard) | [The Met 소장품 (16세기 실크 다마스크)](<https://www.metmuseum.org/art/collection/search/227205>) |
| Chinoiserie (시누아즈리) | 유럽 명품 찻잔, 에르메스 스카프, 고급 벽지 | 17~18세기 유럽인이 상상한 동양풍(화조, 누각, 정원, 도자기)을 로코코 감각으로 재해석한 장식 스타일. (chinoiserie wallpaper, whimsical oriental motifs, hand-painted) | [V&A 컬렉션](<https://www.vam.ac.uk/collections/chinoiserie>) · [V&A 해설](<https://www.vam.ac.uk/articles/chinoiserie-an-introduction>) |
| Ikat (이카트) | 보헤미안 인테리어 쿠션, 리조트 패션 원단 | 직조 전 실을 묶어 염색하기 때문에 패턴의 경계선이 깃털처럼 미세하게 번져 보이는 기하학 문양. (ikat textile pattern, blurred edges, woven geometric) | [The Met 이카트 전시 아카이브](<https://www.metmuseum.org/exhibitions/listings/2006/ikat-textiles>) |
| Meander / Greek Key (미앤더) | 베르사체(Versace) 테두리, 고대 신전·도자기 | 하나의 선이 직각으로 꺾이며 끊임없이 이어지는 고대 그리스식 기하학 테두리(뇌문). (greek key border, meander geometric motif, classical) | [Wikipedia (도판 및 건축 예시)](<https://en.wikipedia.org/wiki/Meander_%28art%29>) |
| Acanthus (아칸서스) | 고전 건축 기둥 머리, 앤티크 거울 프레임, 상장 테두리 | 지중해 식물 아칸서스의 잎이 역동적으로 굽이치며 감아 올라가는 고전 조각·장식 모티프. (acanthus leaf ornament, classical relief, scrolling foliage) | [Britannica (고전 장식 해설)](<https://www.britannica.com/art/acanthus-ornamental-motif>) |
{: .design-reference-table tabindex="0" aria-label="패턴과 텍스타일 스타일" }

### ② 공예·표면 장식 & 텍스처 계열

| 스타일 명칭 | 일상에서 흔히 보는 곳 (시각적 연상) | 핵심 특징 & AI 프롬프트 키워드 | 참고 링크 |
| --- | --- | --- | --- |
| Guilloché (기요셰) | 지폐·여권의 위조방지 문양, 명품 시계 다이얼(브레게 등), 수료증 테두리 | 정교하게 얽히고 반복되는 미세한 기하학 곡선(나선, 물결, 로제트) 장식. 금속 시계 다이얼에는 엔진 터닝으로 새기고 지폐나 증서에서는 인쇄 문양으로 구현합니다. (guilloche engraving, intricate geometric linework, banknote security pattern) | [Wikipedia (시계·파베르제 예시)](<https://en.wikipedia.org/wiki/Guilloch%C3%A9>) · [The Met 칼럼](<https://www.metmuseum.org/perspectives/revolutions-in-time-timekeeping-tour>) |
| Rocaille (로카유) | 베르사유 궁전 실내 장식, 앤티크 거울·액자 프레임, 클래식 향수병 | 조개껍데기, 자갈, 물결, C·S자 곡선을 비대칭적이고 유려하게 엮어낸 18세기 프랑스 로코코 양식의 핵심 입체 장식 모티프. (rocaille ornament, asymmetrical rococo scrollwork, shell and foliage carving) | [Britannica (로코코 장식 해설)](<https://www.britannica.com/art/rocaille>) |
| Filigree (필리그리) | 앤티크 주얼리, 향수병 금속 캡, 판타지 게임 UI | 아주 가는 금·은 실을 꼬아 레이스처럼 정교하게 세공한 투각 장식. (intricate metal filigree, lace-like metalwork, ornate) | [Britannica (금속 세공 해설)](<https://www.britannica.com/art/filigree>) |
| Cloisonné (클루아조네 / 칠보) | 에나멜 배지, 동양·비잔틴 보석함, 스테인드글라스풍 그래픽 | 금속 선으로 칸을 나누고 그 안에 색유리 유약을 채워 구워 선명한 금속 테두리가 돋보이는 기법. (cloisonne enamel, gold wire outlines, glossy jewel tones) | [The Met 에세이](<https://www.metmuseum.org/essays/chinese-cloisonne>) · [The Met 소장품](<https://www.metmuseum.org/art/collection/search/40726>) |
| Pietra Dura (피에트라 두라) | 타지마할 벽면, 르네상스 대리석 테이블 | 다양한 색상의 대리석과 준보석을 정밀하게 잘라 맞춰 회화처럼 상감하는 석재 모자이크. (pietra dura inlay, polished marble mosaic, botanical stone) | [Wikipedia (타지마할·피렌체 예시)](<https://en.wikipedia.org/wiki/Pietra_dura>) · [Britannica](<https://www.britannica.com/topic/pietra-dura>) |
| Marquetry (마케트리) | 고급 앤티크 가구, 롤스로이스 차량 내부 우드 트림 | 색과 나뭇결이 다른 얇은 목재(베니어) 조각을 퍼즐처럼 맞춰 기하학·회화 무늬를 만드는 기법. (wood marquetry, geometric veneer inlay, craftsmanship) | [Britannica (목재 상감 해설)](<https://www.britannica.com/art/marquetry>) · [The Met 소장품](<https://www.metmuseum.org/art/collection/search/909995>) |
| Zellige (젤리지) / Azulejo (아줄레주) | 트렌디한 카페 벽면, 지중해풍 패키지 | 젤리지는 모로코의 전통 수제 유약 타일입니다. 고르지 않은 표면에 빛이 닿으면 조각마다 반사가 달라 보입니다. 아줄레주는 이베리아반도의 채색 타일입니다. 포르투갈의 청화 타일이 대표적인 예입니다. (moroccan zellige tile, iridescent glaze / portuguese azulejo blue tile) | Zellige: [Wikipedia](<https://en.wikipedia.org/wiki/Zellij>) / Azulejo: [Britannica](<https://www.britannica.com/art/azulejo>) · [The Met 칼럼](<https://www.metmuseum.org/perspectives/penafiels-azulejos-and-cellars>) · [SERA 소재 가이드](<https://serasurfaces.com/pages/material-guide-zellige>) |
| Kintsugi (킨츠기) | 럭셔리 브랜드 캠페인, 3D 추상 아트워크 | 깨진 도자기의 틈을 옻칠과 금가루로 이어 붙여 결함과 균열을 황금빛 장식으로 승화한 미학. (kintsugi ceramic, gold lacquer seams, wabi-sabi) | [Britannica (기법·미학 해설)](<https://www.britannica.com/art/kintsugi-ceramics>) |
{: .design-reference-table tabindex="0" aria-label="공예와 표면 장식 스타일" }

### ③ 인쇄·그래픽·회화 기법 계열

| 스타일 명칭 | 일상에서 흔히 보는 곳 (시각적 연상) | 핵심 특징 & AI 프롬프트 키워드 | 참고 링크 |
| --- | --- | --- | --- |
| Trompe-l'œil (트롱프뢰유) | 착시 벽화, 명품 브랜드의 평면 옷 위 입체 프린트 | 평면 위에 극사실적인 그림자와 원근을 그려 실제 3D 사물처럼 눈을 속이는 착시 기법. (trompe-l'oeil illusion, hyperrealistic architectural painting) | [Britannica (착시 회화 해설)](<https://www.britannica.com/art/trompe-loeil>) |
| Grisaille (그리자유) | 유럽 궁전 천장화, 클래식 와인·향수 패키지 | 주로 회색 계열의 단색 명암으로 대리석 부조 조각처럼 입체감을 구현하는 기법. (grisaille painting, monochrome sculptural relief, chiaroscuro) | [Britannica](<https://www.britannica.com/art/grisaille>) · [The Met 소장품](<https://www.metmuseum.org/art/collection/search/478999>) |
| Mezzotint (메조틴트) / Stippling (스티플링) | 지폐 초상화(점각), 크래프트 맥주·와인 라벨, 식물 도감 | 메조틴트는 벨벳처럼 부드럽고 깊은 흑백 동판화, 스티플링은 수많은 점의 밀도로 명암을 내는 점묘 기법. (mezzotint engraving, velvety dark tones / botanical stippling ink illustration) | Mezzotint: [The Met 에세이](<https://www.metmuseum.org/essays/the-printed-image-in-the-west-mezzotint>) / Stippling: [Wikipedia](<https://en.wikipedia.org/wiki/Stipple_engraving>) · [캐나다 중앙은행 요판 해설](<https://www.bankofcanada.ca/wp-content/uploads/2010/07/promo_art.pdf#page=10>) |
| Risograph (리소그래프) | 독립출판 포스터, 트렌디한 F&B 브랜드 일러스트 | 별색 잉크를 색마다 겹쳐 찍는 인쇄 방식. 미세한 망점과 색판이 살짝 어긋나는 정합 오차(misregistration)가 특유의 질감을 만듭니다. (risograph print, halftone grain, overprint misregistration) | [Wikipedia (공정·잉크 구조)](<https://en.wikipedia.org/wiki/Risograph>) · [V&A 블로그 사례](<https://www.vam.ac.uk/blog/dundee/gabriella-marcella-the-power-of-printing>) |
| Suminagashi (스미나가시) / Ebru (에브루) | 고급 양장본 면지, 뷰티 브랜드 패키지 패턴 | 물 위에 먹이나 물감을 띄워 붓으로 결을 만든 뒤 종이에 옮겨 찍는 전통 수면 마블링 기법. (suminagashi ink marbling, fluid organic swirls) | Suminagashi: [The Met 시연·해설](<https://www.metmuseum.org/perspectives/playing-with-paper>) / Ebru: [The Met 마블링 아카이브](<https://www.metmuseum.org/perspectives/marbled-paper>) · [UNESCO 무형유산](<https://ich.unesco.org/en/RL/ebru-turkish-art-of-marbling-00644>) |
{: .design-reference-table tabindex="0" aria-label="인쇄와 그래픽 기법" }

## 2. 예시를 찾아볼 수 있는 아카이브

박물관 아카이브에서는 소장품의 제작 시기, 기법, 재료를 확인할 수 있습니다. 현대적 응용 사례는 에스테틱 사전과 AI 스타일 라이브러리에서 찾아보세요.

### 고전 패턴·장식·공예 아카이브

- **V&A (빅토리아 앤 앨버트 박물관) 컬렉션**. 직물, 벽지, 공예품의 사진과 시대 해설을 찾아볼 수 있습니다. `Toile de Jouy`, `Rocaille`, `Chinoiserie`, `Damask`를 검색어로 써 보세요. [V&A 열기](<https://www.vam.ac.uk/collections>)
- **The Met (메트로폴리탄 미술관) Open Access**. 공개 도메인으로 표시된 작품 이미지는 CC0로 내려받을 수 있습니다. [The Met 열기](<https://www.metmuseum.org/hubs/open-access>)
- **Public Work (by Cosmos)**. 여러 기관의 공개 도메인 이미지를 시각적으로 탐색하는 검색 서비스입니다. [Public Work 열기](<https://www.cosmos.so/public-work>)
- **The Public Domain Review**. 희귀 판화, 고전 장식, 기하학 도판 등을 주제별로 큐레이션합니다. [The Public Domain Review 열기](<https://publicdomainreview.org/>)

### 현대 에스테틱 & AI 스타일 사전

- **CARI (Consumer Aesthetics Research Institute)**. Frutiger Aero 등 상업·그래픽 미학의 시각 어휘를 분류한 사전입니다. [CARI 열기](<https://cari.institute/aesthetics>)
- **Midlibrary**. 예술 기법, 디자인 스타일, 아티스트와 Midjourney 스타일 참조 코드를 비교할 수 있는 라이브러리입니다. [Midlibrary 열기](<https://midlibrary.io/midjourney>)

## 3. 전문 디자이너의 스타일 탐색 → 관리 → AI 활용 워크플로우

레퍼런스 탐색, 검색 가능한 형태로 정리, AI 시안 제작의 세 단계로 시각 어휘(Visual Vocabulary)를 실무에 적용할 수 있습니다.

### 1단계 탐색(Discovery)과 원형 확인

- **큐레이션 플랫폼 활용**. Cosmos, Savee, Are.na에서 레퍼런스를 탐색합니다. Are.na에서는 `Guilloché`, `Swiss Typography`처럼 특정 미학을 주제로 모은 채널에서 연관 자료를 찾아볼 수 있습니다.
- **역추적(Reverse Vocabulary)**. 레퍼런스의 이름을 모를 때 멀티모달 AI에 이미지를 보여 주고 장식 양식, 인쇄 기법, 질감, 시대적 배경을 영문 검색어로 분해해 달라고 요청합니다. 예를 들어 “이 이미지의 장식 양식, 인쇄 기법, 질감, 시대적 배경을 미술사·디자인 용어로 나눠 영어 검색어를 제안해 줘”라고 요청할 수 있습니다. 제안된 용어는 박물관 자료나 전문 사전과 대조합니다.

### 2단계 관리와 분류(Curation & Taxonomy)

- **로컬 DAM(Digital Asset Management) 구축**. 필요한 이미지는 이용 조건을 확인하고 Eagle 같은 아카이브 도구에 저장합니다. 기법(Guilloché), 재질(Gold Foil), 색상, 용도(Packaging)를 각각 태그로 붙이면 여러 기준을 조합해 찾기 쉽습니다.
- **스타일 코드 테스트 그리드(Test Grid)**. Notion이나 전용 라이브러리에 스타일명, 원형 레퍼런스, `--sref` 코드, 같은 프롬프트로 생성한 테스트 4~6컷, 승인 상태를 함께 기록합니다. 재현을 위해 Midjourney 모델 버전(`--v`)과 스타일 참조 버전(`--sv`)도 함께 남깁니다. [Midjourney Style Reference](<https://docs.midjourney.com/hc/en-us/articles/32180011136653-Style-Reference>)

### 3단계 AI 시안 제작과 후가공(AI Production)

- **이미지로 스타일 참조(Image-to-Style)**. 이용 조건에 맞는 소장품 이미지를 Midjourney `--sref`로 참조하고 `--sw`로 영향을 조절합니다. Stable Diffusion이나 FLUX를 쓸 때는 모델과 호환되는 IP-Adapter·LoRA를 목적에 맞게 선택합니다. 시안에서 선 굵기, 밀도, 여백을 비교합니다. [Midjourney Style Reference](<https://docs.midjourney.com/hc/en-us/articles/32180011136653-Style-Reference>) · [Diffusers IP-Adapter](<https://huggingface.co/docs/diffusers/using-diffusers/ip_adapter>)
- **스타일 결합(Style Fusion)**. Toile de Jouy의 동판화 화법에 사이버펑크 도시를 그리거나, Guilloché의 정밀한 기하학 선을 스위스 그리드 레이아웃과 Risograph 별색 질감에 결합해 볼 수 있습니다.
- **벡터 변환과 마감(Vectorize & Finishing)**
    - 패턴 원단화. 벽지나 패키지용 반복 패턴에는 Midjourney의 `--tile`로 만든 타일을 나란히 배치해 이음새를 확인합니다. [Midjourney Tile](<https://docs.midjourney.com/hc/en-us/articles/32197978340109-Tile>)
    - 벡터 변환 및 인쇄 사양화. 래스터 시안을 필요에 따라 Illustrator의 Image Trace로 벡터화하고 패스를 정리합니다. 최종 타이포그래피와 색상은 Figma·Illustrator·Photoshop에서 마감하고, 박(Foil)이나 형압이 필요한 경우 인쇄소 사양에 맞춥니다. [Adobe Illustrator Image Trace](<https://helpx.adobe.com/illustrator/desktop/manage-objects/traces-mockups-symbols/trace-images-to-convert-raster-into-vector-artwork.html>)

## 4. 스프레드시트 및 노션(Notion) 데이터베이스 입력용 통합 자료

### 4-1. 디자인 스타일 통합표

아래 통합표는 화면이 좁을 때 가로로 스크롤할 수 있습니다. Google Sheets, Excel 또는 Notion으로 옮기려면 이어지는 CSV를 사용하면 됩니다.

| 스타일명 (영문) | 스타일명 (국문) | 대분류 | 세부 태그 | 일상 속 예시 | 핵심 특징 | AI 프롬프트 키워드 | 참고 링크 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Toile de Jouy | 투알 드 주이 | 패턴·텍스타일 | 유럽고전, 모노크롬, 식물·자연, 동판화 | 디올 패키지·패브릭, 클래식 유럽 벽지, 침구류 | 흰색/아이보리 바탕 위 단색으로 목가적 풍경·동식물을 동판화처럼 반복 인쇄한 프랑스 전통 패턴 | toile de jouy pattern, monochrome pastoral etching, french botanical fabric | [참고 자료](<https://www.metmuseum.org/art/collection/search/208809>) |
| Damask | 다마스크 | 패턴·텍스타일 | 유럽고전, 대칭, 식물·자연, 텍스처 | 고급 호텔 벽지, 커튼, 명품 화장품 박스 | 바탕과 무늬의 광택 차이(또는 톤온톤)로 표현되는 좌우 대칭의 화려한 식물·꽃무늬 직조 패턴 | damask pattern, symmetrical botanical, tonal jacquard | [참고 자료](<https://www.metmuseum.org/art/collection/search/227205>) |
| Chinoiserie | 시누아즈리 | 패턴·텍스타일 | 유럽고전, 동양풍, 식물·자연, 로코코 | 유럽 명품 찻잔, 에르메스 스카프, 고급 벽지 | 17~18세기 유럽인이 상상한 동양풍(화조, 누각, 정원)을 로코코 감각으로 재해석한 장식 스타일 | chinoiserie wallpaper, whimsical oriental motifs, hand-painted | [참고 자료](<https://www.vam.ac.uk/collections/chinoiserie>) |
| Ikat | 이카트 | 패턴·텍스타일 | 기하학, 직조, 번짐효과, 에스닉 | 보헤미안 인테리어 쿠션, 리조트 패션 원단 | 직조 전 실을 묶어 염색해 패턴 경계선이 깃털처럼 미세하게 번져 보이는 기하학 문양 | ikat textile pattern, blurred edges, woven geometric | [참고 자료](<https://www.metmuseum.org/exhibitions/listings/2006/ikat-textiles>) |
| Meander / Greek Key | 미앤더 | 패턴·텍스타일 | 유럽고전, 기하학, 테두리, 미니멀 | 베르사체 테두리, 고대 신전·도자기 | 하나의 선이 직각으로 꺾이며 끊임없이 이어지는 고대 그리스식 기하학 테두리(뇌문) | greek key border, meander geometric motif, classical | [참고 자료](<https://en.wikipedia.org/wiki/Meander_%28art%29>) |
| Acanthus | 아칸서스 | 패턴·텍스타일 | 유럽고전, 식물·자연, 조각·부조, 테두리 | 고전 건축 기둥 머리, 앤티크 거울 프레임, 상장 테두리 | 지중해 식물 아칸서스 잎이 역동적으로 굽이치며 감아 올라가는 고전 조각·장식 모티프 | acanthus leaf ornament, classical relief, scrolling foliage | [참고 자료](<https://www.britannica.com/art/acanthus-ornamental-motif>) |
| Guilloché | 기요셰 | 공예·표면장식 | 기하학, 금속·세공, 정밀선화, 테두리 | 지폐·여권 위조방지 문양, 명품 시계 다이얼, 수료증 | 정교하게 얽히고 반복되는 미세한 기하학 곡선(나선, 물결, 로제트) 장식. 금속 시계 다이얼에는 엔진 터닝으로 새기고 지폐나 증서에서는 인쇄 문양으로 구현합니다 | guilloche engraving, intricate geometric linework, banknote security pattern | [참고 자료](<https://en.wikipedia.org/wiki/Guilloch%C3%A9>) |
| Rocaille | 로카유 | 공예·표면장식 | 유럽고전, 로코코, 비대칭, 조각·부조 | 베르사유 궁전 실내 장식, 앤티크 액자 프레임, 향수병 | 조개껍데기, 자갈, 물결, C·S자 곡선을 비대칭적이고 유려하게 엮어낸 18세기 로코코 입체 장식 | rocaille ornament, asymmetrical rococo scrollwork, shell and foliage carving | [참고 자료](<https://www.britannica.com/art/rocaille>) |
| Filigree | 필리그리 | 공예·표면장식 | 금속·세공, 투각, 레이스, 유럽고전 | 앤티크 주얼리, 향수병 금속 캡, 판타지 게임 UI | 아주 가는 금·은 실을 꼬아 레이스처럼 정교하게 세공한 투각 장식 | intricate metal filigree, lace-like metalwork, ornate | [참고 자료](<https://www.britannica.com/art/filigree>) |
| Cloisonné | 클루아조네 | 공예·표면장식 | 금속·세공, 유약·광택, 동양풍, 컬러풀 | 에나멜 배지, 동양·비잔틴 보석함, 스테인드글라스풍 | 금속 선으로 칸을 나누고 색유리 유약을 채워 구워 선명한 금속 테두리가 돋보이는 칠보 기법 | cloisonne enamel, gold wire outlines, glossy jewel tones | [참고 자료](<https://www.metmuseum.org/essays/chinese-cloisonne>) |
| Pietra Dura | 피에트라 두라 | 공예·표면장식 | 석재·대리석, 상감, 식물·자연, 텍스처 | 타지마할 벽면, 르네상스 대리석 테이블 | 다양한 색상의 대리석과 준보석을 정밀하게 잘라 맞춰 회화처럼 상감하는 석재 모자이크 | pietra dura inlay, polished marble mosaic, botanical stone | [참고 자료](<https://en.wikipedia.org/wiki/Pietra_dura>) |
| Marquetry | 마케트리 | 공예·표면장식 | 목재, 상감, 기하학, 텍스처 | 고급 앤티크 가구, 롤스로이스 차량 내부 우드 트림 | 색과 나뭇결이 다른 얇은 목재(베니어) 조각을 퍼즐처럼 맞춰 기하학·회화 무늬를 만드는 기법 | wood marquetry, geometric veneer inlay, craftsmanship | [참고 자료](<https://www.britannica.com/art/marquetry>) |
| Zellige / Azulejo | 젤리지 / 아줄레주 | 공예·표면장식 | 타일·세라믹, 기하학, 유약·광택, 지중해·이슬람 | 트렌디한 카페 벽면, 지중해풍 패키지 | 젤리지는 모로코의 전통 수제 유약 타일입니다. 고르지 않은 표면에 빛이 닿으면 조각마다 반사가 달라 보입니다. 아줄레주는 이베리아반도의 채색 타일입니다. 포르투갈의 청화 타일이 대표적인 예입니다 | moroccan zellige tile, iridescent glaze, portuguese azulejo blue tile | [참고 자료](<https://en.wikipedia.org/wiki/Zellij>) |
| Kintsugi | 킨츠기 | 공예·표면장식 | 타일·세라믹, 금속·세공, 동양풍, 텍스처 | 럭셔리 브랜드 캠페인, 3D 추상 아트워크 | 깨진 도자기의 틈을 옻칠과 금가루로 이어 붙여 결함과 균열을 황금빛 장식으로 승화한 미학 | kintsugi ceramic, gold lacquer seams, wabi-sabi | [참고 자료](<https://www.britannica.com/art/kintsugi-ceramics>) |
| Trompe-l'œil | 트롱프뢰유 | 인쇄·그래픽 | 착시·입체, 극사실, 유럽고전, 회화 | 착시 벽화, 명품 브랜드의 평면 옷 위 입체 프린트 | 평면 위에 극사실적인 그림자와 원근을 그려 실제 3D 사물처럼 눈을 속이는 착시 기법 | trompe-l'oeil illusion, hyperrealistic architectural painting | [참고 자료](<https://www.britannica.com/art/trompe-loeil>) |
| Grisaille | 그리자유 | 인쇄·그래픽 | 모노크롬, 조각·부조, 착시·입체, 유럽고전 | 유럽 궁전 천장화, 클래식 와인·향수 패키지 | 주로 회색 계열의 단색 명암으로 대리석 부조 조각처럼 입체감을 구현하는 기법 | grisaille painting, monochrome sculptural relief, chiaroscuro | [참고 자료](<https://www.britannica.com/art/grisaille>) |
| Mezzotint / Stippling | 메조틴트 / 스티플링 | 인쇄·그래픽 | 모노크롬, 동판화, 점묘, 정밀선화 | 지폐 초상화(점각), 크래프트 맥주·와인 라벨, 식물 도감 | 메조틴트는 벨벳처럼 깊은 흑백 동판화, 스티플링은 점의 밀도로 명암을 내는 점묘 기법 | mezzotint engraving, velvety dark tones, botanical stippling ink illustration | [참고 자료](<https://www.metmuseum.org/essays/the-printed-image-in-the-west-mezzotint>) |
| Risograph | 리소그래프 | 인쇄·그래픽 | 인쇄기법, 망점·그레인, 레트로, 컬러풀 | 독립출판 포스터, 트렌디한 F&B 브랜드 일러스트 | 별색 잉크를 색마다 겹쳐 찍는 인쇄 방식. 미세한 망점과 색판이 살짝 어긋나는 정합 오차(misregistration)가 특유의 질감을 만듭니다 | risograph print, halftone grain, overprint misregistration | [참고 자료](<https://en.wikipedia.org/wiki/Risograph>) |
| Suminagashi / Ebru | 스미나가시 / 에브루 | 인쇄·그래픽 | 마블링, 유동적, 동양풍, 지중해·이슬람 | 고급 양장본 면지, 뷰티 브랜드 패키지 패턴 | 물 위에 먹이나 물감을 띄워 결을 만든 뒤 종이에 옮겨 찍는 전통 수면 마블링 기법 | suminagashi ink marbling, ebru marbled paper, fluid organic swirls | [참고 자료](<https://www.metmuseum.org/perspectives/marbled-paper>) |
{: .design-reference-table .design-reference-index tabindex="0" aria-label="디자인 스타일 19선 통합표" }

### 4-2. CSV 파일 (Notion / Google Sheets / Excel)

[디자인 스타일 19선 CSV 다운로드]({{ '/assets/downloads/design-styles-ai-workflow.csv' | relative_url }}){: download="design-styles-ai-workflow.csv"}

Notion에서는 **설정 → 가져오기 → CSV**에서 파일을 선택한 뒤 각 열을 속성에 매핑합니다. `세부 태그`에 여러 태그가 쉼표로 들어 있으므로 텍스트 속성으로 먼저 가져온 뒤 다중 선택으로 정리합니다. Google Sheets와 Excel에서는 UTF-8 CSV로 가져올 수 있습니다. [Notion CSV 가져오기](<https://www.notion.com/help/import-data-into-notion>)

### 4-3. 노션 DB 속성(Property) 권장 세팅

임포트 후 아래처럼 속성 타입을 맞추고 갤러리 뷰(Gallery View)를 추가하면 시각 레퍼런스 라이브러리로 쓰기 좋습니다.

- **스타일명 (영문)**: 제목 (Title)
- **대분류**: 선택 (Select) — 패턴·텍스타일 / 공예·표면장식 / 인쇄·그래픽
- **세부 태그**: 다중 선택 (Multi-select) — 기법·재질·무드별 교차 필터링용
- **참고 링크**: URL
- **추가 권장 속성 2가지**:
    - **대표 이미지** (파일과 미디어): 갤러리 뷰의 카드 커버로 설정
    - **SREF / 테스트 코드** (텍스트): Midjourney --sref 코드나 사내 승인된 프롬프트 버전 기록용
