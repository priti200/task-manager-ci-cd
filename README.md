
# Task 4: CI/CD Pipeline for Kaiburr Backend

## Overview

This task demonstrates a **CI/CD pipeline** for the backend application created in Task 1. The pipeline is implemented using **GitHub Actions** and automates the following:

1. Checkout the repository code.
2. Build the backend Docker image.
3. Push the Docker image to **Docker Hub**.
4. Test the Docker image locally to ensure the application endpoints work.

This ensures **continuous integration and deployment**, eliminating manual errors and enabling fast, consistent delivery.

---

## Project Structure

```

repo-root/
├─ backend/                   # Java backend with Dockerfile
│   ├─ src/
│   ├─ pom.xml
│   └─ Dockerfile
├─ .github/
│   └─ workflows/
│       └─ docker-ci.yml      # GitHub Actions workflow
├─ screenshots/               # Folder for pipeline and Docker screenshots
└─ README.md

```

---

## CI/CD Pipeline Workflow

The pipeline triggers on:

- `push` events to the `main` branch.
- `pull_request` events to the `main` branch.

**Workflow steps:**

1. **Checkout Repository**
   ```yaml
   uses: actions/checkout@v3
    ```

Retrieves the latest code from the repository.

2. **Set up Docker Buildx**

   ```yaml
   uses: docker/setup-buildx-action@v3
   ```

   Prepares Docker for multi-platform builds and advanced caching.

3. **Login to Docker Hub**

   ```yaml
   uses: docker/login-action@v3
   with:
     username: ${{ secrets.DOCKER_USERNAME }}
     password: ${{ secrets.DOCKER_PASSWORD }}
   ```

   Authenticates using a **Docker Hub personal access token** stored in GitHub Secrets.

4. **Build and Push Docker Image**

   ```yaml
   uses: docker/build-push-action@v5
   with:
     context: ./backend
     push: true
     tags: ${{ secrets.DOCKER_USERNAME }}/backend:latest
   ```

   Builds the Docker image from the backend folder and pushes it to Docker Hub.

---

## Screenshots

### 1. GitHub Actions Workflow

![GitHub Actions Run](./screenshot/1.png)



---

## How to Test Locally

1. Pull the Docker image:

```bash
docker pull yourusername/backend:latest
```

2. Run the container:

```bash
docker run -p 8080:8080 yourusername/backend:latest
```

3. Test the API:

```bash
curl http://localhost:8080/tasks
```

You should receive a JSON response with all tasks.

---
