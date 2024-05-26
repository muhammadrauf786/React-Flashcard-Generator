# React Flashcard Generator

An EdTech utility that converts long blocks of text into an interactive deck of 3D study flashcards. Users paste their study material (e.g., a Wikipedia article), and an LLM processes the text to extract key concepts, generating `[Question, Answer]` pairs. The UI features realistic 3D flipping animations using Tailwind CSS.

## Features
- **AI Text Processing:** Automatically extracts the 10 most important concepts from raw text.
- **3D Card UI:** Interactive, flippable flashcards built with Tailwind CSS 3D transforms (`preserve-3d`, `backface-hidden`).
- **Interactive Deck Manager:** Allows users to easily swipe/navigate through the generated deck.
- **Strict Size Limits:** Enforces a 5,000 character limit on inputs to prevent API token exhaustion.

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
