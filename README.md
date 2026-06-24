# TUMB - Taibah University Marketplace Bot

![TUMB Project Banner](assets/tumb-project-banner.jpeg)

TUMB is an AI-powered conversational marketplace built for the Taibah University community. It helps students and staff buy, sell, search, compare, and manage academic-related items through a chatbot-driven mobile experience.

This project was developed as a graduation project for the 2025-2026 academic year. I worked on it over a 4-month development period, with a primary focus on the frontend mobile application, user experience, and marketplace interaction flow.

## My Role

**Frontend Developer / Mobile App Developer**

My work focused on building the user-facing side of the system and shaping the mobile experience around marketplace tasks and conversational interactions.

### Main Contributions

- Built the React Native / Expo mobile application interface
- Developed marketplace screens, navigation flows, profile flows, and admin-facing screens
- Implemented user-facing features for item posting, search, comparison, recommendations, purchase assistance, and reporting
- Worked on authentication screens and account setup flows
- Integrated frontend screens with API service layers
- Iterated on the mobile app over 4 months of graduation project development

## Problem

Students often lack a safe, simple, and efficient way to buy, sell, and compare academic-related items inside the university community.

## Solution

TUMB provides a university-focused marketplace with a conversational interface. Users can interact with the system through structured rule-based flows or AI-assisted conversations to complete marketplace tasks more naturally.

## Key Features

- Student and staff authentication
- Create and manage marketplace listings
- Search items by category, keyword, or name
- Compare multiple items
- Personalized recommendations
- Purchase assistance and seller connection flow
- Report inappropriate or misleading posts
- Profile, account, notification, and security screens
- Admin moderation tools
- Rule-based chatbot mode
- AI-powered conversational mode

## Tech Stack

### Frontend

- React Native
- Expo
- Expo Router
- JavaScript / TypeScript
- Zustand
- Axios

### Backend

- FastAPI
- Python
- PostgreSQL
- Redis
- REST APIs

### AI / Agent Layer

- Large Language Models
- Claude
- MCP server integration
- Rule-based conversation engine

## Repository Structure

```text
.
├── app/                  # Expo Router screens
├── assets/               # App assets and project banner
├── backend/              # FastAPI backend and AI-agent services
├── components/           # Shared frontend components
├── constants/            # App constants
├── src/                  # Frontend API, chat, state, and theme modules
├── Documentation.pdf
└── Demo Videos.zip
```

## Frontend Setup

```bash
npm install
npm start
```

Useful scripts:

```bash
npm run android
npm run ios
npm run web
```

## Backend Setup

Create a `.env` file inside `backend/` using `backend/.env.example` as a template:

```env
SECRET_KEY=
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
DATABASE_URL=
ANTHROPIC_API_KEY=
GMAIL_ADDRESS=
GMAIL_APP_PASSWORD=
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_DB=0
REDIS_PASSWORD=
```

Then run the FastAPI app:

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install fastapi uvicorn pydantic-settings
uvicorn main:app --reload
```

Additional Python packages may be required depending on the enabled database, email, Redis, and AI-agent features.

## Project Impact

- Provides a safer student-focused marketplace
- Simplifies campus trading through a conversational interface
- Helps students find and compare items faster
- Supports reuse of academic materials
- Adds AI-assisted interactions for a smarter user experience

## Status

Graduation project prototype completed for academic presentation and demonstration.
