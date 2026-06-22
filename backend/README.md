# LeadForge AI - Backend API Boilerplate

This directory contains the production-ready structure for the LeadForge AI backend.

## Tech Stack (Planned)
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (via Mongoose)
- **AI Orchestration**: Google Gemini API Node.js SDK

## Structure
- `/src/controllers`: Handles API route operations (AI pipeline queries, saved lead models, and profile configurations).
- `/src/routes`: Express router configurations.
- `/src/models`: Database schema blueprints (Leads, SearchHistoryLogs, Users).
- `/src/middleware`: Custom auth validators and request limits checks.
- `/src/config`: MongoDB connections and developer API key headers.

## Getting Started
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env` file using `.env.example` configurations.
3. Boot development compiler:
   ```bash
   npm run dev
   ```
