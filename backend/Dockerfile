# syntax=docker/dockerfile:1

# ---------- build ----------
FROM eclipse-temurin:21-jdk AS build
WORKDIR /app

# baixa as dependências numa camada própria (só refaz se o pom.xml mudar)
COPY .mvn .mvn
COPY mvnw pom.xml ./
RUN sed -i 's/\r$//' mvnw && chmod +x mvnw
RUN --mount=type=cache,target=/root/.m2 ./mvnw -B -q dependency:go-offline

COPY src src
RUN --mount=type=cache,target=/root/.m2 ./mvnw -B -q package -DskipTests

# ---------- execução ----------
FROM eclipse-temurin:21-jre
WORKDIR /app

RUN useradd --system --uid 1001 spring
COPY --from=build /app/target/*.jar app.jar
# pasta dos arquivos enviados pelos gestores (o Docker Compose a guarda num volume)
RUN mkdir -p /app/uploads && chown spring /app/uploads
USER spring

EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
