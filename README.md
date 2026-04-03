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

[Your Live Demo URL will go here]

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
3. Copy `.env.example` to `.env` and fill in your MySQL credentials:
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
3. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
4. Start the frontend Vite development server:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:5173` in your browser.

---

## ☁️ Cloud Deployment Guide (Vercel & Railway)

To deploy SurveyFlow to the internet, follow this 3-step guide:

### Step 1: Database (Railway)
1. Go to [Railway.app](https://railway.app) and create a new project.
2. Select **Provision MySQL**.
3. Once created, go to the **Variables** tab and copy your `MYSQL_URL` or individual host/user/pass credentials.

### Step 2: Backend (Railway)
1. In Railway, click **New** -> **GitHub Repo** -> Select `surveyflow`.
2. Set the **Root Directory** to `backend`.
3. Add the following environment variables (from your MySQL provision):
   - `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`
4. Once deployed, Railway will provide you with a **Public URL** (e.g., `https://backend-production.up.railway.app`).

### Step 3: Frontend (Vercel)
1. Go to [Vercel](https://vercel.com) and import your `surveyflow` repo.
2. Set the **Root Directory** to `frontend`.
3. Add an environment variable:
   - `VITE_API_URL` = `https://your-backend-url.railway.app/api`
4. Click **Deploy**.

---

## 📡 API Documentation

The server runs on `http://localhost:5001/api` by default.

| Method | Endpoint | Body Payload | Response | Description |
|--------|----------|--------------|----------|-------------|
| **POST** | `/surveys` | `{ title: string, description: string, questions: [] }` | `201 Created` | Create a new survey |
| **GET**  | `/surveys` | *None* | `200 OK`, `Survey[]` | Lists all surveys |
| **GET**  | `/surveys/:id` | *None* | `200 OK`, `Survey` | Get a specific survey |
| **DELETE**| `/surveys/:id` | *None* | `200 OK` | Delete a survey |
| **POST** | `/surveys/:id/responses` | `{ answers: [] }` | `201 Created` | Submit a survey response |
| **GET**  | `/surveys/:id/analytics` | *None* | `200 OK` | Analyzed response payloads |
