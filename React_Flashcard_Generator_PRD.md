# Product Requirements Document (PRD)

**Project Title:** React Flashcard Generator
**Category:** React/Next.js - Web Applications
**Target Audience:** Students, Language Learners.

## 1. Executive Summary & Objective
Studying for exams is tedious. The "React Flashcard Generator" allows a user to paste a block of text (like a Wikipedia article on Photosynthesis). The LLM processes the text and extracts 10 key concepts, generating a JSON array of `[Question, Answer]`. The React frontend renders these as interactive, flippable 3D cards using CSS transforms.

## 2. Core Features & Capabilities
- **JSON Generation:** LLM prompt forces a strict JSON array output for reliable parsing.
- **3D Card UI:** Uses TailwindCSS `preserve-3d` and `backface-hidden` utilities to create a realistic card-flipping animation on click.
- **Spaced Repetition (Optional):** Uses `localStorage` to save which cards the user got right/wrong to shuffle the deck appropriately next time.

## 3. Technical Specifications & Architecture
- **Language/Framework:** TypeScript, React, Next.js.
- **Paradigm:** Interactive Client-Side App.
- **Dependencies:** `openai`, `framer-motion`, `tailwindcss`.

### 3.1 Required Directory Structure
```text
React_Flashcard_Generator/
├── React_Flashcard_Generator_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── app/
│   ├── page.tsx
│   ├── api/generate/route.ts
├── components/
│   ├── Flashcard.tsx
│   └── DeckManager.tsx
└── public/
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "EdTech Utility" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Init React Flashcard Generator`.
  - **Commit 2:** Message: `Add 3D CSS transform logic for card flipping component`.
  - **Commit 3:** Message: `Add Next.js API route for LLM JSON generation`.

## 5. Security & Edge Cases
- **Content Size Limits:** Users might paste a 50,000-word PDF text dump. The frontend must implement a strict `maxLength={5000}` on the `textarea` to prevent OpenAI `token_limit_exceeded` errors in the backend API.
