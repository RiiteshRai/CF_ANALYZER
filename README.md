# Codeforces AI Coach

This is a project I built to learn backend development and AI integration.

The idea is simple: enter a Codeforces handle, ask a question about your profile, and the AI answers based on your Codeforces statistics instead of giving a generic response.

Currently it analyzes the user's profile, collects solved problem statistics, and sends that information to an AI model to generate personalized answers.

## Features

- Search any Codeforces handle
- Ask questions about your profile
- Rating-wise solved problem analysis
- Tag-wise solved problem analysis
- AI-generated suggestions and guidance
- Uses multiple AI providers (Groq with Gemini fallback)

## Tech Stack

**Frontend**
- HTML
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js

**APIs Used**
- Codeforces API
- Groq API
- Google Gemini API

## How it works

1. Enter a Codeforces handle.
2. The backend fetches profile and submission data from the Codeforces API.
3. It processes the data to generate useful statistics.
4. Those statistics are sent to an AI model along with the user's question.
5. The AI returns a response based on the profile data.

## Running the project

Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/cf-ai-coach.git
```

Go to the backend folder

```bash
cd backend
```

Install dependencies

```bash
npm install
```

Create a `.env` file and add your API keys

```env
GEMINI_API_KEY=YOUR_KEY
GROQ_API_KEY_1=YOUR_KEY
GROQ_API_KEY_2=YOUR_KEY
```

Start the backend

```bash
node server.js
```

Open the frontend and start using the project.

## Things I want to improve

This is Version 1 of the project. Some features I plan to add later are:

- Analysis of recent submissions
- AI-based code review
- Better UI
- Faster responses
- More personalized recommendations
 

## Why I built this

I wanted to build something that combines competitive programming with AI while learning backend development. The goal was to understand how frontend, backend, external APIs, and AI models work together in a real project.
