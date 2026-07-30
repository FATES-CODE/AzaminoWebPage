# 아자미노 개호식 홈페이지 실행 매뉴얼 (How to Run)

본 프로젝트는 백엔드(Spring Boot)와 프론트엔드(React)로 구성되어 있으며, **자동 설치 및 세팅이 모두 완료되었습니다.**

---

## ⚡ 1. 원클릭 실행 방법 (가장 간단함)
프로젝트 루트 폴더에 생성된 **`run.bat`** 파일을 더블 클릭하여 실행해 주세요.

👉 **[run.bat 실행하기](file:///C:/Users/FATES/.gemini/antigravity/scratch/azamino_homepage/run.bat)**

- **결과:** 백엔드 서버(Spring Boot, 8080 포트)와 프론트엔드 서버(React, 5173 포트)가 별도의 창으로 동시에 켜집니다.
- **접속 주소:** 브라우저를 열고 `http://localhost:5173`에 접속합니다.

---

## 💡 2. 정적 HTML 버전으로 바로 열기 (설치 불필요)
자바/노드 서버 구동 없이 즉시 디자인과 기능을 보시려면, 루트 폴더의 `index.html`을 더블 클릭하여 크롬이나 엣지 등의 브라우저로 여시면 됩니다.
👉 **[index.html 바로 열기](file:///C:/Users/FATES/.gemini/antigravity/scratch/azamino_homepage/index.html)**

---

## 🛠️ 3. 개별적으로 수동 실행하는 방법
특정 서버를 개별 실행하거나 디버깅 시 사용합니다.

### 🍃 백엔드 (Spring Boot) 단독 실행
1. **터미널을 열고 백엔드 디렉토리로 이동:**
   ```bash
   cd C:\Users\FATES\.gemini\antigravity\scratch\azamino_homepage\backend
   ```
2. **자바 경로 및 메이븐 실행:**
   ```powershell
   $env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-17.0.19.10-hotspot"
   ..\maven\apache-maven-3.9.6\bin\mvn.cmd spring-boot:run
   ```

### ⚛️ 프론트엔드 (React + Vite) 단독 실행
1. **터미널을 열고 프론트엔드 디렉토리로 이동:**
   ```bash
   cd C:\Users\FATES\.gemini\antigravity\scratch\azamino_homepage\frontend
   ```
2. **개발 서버 구동:**
   ```powershell
   $env:Path += ";C:\Program Files\nodejs"
   npm run dev
   ```

---
