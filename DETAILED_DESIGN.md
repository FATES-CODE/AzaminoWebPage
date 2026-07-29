# 아자미노 홈페이지 비디오 및 메일 연동 상세 설계서 (Detailed Design Specification)

본 설계서는 아자미노 케어푸드(Azamino Care Dining) 홈페이지에 추가된 **히어로 섹션 배경 동영상**, **브랜드 영상 팝업 모달**, 그리고 **상담 신청 시 자동 메일 발송 시스템**의 기술적 아키텍처와 상세 세부 설계를 다룹니다.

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
  - 창이 열릴 때 부드러운 확대(`scaleUp`) 및 페이드인(`fadeIn`) 애니메이션을 부여해 시각적 완성도를 높였습니다.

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

## 5. 환경 설정 및 배포 가이드 (Deployment Guide)

### 5.1 로컬 비디오 적용법
- 사용하고자 하는 비디오 파일을 아래 명칭으로 변경하여 `frontend/public/video/` 디렉토리에 배치합니다.
  * **`hero-bg.mp4`**: 무음 루프 배경용 비디오 (식품 무역 관련 영상 추천)
  * **`brand-video.mp4`**: 팝업에서 소리와 함께 재생될 브랜드 비디오

### 5.2 Gmail SMTP 발송 비밀번호 설정
실제 메일을 발송하려면 구글 계정에서 보안 권한을 받아 백엔드 설정 파일에 기입해야 합니다.
1. 구글 계정 페이지(`https://myaccount.google.com/`) 접속
2. **보안** -> **2단계 인증** 활성화
3. 맨 아래 **앱 비밀번호** 메뉴 선택
4. 앱 이름을 설정한 뒤 16자리 앱 비밀번호(예: `abcd efgh ijkl mnop`) 발급
5. **[application.properties](file:///g:/マイドライブ/azamino_homepage/backend/src/main/resources/application.properties)** 파일을 열고 아래 속성 값에 발급받은 비밀번호 기입:
   ```properties
   spring.mail.password=발급받은16자리앱비밀번호 (공백없이입력)
   ```

### 5.3 윈도우 한글/일어 인코딩 및 다중 프로세스 방지
- 구글 드라이브 가상 경로(`G:\マイドライブ`)에서는 윈도우 인코딩 차이로 인해 경로 이동(`cd`)이 실패할 수 있어, `run.bat` 배치 파일 맨 처음에 `chcp 65001 > nul` 명령을 추가하여 UTF-8 유니코드로 인코딩을 고정했습니다.
- 서버 중복 실행 시 포트 8080 및 5173 충돌을 방지하기 위해 중복 구동 전에 백그라운드의 기존 `java` 및 `node` 프로세스를 정리한 후 실행하시길 권장합니다.
