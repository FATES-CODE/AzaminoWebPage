# ---- Stage 1: Build ----
FROM eclipse-temurin:17-jdk-alpine AS builder

# Install Maven
RUN apk add --no-cache maven

WORKDIR /app

# Copy pom first for dependency caching
COPY backend/pom.xml ./
RUN mvn dependency:resolve -B

# Copy source and build (frontend static assets should already be in resources/static/)
COPY backend/src ./src
RUN mvn clean package -DskipTests -B

# ---- Stage 2: Runtime ----
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app

# Copy the built JAR
COPY --from=builder /app/target/carefood-0.0.1-SNAPSHOT.jar app.jar

# Cloud Run injects PORT env variable (default 8080)
ENV PORT=8080
EXPOSE ${PORT}

# Use shell form so ${PORT} is expanded at runtime
ENTRYPOINT ["sh", "-c", "java -Dserver.port=${PORT} -jar app.jar"]
