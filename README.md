# React Mood Tracker AI

A modern, privacy-focused daily journaling application. Rather than selecting arbitrary "1-10" scales for your mood, you simply write about your day. The integrated AI analyzes the natural language to determine your core sentiment and categorizes your underlying emotion, offering a supportive reflection in response.

## Features
- **Distraction-Free Journaling:** Clean UI focused entirely on text entry.
- **AI Sentiment Analysis:** Uses OpenAI to score the emotional weight of your entry and categorizes it (e.g., Joy, Anxiety).
- **Mood Heatmap:** Visualizes your emotional journey over the year using an interactive `react-activity-calendar` (similar to GitHub contributions).
- **Privacy First:** Journal entries are kept locally in `localStorage`—never stored in a central database.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env.local`:
   ```
   OPENAI_API_KEY=your_openai_api_key
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

**Author:** Muhammad Rauf
