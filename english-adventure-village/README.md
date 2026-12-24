# English Adventure Village
Speak. Explore. Experience.

해외여행·영어회화·미션형 학습을 결합한 가상의 영어 테마파크 MVP.
**실제 시설/예약/결제 서비스가 아닙니다.** 브라우저에만 저장되는 닉네임과 학습 기록을 제외하고 개인정보를 수집하거나 전송하지 않습니다.

## 실행
Node.js 22 이상 권장. 프로젝트 폴더에서:
```bash
npm ci
npm run dev
```
터미널의 로컬 주소를 열어 주세요. 개발/빌드 의존성 버전은 package-lock.json에 기록되어 있습니다.

## 기능
- 홈, 소개, 프로그램 목록·상세, 지도, 여권, 퀴즈, 갤러리, 예약, 공지, FAQ, 404 (12개 화면 유형)
- 8개 체험, 12개 지도 장소, 프로그램 검색·연령·난이도·카테고리 필터
- 한국어/영어 전환, 반응형 헤더, 지도 확대/축소 및 장소 선택
- 상세 페이지의 자체 실습용 체크리스트로 스탬프 획득, XP/레벨/업적, 전체 완료 시 인쇄용 수료증
- 3단계 난이도별 5문제(총 15문제), 5개 유형, 해설과 최고 점수
- 갤러리 확대, 단계별 예약 데모(실제 접수 없음)
- 로컬 저장: eav-lang, eav-passport. 동일 브라우저·동일 출처에서 유지, 저장소 삭제/다른 기기에서는 공유되지 않음.

## GitHub Pages (수동 배포)
1. GitHub에 `english-adventure-village` 저장소를 생성한다(소스가 공개될 수 있으므로 공개 여부를 직접 검토).
2. 프로젝트의 모든 파일(숨김 파일과 .github 포함)을 커밋한다. node_modules 및 dist는 제외한다.
3. 저장소 Settings > Pages에서 GitHub Actions를 배포 소스로 설정한다.
4. Actions > Deploy Pages (manual approval only) > Run workflow를 사용자가 명시적으로 실행한다.
5. 실행 완료 후 제공된 Pages 주소에서 확인한다.

`base: './'`와 HashRouter를 사용하여 저장소 하위 경로 및 해시 주소 직접 진입/새로고침에 대응한다. 배포 워크플로는 workflow_dispatch 전용이며 자동 공개 배포하지 않는다. CI는 push/PR에서 검사만 한다. 해당 GitHub 계정의 저장소 권한 및 Pages 지원 여부에 따라 설정이 달라질 수 있다.

## 검증 명령
```bash
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```
Playwright 검증은 빌드된 사이트에서 실행한다. 외부 Chromium 경로가 필요한 환경은 CHROMIUM_PATH 환경 변수를 지정한다.

## 구조
```
src/
  main.tsx           앱 진입 및 해시 라우팅
  App.tsx            공통 레이아웃, 컴포넌트, 페이지 및 로컬 상태
  data.ts            프로그램/시설/퀴즈/FAQ 데이터
  model.ts           저장 데이터 검증, 스탬프, XP, 예약 검증
  style.css          Tailwind 및 반응형 디자인 시스템
public/images/       창작 AI 이미지
tests/               Vitest 및 Playwright 테스트
.github/workflows/   검증 및 수동 Pages 배포
```

## 범위 및 한계
- 지도의 장소 배치 및 운영 정보, 체험 내용은 모두 창작된 데모 데이터.
- 이미지 2장은 AI 생성된 원본 이미지로, 체험 카드에 4×2 사진 시트를 CSS 배경 위치로 표시한다.
- 실제 서버, 회원 인증, 관리자, 실시간 AI NPC, 결제 및 실제 예약은 포함하지 않는다.
- 스탬프는 자체 실습 확인 기반이며 실제 참여/학습 평가를 인증하지 않는다.
- 다국어는 주요 화면 및 콘텐츠에 적용, 브랜드·영어 표현 및 일부 영문 고유명사는 유지한다.
- 완전한 접근성 인증이나 모든 브라우저 호환성을 보증하지 않는다.

## 빌드 결과만 미리보기
배포 패키지에 포함된 dist 폴더가 있다면 다음 명령으로 설치 없이 정적 미리보기를 실행할 수 있다.
```bash
python -m http.server 8080 --directory dist
```
브라우저에서 http://localhost:8080/ 접속. index.html을 파일로 직접 열지 말고 로컬 HTTP 서버를 이용한다.
