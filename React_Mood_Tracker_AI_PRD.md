# Product Requirements Document (PRD)

**Project Title:** React Mood Tracker AI
**Category:** React/Next.js - Web Applications
**Target Audience:** Mental Health Advocates, Journalers.

## 1. Executive Summary & Objective
A daily journaling app. The "React Mood Tracker AI" allows users to write a quick paragraph about their day. Instead of forcing the user to pick a 1-5 "Mood Score", the AI analyzes the raw text, assigns a sentiment score, and categorizes the predominant emotion (Joy, Anxiety, Frustration). The React frontend visualizes the user's emotional journey over the month using a heatmap calendar.

## 2. Core Features & Capabilities
- **Rich Text Entry:** A clean, distraction-free journaling interface.
- **Sentiment Extraction:** The LLM processes the journal entry, returning a structured JSON payload with `score`, `emotion_tag`, and a supportive `ai_reply`.
- **Contribution Calendar:** Uses `react-activity-calendar` (similar to GitHub's commit graph) to visualize mood intensity over time.

## 3. Technical Specifications & Architecture
- **Language/Framework:** TypeScript, React, Next.js.
- **Paradigm:** NLP & Data Visualization.
- **Dependencies:** `openai`, `react-activity-calendar`, `date-fns`.

### 3.1 Required Directory Structure
```text
React_Mood_Tracker_AI/
├── React_Mood_Tracker_AI_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── app/
│   ├── page.tsx
│   ├── api/analyze/route.ts
├── components/
│   ├── JournalInput.tsx
│   ├── MoodHeatmap.tsx
│   └── AIReflection.tsx
└── public/
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Health & Wellness SaaS" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Setup React Mood Tracker AI`.
  - **Commit 2:** Message: `Integrate react-activity-calendar for mood visualization`.
  - **Commit 3:** Message: `Add LLM sentiment extraction and supportive AI reply generation`.

## 5. Security & Edge Cases
- **Data Privacy:** Journal entries are highly sensitive. If this uses a real database, the `journal_text` must be encrypted at rest. Since this is a portfolio project, the app MUST default to using `localStorage` so the user's private thoughts never leave their local browser, aside from the ephemeral API call to OpenAI.
