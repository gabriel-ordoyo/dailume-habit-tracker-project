# Dailume

Dailume is a full-stack daily habit and personal growth tracker designed to help users build positive routines, track consistency, and understand their progress.

## Project Overview

Dailume allows users to create and manage daily habits, mark activities as completed, and monitor their progress through weekly analytics. The application provides a simple dashboard to encourage consistency and help users recognize their personal growth.

## Features

- Create new daily habits.
- View all saved habits.
- Edit existing habit names.
- Delete habits.
- Mark habits as completed for the current day.
- View daily completion progress on the dashboard.
- View weekly completion analytics.
- Track current and best habit streaks.
- View individual habit statistics and overall progress.

## Technology Stack

**Frontend**
- React
- Vite
- JavaScript
- React Router
- CSS

**Backend**
- Node.js
- Express
- Mongoose

**Database and Tools**
- MongoDB
- MongoDB Compass
- Git and GitHub
- Visual Studio Code

## Frontend Navigation

Dailume uses React Router to provide three main application views:

| Route | Page | Description |
|---|---|---|
| `/` | Your Day | Main dashboard and daily habits |
| `/habits` | Build a Habit | Form for creating a new habit |
| `/growth` | Your Growth | Weekly progress and habit analytics |

A shared layout component maintains consistent navigation across all three views.

## Project Structure

```text
dailume-habit-tracker-project/
│
├── client/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
│
├── server/
│   ├── config/
│   ├── models/
│   ├── utils/
│   ├── index.js
│   ├── .env.example
│   └── package.json
│
├── .gitignore
├── README.md
└── PROPOSAL.md
```

## API Endpoints

The backend provides REST API endpoints using Express and MongoDB.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Checks whether the backend is running |
| GET | `/api/habits` | Retrieves all habits |
| POST | `/api/habits` | Creates a new habit |
| PUT | `/api/habits/:id` | Updates a habit |
| PATCH | `/api/habits/:id/toggle` | Toggles a habit's daily completion |
| DELETE | `/api/habits/:id` | Deletes a habit |
| GET | `/api/habits/analytics/weekly?date=YYYY-MM-DD` | Retrieves weekly analytics and streak statistics |

## Interesting Feature: Weekly Growth Analytics

Dailume includes a weekly growth analytics feature that calculates daily completion rates and tracks habit consistency.

The feature includes:

- Daily completion percentages.
- Total habit check-ins for the week.
- Overall weekly completion rate.
- Current habit streaks.
- Best habit streaks.
- Individual habit statistics.

Completion dates are stored in MongoDB and used to calculate streaks and weekly progress.

## Installation and Setup

### Prerequisites

- Node.js and npm installed.
- MongoDB installed and running locally.
- Visual Studio Code or another code editor.

### 1. Clone the Repository

```bash
git clone https://github.com/gabriel-ordoyo/dailume-habit-tracker-project.git
cd dailume-habit-tracker-project
```

### 2. Set Up the Backend

Open a terminal in the project root and navigate to the server folder:

```bash
cd server
npm install
```

Create your environment file from the example:

```powershell
Copy-Item .env.example .env
```

Make sure the `server/.env` file contains the following configuration:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/dailumeDB
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

The backend normally runs at:

`http://localhost:5000`

### 3. Set Up the Frontend

Open a second terminal in the project root and navigate to the client folder:

```bash
cd client
npm install
npm run dev
```

The frontend normally runs at:

`http://localhost:5173`

### 4. Start Using Dailume

Make sure MongoDB is running and both development servers are active. Open the frontend URL in your browser to use the application.

## Challenges and Learning Experience

One of the main learning experiences during development was connecting the React frontend to the Express backend and MongoDB database. This involved creating API routes, sending requests using `fetch()`, and saving and retrieving habit information through Mongoose.

Another important part of the project was implementing weekly analytics and streak calculations using saved completion dates. This helped demonstrate how frontend components, backend logic, and database records work together in a full-stack application.

## Group Members

- **Gabriel Ordoyo**
