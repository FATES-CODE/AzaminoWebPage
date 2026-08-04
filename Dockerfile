# ---- Stage 1: Build ----
# ---- Stage 1: Frontend Build ----
FROM node:20-alpine AS frontend-builder
WORKDIR /app/frontend

# 프론트엔드 의존성 및 소스 복사 후 빌드
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build  # 프론트엔드 빌드 명령어 (vite/webpack/react 등)

# ---- Stage 2: Backend Build ----
FROM eclipse-temurin:17-jdk-alpine AS backend-builder
RUN apk add --no-cache maven
WORKDIR /app

# 의존성 캐싱
COPY backend/pom.xml ./
RUN mvn dependency:resolve -B

# 백엔드 소스 복사
COPY backend/src ./src

# ⭐ Stage 1에서 빌드된 프론트엔드 정적 파일들을 Spring Boot static 경로로 복사
# (프론트엔드 빌드 결과물 폴더가 dist 기준일 때. build라면 ./frontend/build 로 변경)
COPY --from=frontend-builder /app/frontend/dist ./src/main/resources/static

RUN mvn clean package -DskipTests -B

# ---- Stage 3: Runtime ----
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app

COPY --from=backend-builder /app/target/carefood-0.0.1-SNAPSHOT.jar app.jar

ENV PORT=8080
EXPOSE ${PORT}

ENTRYPOINT ["sh", "-c", "java -Dserver.port=${PORT} -jar app.jar"]