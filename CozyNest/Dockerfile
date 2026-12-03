
FROM maven:3.9.9-eclipse-temurin-23

WORKDIR /app

COPY .mvn .mvn
COPY mvnw .
COPY pom.xml .
COPY src .

RUN chmod +x mvnw
RUN ./mvnw dependency:go-offline

CMD ["./mvnw", "spring-boot:run"]