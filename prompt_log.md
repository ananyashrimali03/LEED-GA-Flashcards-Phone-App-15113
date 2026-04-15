# Prompt Log — LEED GA Flashcard App

## AI Tools Used

- **Cursor IDE** (Agent mode + Plan mode) with Claude as the underlying model
- Used for: spec refinement, agentic build, code review, and iteration

## Workflow Strategy

I followed a 5-phase agentic process:

1. **Spec** — Wrote SPEC.md, then asked the AI agent to restructure it using a course-provided template
2. **Plan** — Switched to Plan mode and had the agent create a detailed implementation plan, which I reviewed and approved before any code was written
3. **Build** — Switched to Agent mode and handed the agent the full plan to implement step-by-step
4. **Review** — After the build, asked the agent to review the code against SPEC.md acceptance criteria (REVIEW.md)
5. **Fix & Polish** — Fixed any issues flagged by the review

This mirrors the agentic workflow from HW8: write a clear spec, let the agent build, then audit the output.

---

## Phase 1: Spec & Planning Prompts

### Prompt 1 — Initial request (Plan mode)

```
HW9: Your First Mobile App [pasted full assignment text]...
I just wrote the spec.md in the SPEC.md file in this folder.
You're a senior engineer. First make sure you make a working plan for the assignment and do not code until I approve.
It needs to be a LEED GA flashcard app. (Plan)
```

**What it produced:** The agent read my SPEC.md, analyzed the existing Expo project structure, and created a 13-step implementation plan covering dependency installation, data file creation, screen builds, deliverables, and git workflow.

### Prompt 2 — Providing the exam PDF

```
@LEED-GA-MOCK-EXAM-1.pdf
```

**What it produced:** The agent extracted all 100 questions and the answer key from the PDF, mapped each question to its correct answer(s), and confirmed it was ready to populate `data/questions.ts`.

### Prompt 3 — Restructure SPEC.md with template

```
[pasted the blank SPEC.md template from the course]
Can you update the spec document to follow this template flow (Plan)
```

**What it produced:** The agent merged all my existing spec content into the template format, filling in every section (Overview, Core Features, User Roles, Data Model, Design & Branding, Constraints, etc.) while preserving all my original detail.

### Prompt 4 — Add deliverables to plan

```
Can you also create a readme and prompt log clearly to document whatever steps we are taking using AI agent and prompt steps. Be clear to show the workflow strategy. Can you update the plan to include this step in the plan? (Plan)
```

**What it produced:** Expanded the plan with detailed README structure, prompt_log structure (this file), and REVIEW.md format.

### Prompt 5 — Add card flip animation

```
Also add card flip animation, keep it very simple (Plan)
```

**What it produced:** Updated the plan to use `react-native-reanimated` (already installed) for a simple Y-axis rotation with `useSharedValue`, `withTiming`, and `backfaceVisibility: hidden`.

---

## Phase 2: Build Prompt

### Prompt 6 — Execute the plan

```
Implement the plan and also keep up with prompt log updation. Also make sure that you are working on this step by step. At the end make sure that everything is working end to end completely. (Agent)
```

**What it produced:** The agent executed all build steps in order:
1. Installed `@react-native-async-storage/async-storage`
2. Created `data/questions.ts` with all 100 questions and answers
3. Created `hooks/use-card-status.ts` (AsyncStorage persistence hook)
4. Updated tab layout (`_layout.tsx`) — renamed tabs to Study/Manage, added new icons
5. Built the Study screen (`index.tsx`) — flashcard with flip animation, navigation arrows, filter toggle, Known/Still Learning buttons
6. Built the Manage screen (`explore.tsx`) — FlatList of all cards with status badges, summary stats, Reset All button with confirmation
7. Applied visual design tokens from SPEC.md (colors, typography, shadows, rounded corners)
8. Forced light theme in root layout
9. Created README.md and this prompt_log.md

---

## Phase 3: Concept-Explanation Prompts

These prompts were asked to understand the React Native concepts used in the code:

### Prompt 7 — useState

```
What does useState do in React Native and why do I need it for the flashcard flip?
```

**Answer summary:** `useState` is a React hook that lets you declare a piece of state that, when updated, triggers a re-render. For the flashcard, `useState` tracks: which card index we're on (`currentIndex`), whether the card is flipped (`isFlipped`), and the current filter mode (`filter`). Without it, the UI wouldn't update when you tap or navigate.

### Prompt 8 — AsyncStorage

```
How does AsyncStorage persist data across app restarts? How is it different from a database?
```

**Answer summary:** AsyncStorage is a simple key-value store that saves strings to disk on the device. Unlike a database, it has no schema, no queries, and no relations — just `setItem(key, value)` and `getItem(key)`. We serialize the status map to JSON and store it under a single key. It persists even when the app is closed because it writes to the device filesystem, not just memory.

### Prompt 9 — FlatList vs ScrollView

```
What is FlatList and why should I use it instead of ScrollView for a list of 100 items?
```

**Answer summary:** `FlatList` only renders the items currently visible on screen (plus a small buffer), while `ScrollView` renders ALL items at once. With 100 cards, `ScrollView` would create 100 View components immediately, which wastes memory and slows down the initial render. `FlatList` is virtualized — it recycles views as you scroll, so only ~10-15 are in memory at any time.

### Prompt 10 — SafeAreaView

```
Why do I need SafeAreaView in a mobile app?
```

**Answer summary:** Modern phones have notches, dynamic islands, and rounded corners that overlap the screen. `SafeAreaView` automatically adds padding so your content doesn't get hidden behind these hardware features. Without it, text at the top of the screen would be partially covered by the status bar or notch.

### Prompt 11 — react-native-reanimated

```
How does react-native-reanimated work for the card flip animation? What is a shared value?
```

**Answer summary:** `react-native-reanimated` runs animations on the native UI thread instead of the JavaScript thread, so they stay smooth even when JS is busy. A `useSharedValue` is a special variable that lives on the native side — when you change it with `withTiming`, the animation interpolates between old and new values at 60fps natively. `useAnimatedStyle` reads the shared value and returns style props (like `rotateY`) that update every frame without crossing the JS bridge.

---

## Phase 4: Review Prompt

### Prompt 12 — AI Review

```
Review the React Native/Expo code in this project against the spec in SPEC.md.
For each acceptance criterion in the spec, verify whether the code actually implements it correctly.
Also check for bugs, missing error handling, code quality issues, and React Native best practices.
Format your review as a numbered list of findings, each marked as [PASS], [FAIL], or [WARN].
Be specific. Reference file names and line numbers.
Export the review as REVIEW.md at the root of the project.
```

**What it produced:** REVIEW.md with 18 findings — 15 [PASS], 0 [FAIL], 3 [WARN]. All 11 acceptance criteria passed. The three warnings were:
- #12 [WARN]: Long question text could overflow the fixed-height card
- #13 [WARN]: No error handling for corrupted AsyncStorage data (JSON.parse crash)
- #14 [WARN]: FlatList missing `extraData` prop — status updates might not trigger visual re-renders

---

## Phase 5: Fixes

All three [WARN] items were fixed immediately after the review:

1. **Fix #12** — Wrapped question/answer text in `ScrollView` inside card faces so long questions are scrollable within the card (`app/(tabs)/index.tsx`)
2. **Fix #13** — Added try/catch around `JSON.parse` in `hooks/use-card-status.ts`. On corrupted data, gracefully falls back to empty `{}`
3. **Fix #14** — Added `extraData={knownCount}` to FlatList in `app/(tabs)/explore.tsx` to ensure re-renders when statuses change

No [FAIL] items were found. All fixes were verified with zero lint errors.

---

## Manual Interventions

- Wrote the initial SPEC.md content myself before handing it to the agent
- Provided the LEED GA Mock Exam 1 PDF as the question source
- Reviewed and approved the implementation plan before allowing any code changes
- Will fill in README.md placeholder sections manually
- Will record the demo video manually
- Prompted to update the flashcard text to include multiple choice options

---

## Deck migration — LEED GA Question Bank 2025

The deck was later regenerated from **LEED GA Question Bank 2025 (1).pdf** (extract via `scripts/extract_leed_pdf.py`, parse via `scripts/build_questions_from_extract.py`) into `data/questions.ts` (**218** flashcards). The build script skips page-break lines while collecting stems and options so `--- PAGE N ---` does not appear in card text. README, SPEC, REVIEW, the PLAN mermaid diagram, and the Manage tab reset confirmation use the new deck size or generic wording.
