# TUMB - Taibah University Marketplace Bot

![TUMB Project Banner](assets/tumb-project-banner.jpeg)

**TUMB** is an AI-powered conversational marketplace built for the Taibah University community. It helps students and staff post, search, compare, and manage academic-related items through a mobile chatbot experience.

This was my graduation project for the 2025-2026 academic year. I worked on it across two full semesters, contributing to the full-stack development of the project — from system architecture and backend services in the first semester, to frontend implementation, AI integration, and final delivery in the second.

## Highlights

- Built with **React Native**, **Expo**, and **Expo Router**
- Includes a **FastAPI** backend with authentication, admin, chat, database, Redis, and AI-agent modules
- Supports both **rule-based conversation flows** and **AI-assisted marketplace actions**
- Designed around real student use cases: selling, buying, searching, comparing, recommendations, reporting, and profile management
- Includes admin moderation screens for managing users and posts

## My Role

**Full-Stack Developer — Mobile, Backend & AI Integration**

My responsibility spanned the entire project lifecycle across both semesters. I contributed to system design, backend development, AI-agent integration, and the full mobile frontend — working across every layer of the stack from database to user interface.

### What I Worked On

- Designed the system architecture and defined data flow across the mobile app, API, and persistence layers
- Built and structured FastAPI backend modules: authentication, admin, chat, marketplace operations, and email
- Designed the database schema and repository layer using PostgreSQL
- Set up and integrated Redis for session management and caching
- Researched and implemented the AI-agent behavior, rule engine logic, and MCP server tooling
- Developed the React Native / Expo mobile application structure
- Built tab navigation, authentication screens, chat screens, listing screens, profile screens, and admin screens
- Implemented marketplace flows for selling, buying, searching, comparing, recommendations, and reporting
- Designed reusable UI components for cards, inputs, buttons, chat bubbles, bottom sheets, tags, and screen layouts
- Managed frontend app state with Zustand
- Integrated the mobile app with the FastAPI backend across all major flows
- Structured mock data and chat flow logic for realistic marketplace interactions
- Led testing, debugging, and final polish ahead of the graduation presentation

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
| Project assets | Documentation PDF, demo videos, presentation banner |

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
├── Documentation.pdf     # Graduation project documentation
└── Demo Videos.zip       # Project demo videos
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

## Project Impact

- Makes campus trading safer and easier for students
- Reduces friction around finding and comparing academic items
- Supports reuse of student materials inside the university community
- Combines traditional marketplace flows with conversational AI assistance
- Demonstrates full-stack product thinking across mobile UI, backend services, data persistence, and AI-agent behavior

## Status

Graduation project prototype completed for academic presentation and demonstration.
