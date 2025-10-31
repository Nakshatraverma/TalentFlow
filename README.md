```markdown
# TalentFlow — A Mini Hiring Platform (Docker quickstart)

This repository contains a full-stack reference implementation for the TalentFlow mini hiring platform.

Stack:
- Backend: Node.js + Express + MongoDB + JWT
- Frontend: React
- Docker + docker-compose to run backend + frontend + MongoDB locally

Quick start (Docker)
1. Copy `.env.example` to `.env` and set `JWT_SECRET` to a long random string.
2. Build and run:
   docker-compose up --build
3. Backend: http://localhost:5000
   Frontend: http://localhost:3000
4. Health check:
   curl http://localhost:5000/api/health

Dev notes
- Backend dev: use `npm run dev` inside backend if you prefer hot reload (no docker).
- Frontend dev: use `npm start` inside frontend for hot reload (no docker).

Read RUN_AND_DEPLOY.md for more instructions and troubleshooting.
# TalentFlow — A Mini Hiring Platform

This repository contains a full-stack reference implementation for the TalentFlow mini hiring platform.

Stack:
- Backend: Node.js + Express + MongoDB + JWT
- Frontend: React

This project previously included Docker configuration. Docker files have been removed and the project can now be run directly on your machine with Node.js and npm.

## Local development (no Docker)

Prerequisites
- Node.js 18+ and npm
- MongoDB instance (local or remote)

1) Backend

 - Open a terminal and install dependencies:

```bat
cd /d D:\Tech\TalentFllow\backend
npm install
```

 - Create a `.env` in `backend/` (example):

```
MONGODB_URI=mongodb://localhost:27017/talentflow
JWT_SECRET=your_jwt_secret_here
PORT=5000
```

 - Start the backend (development with nodemon recommended):

```bat
npm run dev
```

 - API will be available at http://localhost:5000

2) Frontend

 - Open a second terminal and install dependencies:

```bat
cd /d D:\Tech\TalentFllow\frontend
npm install
```

 - Start the frontend development server:

```bat
npm start
```

 - The frontend dev server will open at http://localhost:3000 and supports hot reloading.

3) Notes & troubleshooting

- If `react-scripts` is not found, ensure you ran `npm install` in `frontend` and that `node_modules` is present. If problems persist, try removing `node_modules` and `package-lock.json` and reinstalling:

```bat
rmdir /s /q node_modules
del package-lock.json
npm cache clean --force
npm install
```

- If your backend needs a remote MongoDB, set `MONGODB_URI` accordingly in `backend/.env`.

- Use `npm run build` in `frontend` to produce production static files, and `npm start` in `backend` to serve the API.

## If you want Docker again later

If you decide to use Docker later, you can re-add Dockerfiles and a `docker-compose.yml`. I can help recreate Docker configurations when you need them.

---

If you want, I can also:

- Delete other Docker-related artifacts (if any remain)
- Add a short `RUNNING_LOCALLY.md` with screenshots and troubleshooting tips
- Commit these README changes for you

Tell me how you want to proceed.