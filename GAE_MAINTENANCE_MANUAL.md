# GCP Cloud Run 서버 관리 및 유지보수/업데이트 매뉴얼 (Cloud Run Maintenance & Update Guide)

홈페이지 배포 후 새로운 기능을 추가하거나 수정을 할 때, 운영 중인 서버를 다루는 방법(업데이트, 서버 정지, 비용 관리)에 대해 설명합니다.

---

## 1. 업데이트할 때: 무중단 배포 (Zero-Downtime Deployment)

Cloud Run은 **무중단 배포**를 기본 지원합니다. 새 버전을 배포하면 새로운 컨테이너가 준비 완료된 후에야 트래픽이 전환됩니다.

### 🔄 추천하는 기능 추가 & 업데이트 작업 흐름:
1. **로컬 개발 및 테스트**:
   - PC에서 **run.bat**를 실행하여 로컬 환경에서 사이트를 켭니다 (`http://localhost:5173`).
   - 새로운 기능을 추가하고 로컬 화면에서 완벽하게 동작하는지 테스트합니다.
2. **배포 실행**:
   - 수정이 완료되면 **deploy-gcp.bat**를 더블클릭해 재배포합니다.
3. **자동 버전 교체 (Cloud Run)**:
   - Cloud Build가 새 Docker 이미지를 빌드합니다.
   - 새 이미지가 준비되면 Cloud Run이 자동으로 새 컨테이너를 시작합니다.
   - 새 컨테이너가 헬스체크를 통과하면 트래픽이 새 버전으로 전환됩니다.
   - 이전 컨테이너는 진행 중인 요청 처리 후 자동으로 종료됩니다.
   - **접속자는 끊김 없이 자연스럽게 업데이트된 화면을 보게 됩니다.**

---

## 2. 비용 관리: Cloud Run의 장점

Cloud Run은 App Engine과 달리 **사용한 만큼만 과금**됩니다.

### 💰 핵심 비용 구조:
- **min-instances=0** 설정으로, 접속자가 없으면 인스턴스가 0개로 축소됩니다.
- 인스턴스 0개일 때는 **비용이 전혀 발생하지 않습니다.**
- 첫 접속 시 약 2-5초의 **콜드 스타트(Cold Start)** 지연이 있을 수 있습니다.
- 매월 무료 티어: 200만 건 요청, 36만 vCPU-초, 18만 GiB-초 메모리.

> ⚠️ 콜드 스타트가 신경 쓰인다면, `deploy-gcp.bat`의 `--min-instances` 값을 `1`로 변경하면 항상 1개 인스턴스가 대기하여 즉시 응답합니다. 단, 이 경우 비용이 24/7 발생합니다.

---

## 3. 라이브 서버를 완전히 내리고(끄고) 싶은 경우

### 방법 A: 트래픽 차단 (서비스 유지, 접속만 차단)
서비스 자체는 남겨두되, 모든 트래픽을 차단하고 싶을 때:
```powershell
gcloud run services update azamino-carefood --no-traffic --region=asia-northeast3 --project=cloudvisionapi-501907
```
**다시 켜려면:**
```powershell
gcloud run services update-traffic azamino-carefood --to-latest --region=asia-northeast3 --project=cloudvisionapi-501907
```

### 방법 B: 서비스 완전 삭제
서비스를 완전히 삭제하고 싶을 때 (데이터 및 URL이 사라집니다):
```powershell
gcloud run services delete azamino-carefood --region=asia-northeast3 --project=cloudvisionapi-501907
```

### 방법 C: GCP 콘솔에서 관리 (GUI)
1. **[GCP Cloud Run 콘솔](https://console.cloud.google.com/run)**으로 이동합니다.
2. `azamino-carefood` 서비스를 클릭합니다.
3. 상단의 **[Delete (삭제)]** 버튼 또는 **[Revisions]** 탭에서 개별 리비전을 관리할 수 있습니다.

---

## 4. 리비전(버전) 관리

Cloud Run은 배포할 때마다 새로운 **리비전(Revision)**이 생성됩니다.

### 리비전 목록 확인:
```powershell
gcloud run revisions list --service=azamino-carefood --region=asia-northeast3 --project=cloudvisionapi-501907
```

### 특정 리비전으로 롤백:
문제가 발생했을 때 이전 버전으로 즉시 롤백할 수 있습니다:
```powershell
gcloud run services update-traffic azamino-carefood --to-revisions=이전리비전이름=100 --region=asia-northeast3 --project=cloudvisionapi-501907
```

### 오래된 리비전 삭제:
```powershell
gcloud run revisions delete 리비전이름 --region=asia-northeast3 --project=cloudvisionapi-501907
```
