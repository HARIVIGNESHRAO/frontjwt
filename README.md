## 🏗️ Architectural & Design Decisions

### 1. Unified Full-Stack Next.js Architecture
Instead of splitting the codebase into messy multi-repo environments, this layout uses Next.js to provide a single, atomic codebase. Backend controller logics live securely inside isolated Route Handlers (`app/api/v1/*`), while frontend components render blazing-fast client side hydration layers.

### 2. Fine-Grained Security & API Guards
*   **Cryptographic Salting:** User registration securely salts and hashes credentials using `bcryptjs` before committing data vectors to state memory, entirely preventing raw text exposure risks.
*   **Stateless Token Verification:** Authenticated sessions rely completely on JSON Web Tokens (JWT). The API guard module (`lib/auth.js`) unpacks client request context cleanly without adding structural friction or runtime delays.
*   **Role-Based Separation (RBAC):** Custom structural logic handles data isolation. Standard `user` nodes can only read or append their own specific task data entries, whereas verified `admin` profiles gain explicit authority to bypass resource limits and drop assets from the ecosystem.

### 3. API Routing & Version Control
All core data routes comply strictly with **REST principles** and are cleanly grouped under the `/api/v1/` route prefix. Status routing uses exact HTTP codes:
*   `201 Created` for successful registrations and data additions.
*   `200 OK` for valid authentication or modifications.
*   `401 Unauthorized` / `403 Forbidden` for strict route guard enforcement.

---

## 📈 Scalability & Production Readiness Optimization Note
*   **Database Evolution Matrix:** To transition from the volatile global memory array setup to high-throughput production, the decoupled data controllers are prepared to instantly drop in any relational tier like **PostgreSQL** or **MySQL** via an ORM like **Prisma**. Composite indexes on indexing vectors (`userId`) will be deployed to keep query runtimes under $O(1)$ lookup speed during high concurrency trading sessions.
*   **In-Memory Caching (Redis Integration):** To scale out heavy read traffic processing real-time crypto telemetry or system signals, a **Redis** cache tier can easily sit in front of the API endpoints, dropping database load metrics to near zero for frequently requested public feeds.
*   **Horizontal Autoscaling with Stateless Isolation:** Because the JWT architecture is entirely stateless, the entire Next.js instance can be containerized within **Docker** and effortlessly distributed across automated clusters (AWS ECS or Kubernetes). Under sharp spikes in trading dashboard load, instances auto-replicate without creating session sync desynchronizations.
*   **Decoupled Microservice Trajectory:** The absolute encapsulation of the routing domains (`auth` vs. `tasks`) guarantees that if specific nodes experience massive write surges, they can easily be isolated out into separate standalone microservices communicating via event streams like **Apache Kafka** or **RabbitMQ**.

---

## 🛠️ Technology Stack Ecosystem

*   **Framework Layer:** Next.js (App Router & Unified Route Handling)
*   **Runtime Engine:** Node.js v20+
*   **Cryptographic Core:** `bcryptjs` & `jsonwebtoken`
*   **Styling Engine:** Tailwind CSS Typography (Dark Terminal Aesthetic Layout)

---

## 🚀 Local Installation & Deployment Sequences

### 1. Install Project Assets
Clone this workspace down to your local directory environment and install dependencies:
```bash
npm install