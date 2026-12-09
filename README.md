# Dailume

Dailume is a full-stack daily habit and personal growth tracker designed to help users build positive routines, track consistency, and understand their progress.

## Project Overview

Dailume allows users to create and manage daily habits, mark activities as completed, and monitor their progress through weekly analytics.

## Features

- Create and manage daily habits.
- Mark habits as completed.
- Edit and delete habits.
- View weekly completion progress.
- Track current and best habit streaks.

## Technology Stack

- React
- Vite
- JavaScript
- React Router
- Node.js
- Express
- MongoDB
- Mongoose
- Git and GitHub

## Frontend Navigation

Dailume uses React Router to provide three main application views:

| Route | Page | Description |
|---|---|---|
| `/` | Your Day | Main dashboard and daily habits |
| `/habits` | Build a Habit | Form for creating a new habit |
| `/growth` | Your Growth | Weekly progress and habit analytics |

The application uses a shared layout component to
maintain consistent navigation across all three views.

## Development Progress

The initial React frontend has been developed with:

- Dailume branding and dashboard layout.
- Three application pages.
- React Router navigation.
- Reusable statistics components.
- Weekly progress chart structure.
- Habit creation form with temporary preview.

Backend integration and MongoDB data persistence
will be implemented in subsequent development stages.

## Installation and Setup

1. Open the project folder in Visual Studio Code.
2. Open the terminal.
3. Navigate to the client folder:

   cd client

4. Install the dependencies:

   npm install

5. Start the development server:

   npm run dev

6. Open the local development URL provided by Vite.

The frontend normally runs at:

http://localhost:5173

## API Endpoints

_To be completed after implementing the Express routes._

## Interesting Feature

Dailume includes weekly growth analytics that calculates daily completion rates and habit streaks using saved completion dates.

## Challenges and Learning Experience

_To be completed after development. Describe something interesting or challenging you learned while building the application._

## Group Member(s)

- **Gabriel**