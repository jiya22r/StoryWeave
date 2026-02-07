# 🎨 StoryWeave - Interactive AI Story Creator

Interactive, AI-powered story creator for children using Google Gemini API.

## 🏆 Gemini 3 Global Hackathon 2026 Submission

**Track:** Creative Autopilot

**Features:**
- Interactive branching narratives
- AI-generated story scenes with Gemini 3 Pro
- Age-appropriate content (4-14 years)
- Beautiful, kid-friendly interface
- Story scene descriptions for future illustration

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v16+)
- Gemini API key from [Google AI Studio](https://aistudio.google.com)

### Installation

1. **Clone repository**
```bash
   git clone https://github.com/YOUR-USERNAME/StoryWeave.git
   cd StoryWeave
```

2. **Backend Setup**
```bash
   cd backend
   npm install
   cp .env.example .env
   # Edit .env and add your Gemini API key
```

3. **Frontend Setup**
```bash
   cd ../frontend
   npm install
```

### Running
```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend
cd frontend
npm start
```

Open http://localhost:3000

## 🔑 Get Gemini API Key

1. Visit https://aistudio.google.com
2. Click "Get API Key"
3. Copy to `backend/.env`

## 🛠️ Tech Stack

- **Frontend:** React, CSS3
- **Backend:** Node.js, Express
- **AI:** Google Gemini 3 Pro API
- **Features:** Multimodal reasoning, long context, structured JSON output

## ⚠️ Note on API

This project requires a Gemini API key. Free tier available.
Due to billing setup during development, demo may use mock data.
Full implementation code is provided.

## 📹 Demo

[Demo video link]

## 👨‍💻 Author

Built for Gemini 3 Global Hackathon 2026
