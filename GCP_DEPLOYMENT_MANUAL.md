# 아자미노 홈페이지 GCP Cloud Run 배포 및 도메인 연동 매뉴얼 (GCP Deployment & Custom Domain Manual)

본 매뉴얼은 아자미노 풀스택 서비스(Vite React Frontend + Spring Boot Backend)를 Google Cloud Platform(GCP) Cloud Run에 처음부터 배포하는 전체 과정과, 서비스 접속 URL을 사용자 정의 도메인으로 변경하는 방법에 대해 상세히 다룹니다.

---

## Part 1. GCP Cloud Run 배포 과정 (A to Z)

본 프로젝트는 프론트엔드와 백엔드를 단일 실행파일(JAR)로 병합하여 Docker 컨테이너 이미지로 빌드한 뒤, Google Cloud Run에 배포합니다.

### Cloud Run이란?
Cloud Run은 Google Cloud의 완전 관리형 서버리스 컨테이너 실행 플랫폼입니다.
- **컨테이너 기반**: Docker 이미지를 빌드하여 배포합니다.
- **자동 스케일링**: 트래픽이 없으면 인스턴스가 0으로 줄어들어 **비용이 발생하지 않습니다**.
- **무료 티어**: 매월 200만 건의 요청, 36만 vCPU-초, 18만 GiB-초 메모리가 무료로 제공됩니다.

### 1단계: 사전 요구사항 설치 및 확인
배포 작업을 시작하기 전에 아래 도구들이 PC에 설치되어 있어야 합니다.
1. **Java Development Kit (JDK 17)**: Spring Boot 백엔드 컴파일러.
2. **Node.js & npm**: React 프론트엔드 컴파일러.
3. **Apache Maven (3.9+)**: 백엔드 의존성 및 패키징 도구. *(로컬 빌드 테스트 시 필요. 실제 배포 시에는 Cloud Build가 Docker 내부에서 Maven을 사용합니다.)*
4. **Google Cloud CLI (gcloud)**: GCP와 통신하여 리소스를 배포하는 명령줄 도구.
   - ⚠️ Docker는 **불필요**합니다. Cloud Build가 클라우드 상에서 Docker 이미지를 빌드해 줍니다.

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

### 3단계: GCP API 활성화 및 권한 설정 (최초 1회)
Cloud Run 배포는 Cloud Build, Container Registry, Cloud Run 서비스를 사용합니다. 최초 1회 아래 명령어를 실행해 주세요:
```powershell
# 1. 필요한 API 활성화
gcloud services enable cloudbuild.googleapis.com --project=cloudvisionapi-501907
gcloud services enable run.googleapis.com --project=cloudvisionapi-501907
gcloud services enable containerregistry.googleapis.com --project=cloudvisionapi-501907

# 2. Cloud Build 서비스 계정에 Cloud Run 배포 권한 부여
gcloud projects add-iam-policy-binding cloudvisionapi-501907 --member="serviceAccount:954915255254@cloudbuild.gserviceaccount.com" --role="roles/run.admin"

# 3. Cloud Build 서비스 계정에 서비스 계정 사용 권한 부여 (Cloud Run이 Compute 서비스 계정으로 실행되므로)
gcloud iam service-accounts add-iam-policy-binding 954915255254-compute@developer.gserviceaccount.com --member="serviceAccount:954915255254@cloudbuild.gserviceaccount.com" --role="roles/iam.serviceAccountUser" --project=cloudvisionapi-501907
```

### 4단계: 배포 배치 스크립트 실행 (Deploy)
배포 자동화 스크립트 파일인 **deploy-gcp.bat**를 실행(더블 클릭)합니다. 이 스크립트는 다음을 순서대로 수행합니다:
1. **프론트엔드 빌드**: `frontend/` 폴더 내 React 소스를 컴파일하여 정적 애셋(`dist/` 폴더) 생성.
2. **애셋 복사**: 빌드된 HTML/JS/CSS 파일을 백엔드의 정적 리소스 경로(`backend/src/main/resources/static/`)로 이동.
3. **컨테이너 이미지 빌드**: `gcloud builds submit` 명령을 통해 GCP Cloud Build에서 원격으로 Docker 이미지를 빌드합니다. *(로컬에 Docker를 설치할 필요 없음!)*
4. **Cloud Run 배포**: `gcloud run deploy` 명령을 통해 빌드된 이미지를 Cloud Run 서비스로 배포하고 트래픽을 라우팅합니다.

### 배포 설정 상세
| 설정 항목 | 값 | 설명 |
|---|---|---|
| 리전 | `asia-northeast3` | 서울 리전 |
| 메모리 | `512Mi` | 512MB 메모리 할당 |
| CPU | `1` | vCPU 1개 |
| 최소 인스턴스 | `0` | 트래픽 없을 시 0으로 축소 (비용 절감) |
| 최대 인스턴스 | `2` | 최대 동시 인스턴스 2개 |
| 인증 | 공개 | 누구나 접속 가능 |

---

## Part 2. 서비스 접속 URL 변경하는 방법 (Custom Domain)

Cloud Run에 배포가 완료되면 기본적으로 `https://azamino-carefood-xxxxx-du.a.run.app` 형태의 기본 URL이 부여됩니다.

### 방법 A: 사용자 정의 개인 도메인 연결 (가장 권장됨)
가비아, 카페24, GoDaddy 등에서 구매하신 고유의 도메인(예: `www.azamino.co.kr`)이 있다면 Cloud Run에 직접 연결하여 고유의 주소로 사이트를 서비스할 수 있습니다. Google에서 **무료 SSL 보안 인증서(HTTPS)**도 자동 제공합니다.

#### 설정 순서:
1. **Google Cloud 콘솔 접속**:
   - [GCP Console Cloud Run](https://console.cloud.google.com/run)으로 이동합니다.
2. **서비스 선택**:
   - `azamino-carefood` 서비스를 클릭합니다.
3. **커스텀 도메인 매핑**:
   - 상단 탭에서 **[Integrations]** 또는 **[Custom Domains]** 메뉴를 선택합니다.
   - **[Add Mapping]** 또는 **[Map Domain]** 버튼을 클릭합니다.
   - 연결하고자 하는 도메인 주소(예: `azamino.co.kr` 또는 `www.azamino.co.kr`)를 입력합니다.
4. **도메인 소유권 인증**:
   - 도메인이 구글에 등록되어 있지 않다면 소유권 확인 단계가 나타납니다.
   - 도메인 대행업체(가비아 등)의 DNS 설정 화면에 구글이 제공하는 `TXT 레코드` 값을 추가하여 소유권을 인증합니다.
5. **DNS 레코드(CNAME) 업데이트**:
   - 매핑이 저장되면 **CNAME 레코드** 정보가 표시됩니다.
   - 도메인 대행업체의 DNS 관리 페이지에서 안내된 CNAME 정보를 등록합니다.
6. **동작 확인**:
   - DNS 전파 및 SSL 인증서 발급(보통 10분~수 시간) 후, 설정하신 도메인으로 접속하면 사이트가 켜집니다.

### 방법 B: run.app 도메인 이름을 변경하고 싶은 경우
`run.app` 도메인의 서비스 이름을 변경하고 싶다면, `deploy-gcp.bat`의 `SERVICE_NAME` 변수를 변경하면 됩니다.
- 스크립트 상단의 `set SERVICE_NAME=azamino-carefood` 부분을 원하는 이름으로 변경합니다.
- 새로운 이름으로 배포하면 `https://새이름-xxxxx-du.a.run.app` 형태의 URL이 부여됩니다.
- *(기존 서비스는 Cloud Run 콘솔에서 별도로 삭제해 주세요.)*
