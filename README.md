# High-Performance Orders API (Node.js + PostgreSQL + Redis)

A high-performance REST API built with **Node.js**, **Express**, **PostgreSQL**, and **Redis**, designed to efficiently handle **10,000+ records**, provide **fast queries**, support **pagination**, caching, indexing, and optimized SQL queries.

This project demonstrates production-grade backend skills:

- API design
- Query optimization
- Database indexing
- Redis caching
- Connection pooling
- Clean folder structure
- Batch operations
- Logging & monitoring

---

## 🚀 Tech Stack

- **Node.js (ES6 Modules)**
- **Express.js**
- **PostgreSQL** (with indexes + query optimization)
- **Redis** (for caching)
- **Faker.js** (for generating 10k+ seed data)
- **pg** (PostgreSQL client)
- **Docker** (for Redis + PostgreSQL services)

---

## 🧩 Features

### ✔ High-Performance Endpoints

- `/api/orders` → paginated list of orders
- `/api/orders/:id` → fetch a single order
- `/api/orders/stats` → cached aggregated statistics
- `/api/orders/search` → search with pagination
- `/api/orders` → batch insert (100+ records)

### ✔ Database Optimization

- Proper indexes (`product_name`, `customer_name`, `date_ordered`)
- Avoids N+1 queries
- Uses connection pooling
- SQL query logging + execution time

### ✔ Other Features

- Offset-based pagination
- Fast full-text search
- 10k+ records seeded via Faker

---

## 📊 Performance Targets

- **< 100ms** for cached requests
- **< 500ms** for database queries
- Efficient handling of **10,000+ records**
- Batch insert of 100 records in one query
- Stable under concurrent requests

---

## 📁 Folder Structure

src/
├── config/ → DB pool, Redis config
├── controller/ → Route controllers
├── routes/ → Express routes
├── services/ → DB queries + caching logic
├── db/ → init.sql + seed.js
├── utils/ → helpers
└── app.js

---

# ⚙️ Installation / Setup

### 1️⃣ Fill environment variables

Copy `.env.example` → `.env` and update values.

---

### 2️⃣ Start PostgreSQL + Redis (Docker)

```bash
docker compose up -d
```

### 3️⃣ Create tables (run init.sql manually)

```bash
psql -h <hostUrl> -U <username> -d <databaseName> -f src/db/init.sql
```

### 4️⃣ Install dependencies

```bash
npm install
```

### 5️⃣ Seed database (10k+ records)

```bash
npm run seed
```

### Run the server

```bash
npm start
```

---

## Testing

A Postman Collection is included inside the project.
You can test:

- Pagination

- Batch insert

- Search

- Stats (cached)

- Response times
