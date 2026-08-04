# 아자미노 홈페이지 비디오 및 메일 연동 상세 설계서 (Detailed Design Specification)

본 설계서는 아자미노 케어푸드(Azamino Care Dining) 홈페이지에 추가된 **히어로 섹션 배경 동영상**, **브랜드 영상 팝업 모달**, 그리고 **상담 신청 시 자동 메일 발송 시스템**의 기술적 아키텍처와 상세 세부 설계를 다룹니다.
////
---

## 1. 시스템 아키텍처 개요 (System Architecture)

본 시스템은 React (Vite) 프론트엔드와 Spring Boot 백엔드로 구성된 풀스택 구조이며, 외부 메일 서버(Gmail SMTP) 및 로컬 미디어 소스와 유기적으로 작동합니다.

```
+----------------------------------------------------------------------------+
|                            [ Client Browser ]                              |
|   - Hero Section (HTML5 Video Background + Overlay Mask)                    |
|   - Brand Video Modal Popup (Glassmorphic Glass Backdrop + Video Controls)  |
|   - Consultation Form (React State Bindings)                               |
+------------------------------------+---------------------------------------+
                                     |
                             (POST /api/consultations)
                                     |
                                     v
+----------------------------------------------------------------------------+
|                       [ Spring Boot Backend (8080) ]                       |
|   1. ConsultationController: Receives JSON data and persists in Database.  |
|   2. ConsultationRepository: Saves record to in-memory H2 Database.        |
|   3. EmailService: Formats request and dispatches SMTP request.            |
+------------------------------------+---------------------------------------+
                                     |
                               (SMTP Port 587)
                                     |
                                     v
+----------------------------------------------------------------------------+
|                        [ Gmail SMTP Server ]                               |
|   - Authenticates sender credentials (Google App Password)                 |
|   - Delivers email notification to: azamino.ltd@gmail.com                  |
+----------------------------------------------------------------------------+
```

---

## 2. 프론트엔드 상세 설계 (Frontend Design)

### 2.1 히어로 배경 동영상 (Background Video)
* **클래스명**: `.hero-video-container`, `.hero-video-bg`, `.hero-video-overlay`
* **동작 방식**: 
  - 브라우저 로딩 시 백그라운드 영상이 자동으로 소리 없이 무한 반복 재생됩니다. (`autoPlay`, `loop`, `muted`, `playsInline` 속성 부여)
  - 로컬 파일(`/video/hero-bg.mp4`)을 우선 검색하고, 존재하지 않을 경우 글로벌 예비 URL(`https://vjs.zencdn.net/v/oceans.mp4` - 해상 식품 무역 상징)로 자동 대체됩니다.
* **디자인 최적화 (CSS)**:
  - 동영상이 잘리거나 여백이 생기지 않도록 `object-fit: cover` 및 `top: 50%; left: 50%; transform: translate(-50%, -50%);` 스타일링을 적용하여 반응형 크기를 완벽하게 보장합니다.
  - 영상 위에 배치된 텍스트와 버튼의 가독성을 확보하기 위해 불투명도 조절 마스크(`.hero-video-overlay`) 레이어를 얹었습니다.

### 2.2 브랜드 영상 팝업 모달 (Brand Video Modal)
* **상태 변수**: `isVideoModalOpen` (Boolean)
* **동작 방식**:
  - `브랜드 영상 보기` 버튼을 누르면 모달 상태가 `true`로 바뀌며 오버레이 창이 나타납니다.
  - 모달 안의 비디오는 사용자 편의를 위해 볼륨 조절이 활성화된 상태로 소리가 나오며 자동 재생됩니다.
  - 닫기 버튼(`&times;`)을 누르거나 비디오 바깥쪽 어두운 배경 영역(`.video-modal-overlay`)을 클릭할 시 즉각 닫히며 리소스 누수 방지를 위해 비디오 재생도 중단됩니다.
* **스타일 및 애니메이션**:
  - 모달 배경에 반투명한 블러 효과(`backdrop-filter: blur(15px)`)를 사용하여 현대적인 글래스모피즘 룩앤필을 구현했습니다.
  - 창이열릴 때 부드러운 확대(`scaleUp`) 및 페이드인(`fadeIn`) 애니메이션을 부여해 시각적 완성도를 높였습니다.

### 2.3 GNB 레이아웃 정렬 개선 (GNB Dropdown Layout Alignment)
* **문제 원인**: 기존 GNB 드롭다운은 메인 메뉴 영역 바깥에서 화면 기준 가로 배치(`display: flex; justify-content: center; gap: 5.5rem;`)되어 있어 상위 메뉴(`ABOUT`, `BRAND`, `NEWS`, `COMMUNITY`)의 가로 위치와 불일치하며 선 정렬이 맞지 않았습니다.
* **해결 구조**: 
  - 각 서브메뉴 칼럼(`.nav-dropdown`)을 GNB 상위 리스트 아이템(`li.nav-item`) 내부 구조로 강제 이동시켰습니다.
  - 상위 `li`에 `position: relative`를 지정하고, `.nav-dropdown`을 `position: absolute; top: 100%; left: 50%; transform: translate(-50%, -10px);`로 스타일링하여 각 상위 메뉴의 중앙 선에 완벽하게 일치시켰습니다.
  - 마우스 호버 시 가로 방향 및 세로 방향 흔들림(Flickering) 없이 안전하게 하위 메뉴로 이동할 수 있도록 `.nav-dropdown`에 상단 가상 패딩(`padding-top: 2.8rem;`) 영역을 충분히 두어 마우스가 네비게이션 영역을 이탈하지 않도록 UX를 보장했습니다.
  - GNB 백드롭(`.gnb-sub-panel`)은 서브메뉴 항목을 담는 그릇이 아닌 호버 시 아래로 부드럽게 펼쳐지는 **시각적 배경(Blur Backdrop)** 역할만 수행하도록 역할을 결합/분리했습니다.

### 2.4 해시 기반 서브페이지 라우팅 (Hash-Based Subpage Routing)
* **상태 변수**: `route` (String)
* **동작 방식**:
  - `window.location.hash` 값을 컴포넌트 내 상태로 바인딩하여 관리합니다.
  - `hashchange` 브라우저 이벤트를 수신하여 사용자가 네비게이션을 클릭하거나 뒤로가기/앞으로가기 버튼을 누를 시 해당 해시 경로에 부합하는 서브페이지 컴포넌트를 즉각 렌더링하고, 화면을 최상단(`window.scrollTo(0, 0)`)으로 자동 이동시킵니다.
  - 메인 랜딩 페이지 경로(`#/` 혹은 기본 비어 있는 값) 혹은 앵커 해시(`#hero`, `#values` 등)의 경우 기본 랜딩 컴포넌트(`Hero`, `Values`, `UdfMatch`, `Contact`)를 복합 출력하며, 그 외 정의된 서브페이지 경로는 2단 레이아웃 형식의 독자 컴포넌트를 출력합니다.

---

## 3. 백엔드 상세 설계 (Backend Design)

### 3.1 라이브러리 및 의존성
* **추가 디펜던시**: `spring-boot-starter-mail` (JavaMailSender 인터페이스 활성화)

### 3.2 메일 발송 서비스 (`EmailService`)
* **핵심 메소드**: `sendConsultationEmail(ConsultationRequest request)`
* **동작 프로세스**:
  1. 상담 신청 정보(성함, 연락처, 건강 지표, 삼킴 단계, 메시지 등)를 수신합니다.
  2. `SimpleMailMessage` 객체를 생성하여 수신인(`azamino.ltd@gmail.com`) 및 템플릿 메일 본문을 정의합니다.
  3. SMTP 설정을 통해 메일을 즉시 전송합니다.
* **예외 및 안전장치 설계**:
  - 개발 환경 등에서 메일 발송용 Gmail 비밀번호 설정이 기입되지 않은 경우를 대비하여 `JavaMailSender` 주입 오류 발생 시 서버가 중단되거나 API 통신이 중지되지 않도록 `@Autowired(required = false)` 및 예외 안전처리 블록(`try-catch`)을 작성했습니다.
  - 비밀번호 미기입 시 데이터베이스 저장은 정상적으로 성공하며, 콘솔에 경고 로그(`[Warning] JavaMailSender is not configured.`)만 남깁니다.

---

## 4. 데이터 흐름도 (Data Flow Sequence)

```
[사용자]                 [App.jsx]             [Controller]           [EmailService]         [H2 Database]       [Gmail SMTP]
   |                         |                      |                      |                      |                    |
   |--- 1. 상담 폼 작성 ----->|                      |                      |                      |                    |
   |--- 2. 무료신청 클릭 ---->|                      |                      |                      |                    |
   |                         |--- 3. POST 요청 ---->|                      |                      |                    |
   |                         |                       |--- 4. DB 저장 ----->|                      |                    |
   |                         |                       |                      |<-- 5. 저장 완료 -----|                    |
   |                         |                       |--- 6. 메일 전송 ---->|                                           |
   |                         |                       |                      |------------------- 7. SMTP 발송 --------->|
   |                         |<-- 8. 접수 성공 응답 --|                      |                                           |
   |<-- 9. 완료 알림 표시 -----|                      |                      |                                           |
```

---

## 5. 서브페이지 디자인 및 컴포넌트 설계 (Subpages & Template Architecture)

서브페이지들은 통일감 있는 사용자 경험을 제공하기 위해 공통 레이아웃(`.subpage-layout`) 하에 **1) 카테고리 배너(Subpage Banner)**, **2) 사이드바 네비게이션(Sidebar Navigation)**, **3) 브레드크럼(Breadcrumb)** 및 **4) 본문 컨텐츠(Main Content)**의 2단 구조로 일관성 있게 구성되었습니다.

### 5.1 컴포넌트 및 파일 상세 구조 (`frontend/src/pages/`)
각 서브메뉴 카테고리에 할당된 11개의 템플릿 컴포넌트 정보는 다음과 같습니다.

1. **[Greeting.jsx (인사말)](file:///c:/Users/FATES/.gemini/antigravity/scratch/azamino_homepage/frontend/src/pages/Greeting.jsx)**:
   - 대표이사 인사말 및 세리프체 강조 큐카드, 핵심 비즈니스 3대 핵심 가치 아이콘 그리드 포함.
2. **[CompanyOverview.jsx (회사개요)](file:///c:/Users/FATES/.gemini/antigravity/scratch/azamino_homepage/frontend/src/pages/CompanyOverview.jsx)**:
   - 본사 주소, 설립일 등 요약 기업 제표(Table) 및 핵심 MISSION/VISION 가치 카드 배치.
3. **[CI.jsx (CI)](file:///c:/Users/FATES/.gemini/antigravity/scratch/azamino_homepage/frontend/src/pages/CI.jsx)**:
   - 아자미노 로고 디자인 아이덴티티 철학 설명 및 HEX 브랜드 시그니처 컬러 스와치 그리드 표현.
4. **[CareFood.jsx (개호식)](file:///c:/Users/FATES/.gemini/antigravity/scratch/azamino_homepage/frontend/src/pages/CareFood.jsx)**:
   - 삼킴 장애 환자를 위한 UDF(Universal Design Food) 표준 1~4단계 구분 기준표 및 맞춤 식단 가이드 수록.
5. **[Product1.jsx (다른 제품1)](file:///c:/Users/FATES/.gemini/antigravity/scratch/azamino_homepage/frontend/src/pages/Product1.jsx)**:
   - 개인/가정용 프리미엄 연화 한식 밀키트, 영양 죽 식단 등 B2C 패키지 소개.
6. **[Product2.jsx (다른 제품2)](file:///c:/Users/FATES/.gemini/antigravity/scratch/azamino_homepage/frontend/src/pages/Product2.jsx)**:
   - 요양원/시설 대상의 벌크 급식용 냉동 블록, 점도 조절 파우더 등 B2B 패키지 소개.
7. **[Inquiry.jsx (문의사항)](file:///c:/Users/FATES/.gemini/antigravity/scratch/azamino_homepage/frontend/src/pages/Inquiry.jsx)**:
   - 이름, 이메일, 연락처, 문의유형, 본문 입력 검증이 지원되는 1:1 온라인 접수 폼 및 백엔드 API 연동 모듈 탑재.
8. **[Location.jsx (오시는 길)](file:///c:/Users/FATES/.gemini/antigravity/scratch/azamino_homepage/frontend/src/pages/Location.jsx)**:
   - R&D 센터 약도용 글래스모픽 맵 핀 카드 스텁 및 지하철/버스/자가용 정밀 교통 정보 제공.
9. **[WorkGuide.jsx (업무가이드)](file:///c:/Users/FATES/.gemini/antigravity/scratch/azamino_homepage/frontend/src/pages/WorkGuide.jsx)**:
   - 서비스 신청부터 평가, 식단 설계, 콜드체인 배송, 피드백 관리까지의 5단계 프로세스 타임라인 구축.
10. **[Shortcuts.jsx (바로가기)](file:///c:/Users/FATES/.gemini/antigravity/scratch/azamino_homepage/frontend/src/pages/Shortcuts.jsx)**:
    - 매칭 퀴즈, 카탈로그 PDF 다운로드 링크, 1:1 문의 등 주요 서비스 링크 연결용 퀵 링크 데크.
11. **[Partners.jsx (협력사)](file:///c:/Users/FATES/.gemini/antigravity/scratch/azamino_homepage/frontend/src/pages/Partners.jsx)**:
    - 한국임상영양학회, 의료재단 등 공신력 있는 임상 공동 연구 및 자문 기관 협력 파트너 그리드 표기.

---

## 6. 환경 설정 및 배포 가이드 (Deployment Guide)

### 6.1 로컬 비디오 적용법
- 사용하고자 하는 비디오 파일을 아래 명칭으로 변경하여 `frontend/public/video/` 디렉토리에 배치합니다.
  * **`hero-bg.mp4`**: 무음 루프 배경용 비디오 (식품 무역 관련 영상 추천)
  * **`brand-video.mp4`**: 팝업에서 소리와 함께 재생될 브랜드 비디오

### 6.2 Gmail SMTP 발송 비밀번호 설정
실제 메일을 발송하려면 구글 계정에서 보안 권한을 받아 백엔드 설정 파일에 기입해야 합니다.
1. 구글 계정 페이지(`https://myaccount.google.com/`) 접속
2. **보안** -> **2단계 인증** 활성화
3. 맨 아래 **앱 비밀번호** 메뉴 선택
4. 앱 이름을 설정한 뒤 16자리 앱 비밀번호(예: `abcd efgh ijkl mnop`) 발급
5. **[application.properties](file:///g:/マイドライブ/azamino_homepage/backend/src/main/resources/application.properties)** 파일을 열고 아래 속성 값에 발급받은 비밀번호 기입:
   ```properties
   spring.mail.password=발급받은16자리앱비밀번호 (공백없이입력)
   ```

### 6.3 윈도우 한글/일어 인코딩 및 다중 프로세스 방지
- 구글 드라이브 가상 경로(`G:\マイドライブ`)에서는 윈도우 인코딩 차이로 인해 경로 이동(`cd`)이 실패할 수 있어, `run.bat` 배치 파일 맨 처음에 `chcp 65001 > nul` 명령을 추가하여 UTF-8 유니코드로 인코딩을 고정했습니다.
- 서버 중복 실행 시 포트 8080 및 5173 충돌을 방지하기 위해 중복 구동 전에 백그라운드의 기존 `java` 및 `node` 프로세스를 정리한 후 실행하시길 권장합니다.
