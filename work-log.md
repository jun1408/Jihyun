2026-11-11 16:08:33+09:00 / 11주차 게임기획안 양식에 맞춰 spec.md 작성 / spec.md, prompt.txt, work-log.md / 양식 원안의 산 생존·동물 전투·능력치 성장과 사용자가 선택한 블록 단위 건축을 기준으로 범위를 정함.
2026-11-11 16:11 / MVP 구현 작업 목록 재작성 / tasks.md, prompt.txt, work-log.md / 명세의 MVP만을 작은 검증·커밋 단위로 나누고 각 항목에 Live Server 확인 기준을 명시함.
2026-11-11 16:18 / 시작·플레이·결과 장면 분리 및 재시작 흐름 구현 / index.html, js/main.js, js/scenes/StartScene.js, js/scenes/GameScene.js, js/scenes/ResultScene.js, tasks.md, prompt.txt, work-log.md / 결과 데이터는 플레이 장면에서 결과 장면으로 전달하고 다시 하기는 동일 스테이지를 새로 시작하도록 구성함.
2026-11-11 16:21 / 기본 모듈 구조 분리 / js/state/GameState.js, js/input/PlayerInput.js, js/combat/CombatSystem.js, js/building/BuildingSystem.js, js/scenes/GameScene.js, tasks.md, prompt.txt, work-log.md / 기존 장면 전환을 유지하면서 입력·상태·전투·건축의 책임 경계를 별도 모듈로 마련함.
2026-11-11 16:35 / 모바일 2D 생존 게임 명세와 작업 목록 갱신 / spec.md, tasks.md, prompt.txt, work-log.md / 관찰자 시점과 1인칭 2D 행동 화면 전환을 중심으로 자원·전투·방향별 벽 건축 흐름을 재정의함.
2026-11-11 16:39 / 세 맵과 30일 건축 해금 조건 반영 / spec.md, tasks.md, prompt.txt, work-log.md / 맵별 생존 후 건축하는 진행 구조를 세 개의 가상 지역과 순차 완료 조건으로 구체화함.
2026-11-11 16:44 / 모바일 세로 화면 비율 적용 / index.html, js/main.js, js/scenes/StartScene.js, js/scenes/GameScene.js, js/scenes/ResultScene.js, tasks.md, prompt.txt, work-log.md / 540×960 캔버스와 세로 레이아웃으로 기존 장면 전환을 유지하면서 모바일 화면 기준을 맞춤.
2026-11-18 15:48 / 게임 디자인 가이드 작성 / design.md, prompt.txt, work-log.md / 명세의 모바일 2D 생존·관찰자 및 행동 시점 전환에 맞춰 제한된 팔레트와 단순한 카툰 UI 기준을 정의함.
2026-11-18 15:56 / 화면 중앙 정렬 및 전투 조작·색상 기준 갱신 / index.html, spec.md, tasks.md, design.md, prompt.txt, work-log.md / 캔버스가 부모 너비의 중앙에 고정되도록 하고, 최대 5색 팔레트 안에서 해·동물 강도와 화면 직접 공격 방식을 일관되게 정의함.
2026-11-18 15:57 / 디자인 가이드 기반 시작 화면 개선 / js/scenes/StartScene.js, prompt.txt, work-log.md / 시작 화면에만 제한된 팔레트의 낮 풍경, 둥근 카툰 나무와 입체감 있는 큰 시작 버튼을 적용함.
2026-11-18 16:03 / 이미지 생성용 배경·캐릭터 프롬프트 작성 / image-prompts.md, prompt.txt, work-log.md / 세 맵의 관찰자 배경과 플레이어 캐릭터가 동일한 5색 카툰 스타일을 유지하도록 생성 조건을 구체화함.
2026-11-18 16:08 / 맵별 낮·밤 색상 프롬프트 조정 / image-prompts.md, prompt.txt, work-log.md / 숲과 고원은 낮·밤 변형을 분리하고 협곡은 시간대와 무관한 남색 중심 배경으로 정의함.
2026-11-18 16:10 / 캐릭터 프롬프트 색상 제한 / image-prompts.md, prompt.txt, work-log.md / 플레이어 캐릭터와 단색 배경에서 갈색·남색·녹색만 쓰도록 명시해 배경과 구분되는 제한된 색 체계를 적용함.
2026-11-18 16:38 / 게임 이미지 자산 목록 검토 / prompt.txt, work-log.md / 명세와 디자인을 기준으로 관찰자·1인칭 화면, 적, 자원, 전투 표현에 필요한 이미지와 코드로 처리할 요소를 구분함.
2026-11-18 16:56 / 게임용 이미지 자산 21종 생성 / assets/images/*.png, prompt.txt, work-log.md / 명세와 디자인 팔레트에 맞춰 관찰자·1인칭 배경 10종과 투명 캐릭터·자원·검·동물 스프라이트 11종을 생성하고 규격과 알파 채널을 검증함.
2026-11-18 17:03 / 게임 이미지 자산의 화면 적용 / js/assets/AssetCatalog.js, js/scenes/StartScene.js, js/scenes/GameScene.js, js/state/GameState.js, js/input/PlayerInput.js, prompt.txt, work-log.md / 자산 경로를 모듈화하고 시작·관찰자·방향 행동·전투·건축 화면에 이미지를 연결했으며 브라우저 검증이 중단되어 tasks.md 항목은 체크하지 않음.

2026-11-25T16:05:27+09:00 / spec.md 맨 아래에 '## 출시' 항목 추가 / spec.md / 요청한 네 항목(GitHub Pages, 원스토어 SDK 기본 연동, 일반 브라우저 플레이, 광고·결제 미포함)만 최소한으로 기재

2026-11-25T16:09:47+09:00 / 원스토어 웹게임 SDK 기본 연동 / index.html, js/main.js / spec.md 출시 항목 기준: SDK 로드→init→progress→startGameAsync 흐름, err 시 일반 브라우저로 간주해 바로 게임 시작, pause/resume 처리, 광고·결제 미포함

2026-11-25T16:46:34+09:00 / SDK 로드 실패 시 게임 미시작 버그 수정 / index.html / 정적 import → 동적 import().catch()로 변경: 로컬(Live Server) 환경에서 CDN 접근 불가 시에도 startWithoutSdk() 호출로 게임 정상 시작

2026-11-25T16:54:41+09:00 / GitHub Pages에서 빈 화면 버그 수정 / index.html / initializeAsync가 GitHub Pages(실제 HTTPS)에서 응답 없이 멈추는 현상 → Promise.race()로 3초 타임아웃 추가

2026-12-08T00:09:14+09:00 / Live Server 및 GitHub Pages 빈 화면(이벤트 타이밍) 수정 / index.html, js/main.js / js/main.js 로드 전에 onestore:ready/init 이벤트가 먼저 발송되던 레이스 컨디션 해결: window.ONEStoreReady·window._oneStoreSDK 플래그 확인 후 즉시 boot() 실행 및 중복 실행 방지 가드 추가

2026-12-08T00:16:46+09:00 / 방향 라벨·30초 낮/밤 전환·랜덤 동물·나무 3개→블록 1개·왼쪽 아래 나무 열매 드롭 및 이동 획득 구현 / spec.md, js/state/GameState.js, js/scenes/GameScene.js / spec.md 규칙에 나무 3개→블록 1개 제작 반영, GameState에 wood·isNight·walls·currentEncounter·berryOnGround 상태 추가, GameScene에 30초 주기 낮/밤 전환·랜덤 동물 출현·열매 이동 획득 및 블록 소모 건축 적용

2026-12-08T00:23:22+09:00 / 낮밤 20초·나무 30% 드롭·5일 생존 조건·자동 방향별 전투 전환 / spec.md, tasks.md, js/state/GameState.js, js/scenes/GameScene.js / 명세·작업목록 5일 생존으로 통일, 낮밤 주기 20초, 나무 클릭 30:70 확률 드롭, 전투화면 보기 버튼 제거 후 15초마다 랜덤 방향·동물 출현 시 자동 전투 화면 진입

2026-12-08T00:28:24+09:00 / 전투 대치 중 이탈 방지·열매/동물 빈도 완화·10일 내 4벽 완성 규칙 적용 / spec.md, tasks.md, js/state/GameState.js, js/scenes/GameScene.js / 전투 화면 뒤로가기 제거 및 처치 후 복귀 구현, 열매 자동 드롭 제거 및 나무 드롭률 12%로 하향, 동물 출현 주기 25초로 완화, 10일 제한 및 4벽 완성 시 스테이지 진행/성공 판정 구현

2026-12-08T00:35:23+09:00 / tasks.md에서 관찰자 시점·방향 전환 섹션 제거 및 구현 완료 항목 체크 / tasks.md / 요청에 따라 2번 섹션 제거 후 2~6번으로 재정렬, 현재 코드(PlayerInput, GameState, GameScene, ResultScene)에서 실제 구현된 항목만 [x] 표시

2026-12-08T00:39:36+09:00 / 검 제작 제거 및 전투 승패·체력/능력치 시스템 구현 / spec.md, tasks.md, js/state/GameState.js, js/combat/CombatSystem.js, js/scenes/GameScene.js / 명세·작업목록·상태에서 검 제작 제거, CombatSystem에 패배 시 체력 -30 및 승리 시 체력 -10(이후 승리마다 방어력 +3으로 피해 3씩 감소) 로직 구현, GameScene에 전투 제한 시간 타이머 및 체력 0 이하 실패 처리 연결

2026-12-08T00:48:14+09:00 / 첫 화면 제목·부제·사용 설명서 칸 배치, 동물 출현 20초, 맵별 동물 강도 차등 구현 / js/scenes/StartScene.js, js/combat/CombatSystem.js, js/scenes/GameScene.js, tasks.md / StartScene 둥근 카드 내 제목·안내 문구 정렬 및 사용 설명서 카드 추가, 동물 출현 주기 20초로 조정, 다음 미완료 task(맵별 동물 강도 차등) 구현 및 tasks.md 체크

2026-12-08T00:56:48+09:00 / 동물 반격(토끼 약함·맷돼지 비슷·호랑이 강함) 및 사용 설명서 팝업 화면 구현 / js/combat/CombatSystem.js, js/scenes/GameScene.js, js/scenes/StartScene.js / CombatSystem에 동물별 체력·공격력·공격 주기 정의 및 GameScene 전투 중 실시간 반격 타이머·연출 추가, StartScene 사용 설명서 칸 클릭 시 요청 문구 3항목 팝업 표시 및 닫기 기능 구현

2026-12-08T01:13:16+09:00 / 사용 설명서 칸 축소 및 Web Audio API 효과음 모듈 생성 / js/scenes/StartScene.js, js/assets/audio.js / 사용 설명서 박스 크기 축소(340x108), 게임 코드 연동 없이 Web Audio API 기반 3종 효과음(나뭇잎 2초·대치 5초·클릭 0.1초) 모듈 생성

2026-12-08T01:16:18+09:00 / 효과음 볼륨 0.5·반복 효과음 피치 변동·각 씬 연동 / js/assets/audio.js, js/scenes/StartScene.js, js/scenes/GameScene.js, js/scenes/ResultScene.js / MASTER_VOLUME 0.5 적용 및 나무·전투 효과음에 미세 피치 변동 추가(버튼음은 피치 고정), 모든 효과음 재생 코드를 audio.js에 모으고 각 씬의 나무 클릭·전투 대치·버튼 클릭 시점에 연결

2026-12-08T01:20:00+09:00 / 전투 10초·반격 빈도 상향, 동물 15초 출현, tasks.md 미완료 항목 제거 / js/combat/CombatSystem.js, js/scenes/GameScene.js, tasks.md / 전투 제한 시간 10초·동물 체력(6/9/12)·공격 주기(1.2s/1.0s/0.85s) 조정, 동물 출현 주기 15초로 변경, tasks.md에서 미완료 항목([ ]) 제거

2026-12-08T01:51:38+09:00 / assets/audio/audio.js 경로 연결 및 assets/audio/bgm.mp3 배경음악 추가 / js/scenes/StartScene.js, js/scenes/GameScene.js, js/scenes/ResultScene.js / 씬들의 효과음 import를 ../../assets/audio/audio.js로 통일하고, StartScene에서 bgm.mp3를 로드해 첫 터치·클릭 이후 볼륨 0.3으로 반복 재생

2026-12-08T01:53:54+09:00 / 열매 획득 시 체력 +5 증가 및 CREDITS.md 생성 / js/scenes/GameScene.js, CREDITS.md / collectBerry()에서 열매 획득 시 체력 +5 추가, assets/images 21종과 assets/audio 2종을 정리한 CREDITS.md 작성

2026-12-08T02:13:46+09:00 / 열매 수량 누적 없이 획득 시 체력만 회복하도록 요구사항 정리 / spec.md, tasks.md, prompt.txt, work-log.md / 현재 코드가 이미 열매를 수량으로 세지 않고 획득 시 체력 +5만 적용하므로 동작은 유지하고 명세와 작업 기준을 실제 구현 및 요청에 맞춤

2026-12-08T02:22:22+09:00 / 실패 화면에서 남은 병력 표시 제거 / js/scenes/ResultScene.js, tasks.md, prompt.txt, work-log.md / 요청한 출시 항목은 spec.md 맨 아래에 이미 있어 유지하고 성공 화면은 그대로 두면서 실패 화면에서만 남은 병력을 숨김

2026-12-08T02:24:11+09:00 / 원스토어 웹게임 SDK 기본 연동 구현 / index.html, js/main.js, js/scenes/StartScene.js, prompt.txt, work-log.md / SDK를 Phaser와 게임 코드보다 먼저 로드하고 초기화 err의 일반 브라우저 분기, 실제 에셋 로딩 진행률, 로딩 완료 후 startGameAsync 및 pause/resume 처리를 연결하고 광고·결제는 추가하지 않음
