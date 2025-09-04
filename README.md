.📌 Backend Interview Challenge – Sync-Enabled Task Management API
=> Approach to the Sync Problem

Implemented a sync_queue table to track pending synchronization tasks.

A SyncService processes these tasks in batches (default batch size = 50, configurable via SYNC_BATCH_SIZE).

For each pending task:

If successful → mark task as synced and update last_synced_at.

If failed → increment retry_attempts.

If retries exceed SYNC_RETRY_ATTEMPTS (default 3) → mark as failed.

This ensures:

Reliability → failed syncs are retried a limited number of times.

Scalability → batch processing avoids overloading the system.

Data Integrity → only successful tasks are marked as synced.

📌 Assumptions

The database is SQLite (can be replaced with any SQL DB with minor changes).

Syncing is one-way (local DB → remote system).

SYNC_BATCH_SIZE and SYNC_RETRY_ATTEMPTS can be configured via .env.

Failed syncs after max retries are not retried again (marked as permanently failed).

Time is stored in ISO format for cross-platform consistency.

Overview

This project implements a backend API for a task management application that supports offline functionality and synchronization when users come back online.

It covers:

REST API design

Offline-first architecture

Sync queue for create/update/delete

Last-write-wins conflict resolution

Error handling and retries

🛠️ Tech Stack

Node.js + Express – REST API server

SQLite3 – Local database storage

UUID – Task IDs

dotenv – Environment variables

Nodemon – Development hot reload

Jest – Unit testing

📂 Project Structure
backend-interview-challenge/
├── src/
│ ├── db/
│ │ └── index.js # SQLite setup & initialization
│ ├── services/
│ │ ├── taskService.js # CRUD + sync queue updates
│ │ └── syncService.js # Sync orchestration
│ ├── routes/
│ │ ├── tasks.js # Task endpoints
│ │ └── sync.js # Sync endpoints
│ ├── middleware/
│ │ └── errorHandler.js # Error handling middleware
│ ├── server.js # Express server setup
│ └── app.js # Express app (separated from server)
├── tests/
│ └── task.test.js # Unit tests
├── docs/
│ └── README.md # Documentation (this file)
├── .env # Environment variables
├── package.json

⚡ Features Implemented

CRUD for Tasks

POST /api/tasks → Create

GET /api/tasks → Get all

GET /api/tasks/:id → Get by ID

PUT /api/tasks/:id → Update

DELETE /api/tasks/:id → Soft delete

Sync Queue

Tracks create/update/delete operations

Retries failed sync (configurable max attempts)

Last-write-wins conflict resolution

Error Handling

Centralized error middleware

Graceful DB/network failures

Clear error responses

🔑 Environment Variables

.env file example:

PORT=3000
NODE_ENV=development
DATABASE_URL=./data/tasks.sqlite3
SYNC_BATCH_SIZE=50
SYNC_RETRY_ATTEMPTS=3
API_BASE_URL=http://localhost:3000/api

📌 How to Run the Project

Clone the repo:

git clone <repo-url>
cd backend-interview-challenge

Install dependencies:

npm install

Set environment variables (create .env):

PORT=8080
SYNC_BATCH_SIZE=50
SYNC_RETRY_ATTEMPTS=3

Start the server:

npm run start

or run in dev mode:

npm run dev

Run the sync service manually (example):

node src/services/syncService.js

📌 How to Test

Run Jest tests:

npm test

Run ESLint:

npm run lint

Run ESLint with auto-fix:

npm run lint:fix

⚖️ Assumptions & Decisions

Used JavaScript (CommonJS) instead of TypeScript for simplicity.

completed stored as 0/1 in DB but returned as boolean in API responses.

Conflict resolution: Last write wins, based on updated_at.

Sync queue retries: default 3 attempts (from .env).

Batch sync size: default 50 tasks (configurable).

✅ Checklist Before Submission

All CRUD endpoints implemented

Sync queue with retry + conflict resolution

Tests run successfully (npm test)

Lint check passes (npm run lint)

README updated with approach and assumptions

👩‍💻 Author

Candidate: Rishima
Submission for Backend Developer Interview Challenge.
