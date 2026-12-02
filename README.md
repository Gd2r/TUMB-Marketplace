# TUMB - Taibah University Marketplace Bot

![TUMB Project Banner](assets/tumb-project-banner.jpeg)

<p align="center">
  <img src="docs/media/tumb-ai-agent-demo.gif" alt="TUMB AI agent demo: searching for jeans, comparing two listings and sending a purchase request through chat" width="320">
  <br>
  <em>AI agent demo (2× speed): search → compare → purchase request, all through chat.</em>
</p>

**TUMB** is an AI-powered conversational marketplace built for the Taibah University community. It helps students and staff post, search, compare, and manage academic-related items through a mobile chatbot experience.

This was my graduation project for the 2025-2026 academic year, built over two semesters by a **team of three developers**. **I led the frontend** (the React Native / Expo mobile app) and also supported backend integration and AI-agent development.

## At a Glance

| | |
| --- | --- |
| Team | 3 developers |
| My role | Frontend lead: React Native / Expo mobile app |
| Frontend status | The mobile app in this repository runs on **mock data** (`src/data/mock.ts`); its screens do not call the FastAPI backend yet |
| Backend | FastAPI, PostgreSQL, Redis, Claude-powered LangGraph agent, rule engine, MCP server |
| Demo videos | Full-length demos are attached to the [GitHub Releases](https://github.com/Gd2r/TUMB-Marketplace/releases) page |

## Highlights

- Built with **React Native**, **Expo**, and **Expo Router**
- Includes a **FastAPI** backend with authentication, admin, chat, database, Redis, and AI-agent modules
- Supports both **rule-based conversation flows** and **AI-assisted marketplace actions**
- Designed around real student use cases: selling, buying, searching, comparing, recommendations, reporting, and profile management
- Includes admin moderation screens for managing users and posts

## My Role

**Frontend Lead — Mobile App, Backend Support & AI Integration**

My primary responsibility was building the user-facing mobile experience. Alongside the frontend, I contributed to backend API integration and supported the AI-agent development during both semesters of the project.

### What I Worked On

- Developed the React Native / Expo mobile application structure
- Built tab navigation, authentication screens, chat screens, listing screens, profile screens, and admin screens
- Implemented marketplace flows for selling, buying, searching, comparing, recommendations, and reporting
- Designed reusable UI components for cards, inputs, buttons, chat bubbles, bottom sheets, tags, and screen layouts
- Managed frontend app state with Zustand
- Structured mock data and chat flow logic for realistic marketplace interactions
- Assisted with backend API integration between the mobile app and FastAPI services
- Contributed to testing and refinement of the AI-agent conversational flows
- Participated in system architecture planning and documentation across both semesters

## Product Overview

TUMB solves a common student problem: there is no simple, safe, university-focused place to buy, sell, and compare academic-related items such as books, supplies, and student materials.

The app uses a conversational interface to make marketplace actions easier. Instead of forcing users through only traditional menus, TUMB allows them to interact through guided chat flows and AI-assisted actions.

## Core Features

- Student and staff login/register flows
- Marketplace home and featured item experience
- Create and manage item listings
- Search items by category or keyword
- Compare items before buying
- Recommendation flow for suggested items
- Purchase assistance flow
- Report unsafe or misleading listings
- Profile, account details, notifications, security, order history, and help center screens
- Admin dashboard, user management, and post moderation screens
- Backend modules for authentication, chat, admin operations, persistence, Redis, email, rule engine, and AI-agent behavior

## Architecture

```text
Mobile App (React Native / Expo)
        |
        | User flows, chat UI, listings, profile, admin screens
        v
Backend API (FastAPI)
        |
        | Auth, admin, chat, marketplace operations
        v
Persistence Layer
        |
        | PostgreSQL models, repository layer, Redis cache/session support
        v
AI + Rule Engine
        |
        | Rule-based flows, Claude-powered agent, MCP server tools
```

## Tech Stack

| Area | Technologies |
| --- | --- |
| Mobile frontend | React Native, Expo, Expo Router |
| State and UI | Zustand, reusable custom components |
| Backend | FastAPI, Python |
| Data layer | PostgreSQL, Redis |
| AI layer | Claude, LLM agent workflow, MCP server, rule engine |
| Project assets | Documentation PDF, presentation banner, demo videos (GitHub Releases) |

## Code Walkthrough

Useful places to review:

- `app/(tabs)/` - Main mobile tab screens
- `app/chat/` - Marketplace action flows such as search, sell, buy, compare, report, and recommendations
- `app/profile/` - Account, security, notification, help, and history screens
- `app/admin/` - Admin dashboard and moderation views
- `src/components/` - Reusable mobile UI components
- `src/chat/useChatFlow.ts` - Chat flow behavior
- `src/store/useAppStore.ts` - Frontend app state
- `backend/api/` - FastAPI route modules
- `backend/application/` - Backend business logic, AI agent, rule engine, email, auth, and admin services
- `backend/persistence/` - Database and repository layer

## Repository Structure

```text
.
├── app/                  # Expo Router screens and routes
├── assets/               # App assets and project banner
├── backend/              # FastAPI backend and AI-agent services
├── components/           # Expo starter/shared components
├── constants/            # App constants
├── src/                  # Frontend components, state, chat logic, data, and theme
├── docs/                 # Portfolio summary and README media (demo GIF)
└── Documentation.pdf     # Graduation project documentation
```

## Run the Frontend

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

## Run the Backend

Create a `.env` file inside `backend/` using `backend/.env.example` as a template.

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install fastapi uvicorn pydantic-settings
uvicorn main:app --reload
```

Additional Python packages may be required depending on the enabled database, email, Redis, and AI-agent features.

## Contributors

**Code Development Team**

- **Hisham Alahmadi** — Frontend Development, Backend Integration Support & AI Agent Contribution
- **Yousef Alqrafi** — Backend Development
- **Ammar Almughamisi** — AI Integration & Conversational Agent Development

**Acknowledgments**

Special thanks to the other project team members who contributed to:

- Documentation
- Research and analysis
- System testing
- UML modeling
- Report preparation
- Project support throughout the development process

## Project Impact

- Makes campus trading safer and easier for students
- Reduces friction around finding and comparing academic items
- Supports reuse of student materials inside the university community
- Combines traditional marketplace flows with conversational AI assistance
- Demonstrates full-stack product thinking across mobile UI, backend services, data persistence, and AI-agent behavior

## Academic Information

This project was developed as a graduation project for the Bachelor of Science in Computer Science at Taibah University, completed across two semesters for the 2025-2026 academic year.

## Status

Graduation project prototype completed for academic presentation and demonstration.
