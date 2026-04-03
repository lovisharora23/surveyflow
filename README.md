# SurveyFlow - Full-Stack Feedback & Survey SaaS Tool

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-005C84?style=for-the-badge&logo=mysql&logoColor=white)

SurveyFlow is a complete, full-stack open-source feedback collection tool. It features a complete Admin interface for building dynamic surveys, comprehensive response gathering analytics (with pie charts, bar charts, and trends), and a frictionless public participant form. 

## 🚀 Live Demo

*If hosted, a link would be placed here.*

## 📸 Screenshots

![Dashboard Placeholder](https://via.placeholder.com/800x400.png?text=Admin+Dashboard+Screenshot)
*(Placeholder - Admin Dashboard showing surveys and metrics)*

## 🛠️ Local Setup Steps

Follow these steps to run SurveyFlow on your local machine.

### Prerequisites
- Node.js (v18+)
- MySQL Server (running locally)

### 1. Database Setup
1. Open your MySQL client and create the database:
   ```sql
   CREATE DATABASE surveyflow_db;
   ```
2. The application will **automatically create tables** for you when you run the backend using the connection string!

### 2. Backend Setup
1. Open a terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and fill in your MySQL credentials (if they differ from Root defaults):
   ```bash
   cp .env.example .env
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   ```

### 3. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend Vite development server:
   ```bash
   npm run dev
   ```
4. Open the link (default: `http://localhost:5173`) in your browser to view the application!

---

## 📡 API Documentation

Below is the complete API list. The server runs on `http://localhost:5000` by default.

| Method | Endpoint | Body Payload | Response | Description |
|--------|----------|--------------|----------|-------------|
| **POST** | `/api/surveys` | `{ title: string, description?: string, questions: { question_text: string, question_type: 'mcq'\|'text'\|'rating', options?: string[] }[] }` | `201 Created`, `{ message, surveyId }` | Create a new survey |
| **GET**  | `/api/surveys` | *None* | `200 OK`, `Survey[]` | Lists all surveys + count |
| **GET**  | `/api/surveys/:id` | *None* | `200 OK`, `Survey` | Get a specific survey & Qs |
| **DELETE**| `/api/surveys/:id` | *None* | `200 OK`, `{ message }` | Delete a survey |
| **POST** | `/api/surveys/:id/responses` | `{ answers: { question_id: number, answer_value: string }[] }` | `201 Created`, `{ message }` | Submit a survey response |
| **GET**  | `/api/surveys/:id/analytics` | *None* | `200 OK`, `{ totalResponses, perQuestionBreakdown, responsesPerDay }` | Analyzed response payloads |
