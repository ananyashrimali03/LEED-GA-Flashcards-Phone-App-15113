# App Specification — LEED GA Flashcard Study App

## Overview

A mobile flashcard app for studying LEED GA exam questions. Pre-loaded with the full deck from the LEED GA Question Bank 2025 (LEED v4 BD+C). Each card shows a question on the front; tapping flips it to reveal the correct answer. Users can mark cards as Known or Still Learning to track their progress. Built with React Native and Expo for the CMU 15-113 course.

## Core Features

- Pre-loaded deck of 218 LEED GA Question Bank 2025 questions
- Tap-to-flip flashcard interaction (question on front, answer on back)
- Mark each card as "Known" or "Still Learning"
- Filter to show only "Still Learning" cards for focused review
- Sequential card navigation with left/right arrows
- Progress indicator showing current position in deck
- Scrollable list view of all cards with status badges
- Reset all progress with confirmation prompt
- Persistent progress via AsyncStorage (survives app restarts)

## User Roles

| Role         | Description                              | Permissions                                      |
|--------------|------------------------------------------|--------------------------------------------------|
| Student/User | Single user studying for the LEED GA exam | Flip cards, mark status, filter, reset progress  |

No authentication required — single-user local app.

## Screens & Navigation

| Screen       | Purpose                                          | Navigation                        |
|--------------|--------------------------------------------------|-----------------------------------|
| Study (Home) | Flip through flashcards one at a time            | Bottom tab — "Study" (book icon)  |
| Manage       | View all cards as a list, reset progress         | Bottom tab — "Manage" (list icon) |

Navigation is a bottom tab bar with two tabs. No stack navigation or modals needed.

### Screen 1: Study Screen (Home Tab)

- Shows one flashcard at a time
- Front of card: question text only (no answer choices)
- Tap the card to flip it and reveal the correct answer text
- Below the card:
  - "Known" button (green) — marks card as known
  - "Still Learning" button (orange) — marks card as still learning
- Progress indicator: "Card 3 of 218" at the top (or filtered subset)
- Left/right arrow buttons to navigate previous/next card
- Filter toggle at the top: "All Cards" | "Still Learning Only" so user can focus on cards not yet mastered
- Cards shown in order (1 through 218) unless filtered

### Screen 2: Manage Cards Screen (Second Tab)

- Scrollable list of all cards showing question text (truncated)
- Each card row shows a status badge: "Known" (green) or "Still Learning" (orange)
- Summary stats at top: "X / 218 Known"
- "Reset All Progress" button that sets all cards back to Still Learning (with a confirmation prompt)
- No add/delete functionality — all cards are pre-loaded and fixed

## Data Model

### Entities

### Flashcard
- id: number (1–218, sequential in `questions.ts`)
- question: string (full question text, including "Choose 2/3" where applicable)
- answer: string (correct answer text with letter labels, e.g. "A: Materials Reuse, B: Regional Materials, E: Construction Waste Management")

### CardStatus (persisted in AsyncStorage)
- Key: `"card_statuses"`
- Value: `Record<number, "known" | "stillLearning">`
- Default for all cards: `"stillLearning"`

All cards are defined in a separate data file: `data/questions.ts`. Status is stored separately in AsyncStorage and merged at runtime.

## API & Backend

- **Authentication:** None — local single-user app
- **Database:** AsyncStorage (local key-value persistence on device)
- **Third-party APIs:** None

## Design & Branding

- **Color palette:**
  - Background: light gray `#F5F5F5`
  - Card surface: white `#FFFFFF`
  - Known / success: green `#4CAF50`
  - Still Learning / warning: orange `#FF9800`
  - Tab bar: white background with colored active icon
  - Progress text: gray
- **Typography:**
  - Question text on card: bold, 18px, centered
  - Answer text on card (after flip): 16px, centered
  - Progress indicator: small gray text at top
- **Style direction:**
  - Clean, minimal, card-based UI
  - White cards with rounded corners (`borderRadius: 16`) and subtle shadow
  - Green and orange as the only accent colors
  - No dark mode required (light theme only)

## Platform Targets

- [x] iOS (via simulator)
- [x] Android (via Expo Go on physical device)
- [ ] Web (not targeted)

## Notifications & Background Tasks

None required.

## Offline Behavior

App is fully offline. All questions are bundled in the app. Progress is stored locally via AsyncStorage. No network connectivity needed at any point.

## Analytics & Monitoring

None required for this assignment.

## Constraints & Non-Goals

- **No add/edit/delete cards** — the deck is fixed and pre-loaded
- **No user accounts or cloud sync** — local storage only
- **No dark mode** — light theme only for simplicity
- **No animations beyond card flip** — keep it simple and polished
- **No answer choices shown** — only the question on front, correct answer(s) on back
- **Questions sourced from LEED GA Question Bank 2025 PDF** — parsed with feedback as the answer text

## Pre-loaded Questions

All questions and correct answers are taken from the LEED GA Question Bank 2025 PDF. For multi-answer questions (Choose 2 or Choose 3), the answer field lists all correct answers with their letter labels.

## Acceptance Criteria

- [ ] App opens to Study screen showing Card 1 of 218
- [ ] Tapping a card flips it to show the correct answer
- [ ] Tapping a flipped card flips it back to the question
- [ ] "Known" button marks the card green in Manage screen
- [ ] "Still Learning" button marks the card orange
- [ ] Arrow buttons navigate to previous/next card correctly
- [ ] Filter toggle shows only Still Learning cards when active
- [ ] Manage screen shows all cards with correct badges
- [ ] Reset All Progress resets all cards to Still Learning after a confirmation prompt
- [ ] All status data persists after closing and reopening app
- [ ] App starts without errors and all questions load

## Open Questions

- None — spec is complete and the deck is generated from the Question Bank PDF.
