# AI Chatbot

Chatbot that answers questions about me using Google Gemini AI. Works standalone or embedded in my portfolio.

## What's in here

**Backend** (Node.js + Express)

- Gemini AI integration
- Knowledge base with my info
- Rate limiting (10 req/min to protect free tier)

**Frontend** (React + Vite)

- Standalone demo page
- Embeddable chat bubble for portfolio
- Matches portfolio design (purple theme)
- Remembers conversation

## Setup

**1. Get Gemini API key (free)**

- Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
- Create API key
- Copy it

**2. Backend**

```bash
cd backend
npm install
echo "GEMINI_API_KEY=your_key_here" >> .env
npm run dev
```

Runs at `http://localhost:3002`

**3. Frontend**

```bash
cd frontend
npm install
npm run dev
```

Runs at `http://localhost:5173`

## How to use

**Ask a question:**

```bash
POST http://localhost:3002/api/chat
{ "message": "What's your tech stack?" }
```

**Get suggested questions:**

```bash
GET http://localhost:3002/api/chat/suggestions
```

## Customize the bot

Edit `backend/src/context/mufidaContext.js` to change:

- My info, skills, projects
- Bot personality
- Suggested questions

## Deploy

**Backend:**

```bash
cd backend
vercel
```

Add `GEMINI_API_KEY` in Vercel dashboard

**Frontend:**

```bash
cd frontend
vercel
```

Update `VITE_API_URL` to your backend URL

## Files

```
backend/
├── src/
│   ├── index.js                  # Server
│   ├── routes/chat.js            # API endpoints
│   ├── services/geminiService.js # Gemini integration
│   └── context/mufidaContext.js  # My info (knowledge base)
│
frontend/
├── src/
│   ├── App.jsx                   # Demo page
│   ├── embed.jsx                 # Embeddable widget
│   └── components/
│       ├── ChatWidget.jsx        # Main chat UI
│       ├── ChatBubble.jsx        # Floating button
│       └── Message.jsx           # Message display
```

## Stack

Backend: Node.js, Express, Gemini AI SDK
Frontend: React, Vite, Tailwind CSS
