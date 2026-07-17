# mobile-phaser-game

`심야 택배 생존기`는 Android Chrome을 우선 지원하는 세로형 모바일 Phaser 4 프로토타입 프로젝트입니다.

## 기술 구성

- Phaser 4.2.1
- TypeScript
- Vite
- npm
- 기준 화면 크기: 360×640

## 실행 방법

```bash
npm install
npm run typecheck
npm run build
npm run dev
```

개발 서버 실행 후 브라우저에서 표시되는 Vite 주소를 Android Chrome 또는 데스크톱 브라우저로 열어 확인합니다.

## 현재 구현 범위

이번 단계는 실제 주행 게임이 아니라 첫 화면과 게임 화면의 시각적 뼈대를 만드는 단계입니다.

- `BootScene`: 향후 이미지와 사운드 로드를 준비하는 장면입니다. 현재는 외부 에셋을 불러오지 않고 바로 `StartScene`으로 이동합니다.
- `StartScene`: 게임 가제, 간단한 부제, `배달 시작` 버튼을 표시합니다.
- `GameScene`: 세로형 도로, 중앙 차선, 임시 플레이어 오토바이 도형, 상단 임시 체력/연료/시간 UI만 표시합니다.

아직 구현하지 않은 기능은 다음과 같습니다.

- 플레이어 이동
- 장애물 생성
- 충돌 판정
- 연료 감소 로직
- 점수와 보상 계산
- 아이템 획득
- 실제 이미지, 스프라이트 시트, 사운드

## 확장용 폴더 구조

```text
src/scenes   Phaser Scene 파일
src/ui       HUD 등 UI 구성 요소
src/game     임시 그래픽과 게임 오브젝트 생성 헬퍼
src/assets   향후 이미지, 스프라이트 시트, 사운드 에셋 위치
src/config   화면 크기, Phaser 설정, 에셋 키 상수
```

## 에셋 키 규칙

향후 실제 그래픽을 적용할 때는 `src/config/assetKeys.ts`의 키를 사용합니다.

예시:

- `player-bike`
- `road-background`
- `obstacle-car-01`
- `obstacle-car-02`
- `delivery-box`
- `fuel-item`
- `destination-marker`
- `ui-heart`
- `ui-fuel`

## GitHub Actions 결과 확인

모바일 GitHub 앱 또는 모바일 브라우저에서 저장소의 `Actions` 탭을 열고 최신 `CI` 실행을 선택하면 `npm install`, `npm run typecheck`, `npm run build` 단계의 성공 여부와 로그를 확인할 수 있습니다. 빌드가 성공하면 실행 상세 화면의 artifact에서 `dist` 결과물을 내려받을 수 있습니다.
