# 아자미노 홈페이지 GCP App Engine 배포 및 도메인 연동 매뉴얼 (GCP Deployment & Custom Domain Manual)

본 매뉴얼은 아자미노 풀스택 서비스(Vite React Frontend + Spring Boot Backend)를 Google Cloud Platform(GCP) App Engine에 처음부터 배포하는 전체 과정과, 서비스 접속 URL을 사용자 정의 도메인으로 변경하는 방법에 대해 상세히 다룹니다.

---

## Part 1. GCP App Engine 배포 과정 (A to Z)

본 프로젝트는 프론트엔드와 백엔드를 단일 실행파일(JAR)로 병합하여 빌드한 뒤, Google App Engine 표준 환경(Java 17 runtime)에 배포합니다.

### 1단계: 사전 요구사항 설치 및 확인
배포 작업을 시작하기 전에 아래 도구들이 PC에 설치되어 있어야 합니다.
1. **Java Development Kit (JDK 17)**: Spring Boot 백엔드 컴파일러.
2. **Node.js & npm**: React 프론트엔드 컴파일러.
3. **Apache Maven (3.9+)**: 백엔드 의존성 및 패키징 도구.
4. **Google Cloud CLI (gcloud)**: GCP와 통신하여 리소스를 배포하는 명령줄 도구.

### 2단계: Google Cloud CLI 로그인 및 설정
1. 터미널(PowerShell 또는 CMD)을 열고 아래 명령을 실행합니다:
   ```powershell
   gcloud auth login
   ```
2. 인터넷 브라우저 창이 열리면 배포할 GCP 계정으로 로그인을 수락합니다.
3. 사용할 프로젝트 ID를 활성화합니다. (현재 프로젝트 ID: `cloudvisionapi-501907`)
   ```powershell
   gcloud config set project cloudvisionapi-501907
   ```

### 3단계: GCP 리소스 권한 설정 (IAM) - 최초 1회만 진행
App Engine 배포는 내부적으로 Cloud Build를 사용하여 컨테이너를 빌드하고 Cloud Storage 버킷에 임시 파일을 저장합니다. 권한 오류를 막기 위해 다음 명령어들을 순서대로 실행해 줍니다:
```powershell
# 1. App Engine 서비스 계정에 스토리지 관리자 권한 부여
gcloud projects add-iam-policy-binding cloudvisionapi-501907 --member="serviceAccount:cloudvisionapi-501907@appspot.gserviceaccount.com" --role="roles/storage.admin"

# 2. Cloud Build 서비스 계정에 스토리지 관리자 권한 부여
gcloud projects add-iam-policy-binding cloudvisionapi-501907 --member="serviceAccount:954915255254@cloudbuild.gserviceaccount.com" --role="roles/storage.admin"

# 3. 각 서비스 계정에 컨테이너 업로드를 위한 Artifact Registry 권한 부여
gcloud projects add-iam-policy-binding cloudvisionapi-501907 --member="serviceAccount:954915255254@cloudbuild.gserviceaccount.com" --role="roles/artifactregistry.writer"
gcloud projects add-iam-policy-binding cloudvisionapi-501907 --member="serviceAccount:954915255254-compute@developer.gserviceaccount.com" --role="roles/artifactregistry.writer"
gcloud projects add-iam-policy-binding cloudvisionapi-501907 --member="serviceAccount:cloudvisionapi-501907@appspot.gserviceaccount.com" --role="roles/artifactregistry.writer"
```

### 4단계: App Engine 애플리케이션 초기화 (최초 1회)
해당 GCP 프로젝트에 App Engine이 활성화되어 있지 않다면, 아시아 동북부(서울) 리전으로 서비스를 초기화해야 합니다:
```powershell
gcloud app create --region=asia-northeast3
```

### 5단계: 배포 배치 스크립트 실행 (Deploy)
배포 자동화 스크립트 파일인 **[deploy-gcp.bat](file:///g:/マイドライブ/azamino_homepage/deploy-gcp.bat)**를 실행(더블 클릭)합니다. 이 스크립트는 다음을 순서대로 수행합니다:
1. **프론트엔드 빌드**: `frontend/` 폴더 내 React 소스를 컴파일하여 정적 애셋(`dist/` 폴더) 생성.
2. **애셋 복사**: 빌드된 HTML/JS/CSS 파일을 백엔드의 정적 리소스 경로(`backend/src/main/resources/static/`)로 이동.
3. **백엔드 패키징**: Maven을 이용해 Spring Boot 코드와 프론트엔드 리소스가 합쳐진 `carefood-0.0.1-SNAPSHOT.jar` 파일 생성.
4. **App Engine 업로드**: `gcloud app deploy backend/app.yaml` 명령을 통해 GCP에 패키지를 배포하고 트래픽을 실시간 라우팅.

---

## Part 2. 서비스 접속 URL 변경하는 방법 (Custom Domain)

App Engine에 배포가 완료되면 기본적으로 `https://<project-id>.du.r.appspot.com` 형태의 기본 URL이 부여됩니다. 이를 변경하는 방법은 다음과 같습니다.

### 방법 A: 사용자 정의 개인 도메인 연결 (가장 권장됨)
가비아, 카페24, GoDaddy 등에서 구매하신 고유의 도메인(예: `www.azamino.co.kr`)이 있다면 GCP App Engine에 직접 연결하여 고유의 주소로 사이트를 서비스할 수 있습니다. Google에서 **무료 SSL 보안 인증서(HTTPS)**도 제공합니다.

#### 설정 순서:
1. **Google Cloud 콘솔 접속**:
   - [GCP Console App Engine 설정](https://console.cloud.google.com/appengine/settings/domains)으로 이동합니다.
2. **도메인 추가**:
   - **Custom Domains** 탭을 선택하고 **[Add a custom domain]** 버튼을 클릭합니다.
   - 연결하고자 하는 도메인 주소(예: `azamino.co.kr` 또는 `www.azamino.co.kr`)를 입력합니다.
3. **도메인 소유권 인증**:
   - 만약 도메인이 구글에 등록되어 있지 않다면 웹마스터 센터를 통해 소유권 확인 단계가 나타납니다.
   - 도메인을 구매하신 대행업체(가비아 등)의 DNS 설정 화면에 구글이 제공하는 `TXT 레코드` 값을 추가하여 소유권을 인증합니다.
4. **매핑 규칙 설정**:
   - 입력한 도메인이 App Engine의 어떤 서비스로 연결될지 선택하고 **[Save mappings]**를 누릅니다.
5. **DNS 레코드(CNAME/A) 업데이트**:
   - 매핑이 저장되면 구글 콘솔 화면에 여러 개의 **IP 주소(A 레코드)**와 **CNAME 레코드 가이드**가 표시됩니다.
   - 도메인을 구매하신 대행업체의 DNS 관리 페이지로 가서 구글이 안내해 준 A 레코드 및 CNAME 정보를 그대로 복사하여 저장합니다.
6. **동작 확인**:
   - DNS 설정 전파 완료 및 SSL 인증서 발급(보통 10분~수 시간 소요) 후, 설정하신 개인 도메인으로 접속하면 사이트가 켜집니다.

---

### 방법 B: 다른 appspot.com URL을 사용하고 싶은 경우
`appspot.com` 도메인 주소의 이름 자체를 변경하고 싶다면, 새로운 GCP 프로젝트를 생성해야 합니다.
- **이유**: App Engine의 기본 도메인은 `https://[프로젝트ID].du.r.appspot.com` 형태로 프로젝트 ID에 1:1 종속되도록 고정되어 있어 배포 후 이름만 따로 수정할 수 없습니다.
- **방법**:
  1. GCP 콘솔에서 원하시는 프로젝트 이름(예: `azamino-food-trading`)으로 새로운 프로젝트를 생성합니다.
  2. `deploy-gcp.bat` 스크립트를 열고 상단의 `set PROJECT_ID=...` 부분을 새로 만든 프로젝트 ID로 변경합니다.
  3. 배치 파일을 재구동하여 새 프로젝트에 배포를 진행합니다.
