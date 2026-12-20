# Assignment 1: Tasks API

**Student:** Takhirov Sanzharbek  
**Group:** SE-2531  
**Student ID last digit / variant:** 0  
**Resource:** Tasks (`/api/tasks`)

This project implements a JSON API using only Node.js built-in modules. Records persist in `data/tasks.json`.

## Run

Requires Node.js 22 or newer.

```bash
npm install
npm start
```

For development, use `npm run dev`. The default port is 3000; set `PORT` to override it. No runtime dependencies are installed.

In PowerShell, use `npm.cmd install`, `npm.cmd start`, or `npm.cmd test` if the `npm.ps1` script is blocked by the execution policy.

Run the API checks with `npm test`. They use a temporary copy of the data, so the five sample records remain intact.

The examples below use `http://localhost:3000`. Replace `:id` with a real task ID from the list response.

## Endpoints

| Method | Path | Action | curl example |
| --- | --- | --- | --- |
| GET | `/` | API and student info | `curl http://localhost:3000/` |
| GET | `/api/tasks` | List tasks; optionally filter by status | `curl "http://localhost:3000/api/tasks?status=todo"` |
| GET | `/api/tasks/:id` | Get one task | `curl http://localhost:3000/api/tasks/79095025-a024-450b-b057-28f222727d01` |
| POST | `/api/tasks` | Create task | `curl -X POST http://localhost:3000/api/tasks -H "Content-Type: application/json" -d '{"title":"Study Node.js","status":"todo"}'` |
| PUT | `/api/tasks/:id` | Replace task fields | `curl -X PUT http://localhost:3000/api/tasks/79095025-a024-450b-b057-28f222727d01 -H "Content-Type: application/json" -d '{"title":"Study streams","status":"in-progress"}'` |
| PATCH | `/api/tasks/:id` | Update supplied fields | `curl -X PATCH http://localhost:3000/api/tasks/79095025-a024-450b-b057-28f222727d01 -H "Content-Type: application/json" -d '{"status":"done"}'` |
| DELETE | `/api/tasks/:id` | Delete task | `curl -X DELETE http://localhost:3000/api/tasks/79095025-a024-450b-b057-28f222727d01` |

PUT and DELETE examples modify sample data. Work on a copy if you want to keep the five initial records.

## Task fields

`title` (required string, 1–100 characters), `status` (required: `todo`, `in-progress`, or `done`), `description` (optional string), and `dueDate` (optional valid `YYYY-MM-DD` date). The server sets `id`, `createdAt`, and `updatedAt`; client-supplied values for them are ignored. Other fields are ignored.

Successful single-record responses use `{ "data": { ... } }`; list responses use `{ "count": 5, "data": [ ... ] }`. Errors use `{ "error": { "status": 400, "message": "..." } }`; validation errors also contain `details` with all field problems.

## Code walkthrough

1. `src/server.js` creates the HTTP server, logs finished requests, and catches unexpected errors.
2. `src/router.js` parses the URL and chooses a handler by path and method.
3. `src/handlers.js` implements info, CRUD, and filtering.
4. `src/utils.js` parses the request stream and formats JSON responses.
5. `src/validate.js` checks task fields; `src/config.js` declares the variant.
6. `src/storage.js` reads and writes the JSON file asynchronously.

The `postman/` folder contains a Postman Collection v2.1 with seven endpoint requests and four error examples.

## AI usage

I used OpenAI Codex to draft the Node.js API, sample records, README, Postman collection, and automated tests. I started the server in VS Code with `npm.cmd start` and checked `GET /api/tasks` in my browser; it returned five records. I reviewed the draft and asked Codex to revise the AI statement, handle malformed task IDs, and remove validation code unused by my variant. Codex made those changes and ran `npm.cmd test`, which checked CRUD, filtering, validation, headers, persistence, and error responses. I have not manually edited the source code.
