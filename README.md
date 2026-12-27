# React Flashcard Generator: Study Deck Sketch

Flashcard generator sketch for Next.js: paste up to 5,000 characters of study text, generate up to 10 question and answer cards through a model route, then flip through a 3D deck with previous and next controls.

Full write-up: https://muhammadrauf.com/react-flashcard-generator-ai-study-cards/

## Honest scope, read first

Checked on 2026-12-27 by static trace. Dependencies, the application, and the model were not run. There are no tests.

The application cannot assemble as committed: no root layout, global stylesheet, Tailwind or PostCSS configuration, TypeScript configuration for the component alias, lockfile, public folder, environment example, or tests, the component barrel file is empty, and the generation route, page counter, and flashcard component contain escaped template literals. The animation library is declared and never imported, and the deck uses an animation utility class from a plugin that is not installed. Treat this as interaction sketch material to copy into a real application.

Without a model key the route returns three fixed cards, photosynthesis, mitochondria, and one card named as a mock, whatever text was pasted. Sample mode is not labelled in the interface, so the first two cards look generated. The model client is constructed at module load before the mock branch, so the sample path is not guaranteed reachable in a clean environment.

Live generation is unvalidated. The prompt asks for up to 10 question and answer pairs in JSON object mode on an old pinned model, and the route trusts the parsed cards field without checking count, field types, empty strings, duplicates, or grounding in the source. Cards carry no citation or evidence span, and there is no review screen to edit or delete a wrong card before studying it. An empty cards array leaves the student on the form with no explanation.

There is no learning loop. No know or do not know grading, no Leitner, SM-2, or FSRS spaced repetition, no due queue, no shuffle, no saved decks or progress, and no export to Anki, Quizlet, CSV, JSON, or print. Previous and next walk generation order, and Start Over discards the deck. Closing the tab loses everything.

Input is plain text only, capped at 5,000 characters in the textarea and the route. No PDF, document, or URL import, no chunking for chapters, and pasting longer text truncates silently in the browser. No card count, card type, cloze deletion, difficulty, language, or focus controls.

Accessibility faults: the flashcard is a clickable div with no button semantics, keyboard flip, focus style, state, or answer announcement. The reveal hint is hover only. Long answers can overflow the fixed height card. Reduced motion is ignored. The textarea label is not tied to the field. Errors arrive as browser alerts.

The generation route is open with no authentication, rate limit, or privacy notice. It checks text length but not type. Provider errors are returned raw.

## What exists

- Paste area with character counter and 5,000 character limit
- Generation route shape with fixed mock and model modes
- Deck manager with position indicator, previous, next, reset
- 3D flip flashcard component shape

## Installation

```bash
git clone https://github.com/muhammadrauf786/React-Flashcard-Generator.git
cd React-Flashcard-Generator
npm install
npm run dev
```

The documented start will fail as committed. Copy the components into a real Next.js application first, supply the shell and configuration, and add validation, evidence, grading, scheduling, persistence, and export before calling it a study tool.

## Build order

1. Assemble the app: layout, styles, configuration, lockfile, environment example, runnable start, tests.
2. Label sample mode everywhere, block export and saving for sample decks, make the mock path reachable without a key.
3. Validate generation: schema checked cards, count limits, duplicate removal, empty deck message, safe errors.
4. Ground cards in the source with quoted evidence spans, plus a review screen to edit, delete, and approve.
5. Real material input: PDF and document upload, URL import, chunking with overlap, deck merging, truncation warning.
6. Study controls: card count, cloze and other card types, difficulty, language, focus area.
7. Learning loop: grading, Leitner or FSRS scheduling, due queue, shuffle, missed card rounds.
8. Persist decks and progress with names, subjects, tags, search, and a library view.
9. Export and import: Anki, Quizlet, CSV, JSON, print.
10. Protect the route: authentication, rate limits, type validation, privacy notice, current configurable model.
11. Operable card: button semantics, keyboard flip and grading, announcements, reduced motion, scrolling faces.
12. Test mock labelling, malformed replies, empty decks, duplicates, scheduling, export formats, keyboard study, narrow screens.

## Testing

Needed coverage: sample labelling, card schema validation, empty and duplicate decks, evidence grounding, scheduling intervals, export formats, keyboard only study, screen reader announcements, and long answer overflow.

## Limitations

- Cannot assemble as committed, missing shell and configuration
- Fixed biology mock deck for every subject, sample mode unlabelled
- Unvalidated model cards, no citations, no review or editing
- No grading, spaced repetition, saving, or export
- Plain text only, 5,000 character cap, silent truncation, no chunking
- Mouse only flip card, weak accessibility, alert errors
- Open route, no auth, rate limit, type validation, or privacy notice

## Contributing

See CONTRIBUTING.md. Synthetic study text only in issues and tests, never private student material.

## License

MIT License. See the `LICENSE` file for details. Copyright holder Muhammad Rauf as stated in that file, unchanged.

Maintainer: Muhammad Rauf. Related AI automation work: https://muhammadrauf.com/ai-solutions/
