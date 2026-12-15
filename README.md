# Talflair

Education platform that brings courses, jobs, startups, teams and events together for students and universities.

![Home page](docs/screenshot.png)

## What it does

- Course catalog, lessons and a course editor
- Job listings and applications
- Startup pages, teams and team applications
- Communities, events and a forum
- University and scholarship pages
- AI assistant that helps users find their way around

**Status:** student project. Some sections show sample data, and the figures on the home page are placeholders. User uploads and some media files are not included.

## Stack

- **Front end:** Next.js, React, TypeScript, Tailwind CSS, Three.js, i18next
- **Back end:** Node.js, Express, MongoDB, JWT
- **AI:** OpenRouter, with a mock mode that needs no key

## Run

Server:

```bash
cd backend
npm install
cp .env.example .env   # add MONGO_URI and JWT_SECRET
npm start
```

Website, in a second terminal from the project root:

```bash
npm install
npm run dev
```

Open http://localhost:3000. The server runs on port 5000.
