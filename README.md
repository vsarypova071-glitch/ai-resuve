# AI Resume Adapter - Local Setup Guide

This project is a Telegram Mini App that uses Google Gemini AI to adapt resumes to job descriptions.

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- A Google Gemini API Key (get it from [AI Studio](https://aistudio.google.com/))

## Installation

1. Clone or download the project files.
2. Open a terminal in the project root.
3. Install dependencies:
   ```bash
   npm install
   ```

## Configuration

1. Create a `.env` file in the root directory.
2. Add your Gemini API Key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

## Running the App

### Development Mode
Runs the Express server with Vite middleware:
```bash
npm run dev
```
The app will be available at `http://localhost:3000`.

### Production Build
1. Build the frontend:
   ```bash
   npm run build
   ```
2. Start the server:
   ```bash
   npm start
   ```

## Project Structure

- `server.ts`: Express backend handling AI generation and serving the frontend.
- `src/App.tsx`: Main React application (Telegram Mini App UI).
- `src/index.css`: Tailwind CSS styles.
- `vite.config.ts`: Vite configuration.

## Deployment

This app is designed to be deployed on platforms that support Node.js (like Heroku, DigitalOcean, or Cloud Run). Ensure the `GEMINI_API_KEY` environment variable is set in your production environment.
