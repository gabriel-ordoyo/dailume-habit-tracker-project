# Dailume — Project Proposal

## 1. Project Title

**Dailume — Daily Habit and Personal Growth Tracker**


## 2. Project Overview

Dailume is a full-stack web application designed to help users build positive daily habits and develop consistency in their everyday lives. Users can create personal habits, record their daily progress, and monitor their consistency through a simple and organized dashboard.

The application focuses on encouraging personal growth through small, consistent actions rather than overwhelming users with complicated productivity tools.

## 3. Project Objectives

- Allow users to create and manage personal habits.
- Track daily habit completion.
- Store habit information in MongoDB.
- Provide a visual overview of weekly progress.
- Calculate current and best habit streaks.
- Demonstrate integration between React, Express, Node.js, and MongoDB.

## 4. Technology Stack

**Frontend**
- React
- Vite
- JavaScript
- React Router
- CSS

**Backend**
- Node.js
- Express.js
- REST API

**Database**
- MongoDB
- Mongoose

**Version Control**
- Git
- GitHub

## 5. Main Features

1. Create new habits.
2. View saved habits.
3. Edit existing habits.
4. Delete habits.
5. Mark habits as completed for the day.
6. View weekly habit progress.

## 6. Interesting Feature: Growth Analytics

Dailume will include a weekly analytics feature that calculates habit completion percentages, daily progress, current streaks, and best streaks.

The feature will use the completion dates stored in MongoDB to calculate consistency and display the results through a visual weekly dashboard.

This gives users a way to understand their progress beyond simply checking off habits.

## 7. Database Design

The application will use a MongoDB collection named `habits`.

Each habit will contain:
- name
- completedDates
- createdAt

Completion dates will be stored as strings using the YYYY-MM-DD format.

## 8. Project Scope

The project will focus on one main collection and the essential habit-tracking functionality.

User authentication, payment processing, real-time communication, and deployment to a live hosting provider are outside the initial project scope.

## 9. Group Member(s)

- Member 1: **Gabriel**

## 10. Expected Outcome

The expected outcome is a working full-stack habit tracker that demonstrates frontend development, backend API implementation, MongoDB data persistence, CRUD functionality, and an additional analytics feature.