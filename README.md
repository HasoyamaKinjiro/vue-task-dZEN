## Live Demo
**[View Deployed Application](https://vue-task-dzen.onrender.com/)**
*(Note: On the free plan, the server may go into sleep mode if there's no activity. The first load may take up to 50 seconds.).*

---

## Features
* **Nuxt 4:** Utilizes the latest Nuxt architecture and Nitro engine.
* **Real-time Communication:** Implements `Socket.io` to track active connections.
    * Server-side: Nitro plugin hooks into the HTTP server.
    * Client-side: Vue composables for reactive updates.
* **Dockerized:** Fully containerized application using a multi-stage build for optimized image size.
* **Production Ready:** Configured for deployment on VDS/PaaS environments.

---

## Getting Started

You can run this project in two ways: **Local Development** (for code review) or **Docker Container** (for production simulation).

### Prerequisites
* Node.js v18+
* Docker (optional, for container run)

### Option 1: Local Development
Use this method to review the source code and test hot-reloading.

1.  **Clone the repository:**
    ```bash
    git clone <your-repo-url>
    cd <project-folder>
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Open the app:**
    Visit `http://localhost:3000`. Open the URL in multiple tabs/browsers to see the counter update in real-time.

---

### Option 2: Docker (Production Build)
Use this method to verify the containerization requirement.

1.  **Build the Docker image:**
    ```bash
    docker build -t vue-task-zen .
    ```

2.  **Run the container:**
    ```bash
    docker run -p 3000:3000 vue-task-zen
    ```

3.  **Access the application:**
    Visit `http://localhost:3000`.

---
