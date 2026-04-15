# LEED GA Flashcard App -- Implementation Plan (Created using agents-auto in cursor)

> This plan was created by the AI agent (Cursor + Claude) in Plan mode before any code was written. The student reviewed and approved each step before the agent began implementation.

## Current State

Working Expo SDK 54 project (`expo-router`, TypeScript, bottom tabs). The two existing tabs ("Home" and "Explore") were repurposed into "Study" and "Manage". No additional navigation libraries needed -- `expo-router` file-based routing with `(tabs)` layout already handles everything.

## Step 0: Provide the 100 LEED GA Questions

Before any coding began, the student uploaded the LEED GA Mock Exam 1 PDF. The agent extracted all 100 questions and the answer key to populate `data/questions.ts`. This was a blocker for all subsequent steps.

## Step 1: Install AsyncStorage (1 minute)

```bash
npx expo install @react-native-async-storage/async-storage
```

This was the only new dependency required. Everything else (React Navigation, expo-router, vector icons, reanimated) was already in `package.json`.

## Step 2: Create the Question Data File

Create `data/questions.ts` exporting an array of 100 flashcard objects:

```typescript
export type Flashcard = {
  id: number;
  question: string;
  answer: string;
};

export const questions: Flashcard[] = [
  { id: 1, question: "...", answer: "..." },
  // ... all 100
];
```

Status ("known" / "stillLearning") is NOT stored here -- it lives in AsyncStorage and is managed at runtime. This keeps the data file clean and the persistence layer separate.

## Step 3: Build the Persistence Hook

Create `hooks/use-card-status.ts` -- a custom React hook that:

- On mount, loads a `Record<number, "known" | "stillLearning">` from AsyncStorage
- Exposes `getStatus(id)`, `setStatus(id, status)`, `resetAll()`
- Writes to AsyncStorage on every status change
- Returns a loading flag so screens can show a spinner until data is ready

This centralizes all persistence logic in one place, reusable by both tabs.

## Step 4: Rewire the Tab Layout

Edit `app/(tabs)/_layout.tsx`:

- Rename tab 1 from "Home" to "Study", use `book` icon (MaterialIcons: `menu-book`)
- Rename tab 2 from "Explore" to "Manage", use `list` icon (MaterialIcons: `format-list-bulleted`)
- Add icon mappings in `components/ui/icon-symbol.tsx` for the new SF Symbol names

## Step 5: Build the Study Screen

Replace the contents of `app/(tabs)/index.tsx` with the Study screen:

- **State**: current card index, flipped (boolean), filter mode ("all" | "stillLearning")
- **Card display**: white rounded card with question text; tap toggles flip to show answer
- **Flip animation**: Simple Y-axis rotation using `react-native-reanimated` (already installed). Uses a single `useSharedValue` for rotation progress (0 or 1), `withTiming` for a 300ms flip, and two `useAnimatedStyle` blocks -- one for front (rotateY 0-180deg) and one for back (rotateY 180-360deg). Both faces are absolutely positioned and swap via `backfaceVisibility: 'hidden'`. No gesture handlers needed -- just a `Pressable` onPress toggle. This counts as an optional enhancement ("animations") per the assignment rubric.
- **Navigation arrows**: left/right buttons below the card to move between cards
- **Filter toggle**: segmented control at top ("All Cards" | "Still Learning Only") that filters the card array
- **Progress indicator**: "Card X of Y" text at top
- **Known / Still Learning buttons**: green and orange, below the card, call `setStatus()` from the hook

## Step 6: Build the Manage Screen

Replace the contents of `app/(tabs)/explore.tsx` with the Manage screen:

- **FlatList** of all 100 cards, each row showing truncated question text + status badge (green "Known" or orange "Still Learning")
- **Reset All Progress** button at top with `Alert.alert()` confirmation dialog
- **Summary stats** at top: "X / 100 Known"

## Step 7: Visual Polish

Apply the design tokens from the SPEC:

- Background: `#F5F5F5`
- Card: white, `borderRadius: 16`, shadow
- Known green: `#4CAF50`
- Still Learning orange: `#FF9800`
- Consistent typography (18px bold for questions, 16px for answers)
- Tab bar: white background, colored active icon

Update `constants/theme.ts` with app-specific colors so they're reusable.

## Step 8: Test Against Acceptance Criteria

Walk through each criterion from SPEC.md:

1. App opens to Study screen showing Card 1 of 100
2. Tap card flips to answer, tap again flips back
3. Known/Still Learning buttons update status
4. Arrows navigate correctly (edge cases: first/last card)
5. Filter shows only Still Learning cards
6. Manage screen shows all 100 with correct badges
7. Reset All resets with confirmation
8. Close app, reopen -- statuses persist
9. No crash on startup

## Step 9: Git Workflow (per assignment instructions)

1. **Before coding**: commit SPEC.md ("Add SPEC.md")
2. **After agentic build**: commit everything ("Raw agentic build output")
3. **After AI review**: produce REVIEW.md, commit ("Add AI review")
4. **After fixes**: commit ("Fixes after AI review")
5. **After polish**: commit ("Polish and final adjustments")

## Step 10: Create README.md

Create `README.md` at project root with these sections (per assignment requirements):

- **What the app does and why** (1-2 sentences) -- written by the student in their own voice
- **Screen descriptions** -- Study screen and Manage screen walkthrough -- written by the student
- **Setup and run instructions** -- AI-drafted, accurate steps (`git clone`, `npm install`, `npx expo start`)
- **One thing you learned** -- written by the student in their own voice

## Step 11: Create prompt_log.md

Create `prompt_log.md` at project root documenting the full agentic workflow:

- **Section 1**: AI Tools Used
- **Section 2**: Workflow Strategy (5-phase agentic process: Spec - Build - Review - Fix - Polish)
- **Section 3**: Key Prompts (verbatim, in order) with what each produced
- **Section 4**: Manual Interventions

## Step 12: Concept-Explanation Prompts (during/after build)

Ask the AI to explain key React Native concepts during the build. These were logged verbatim in `prompt_log.md`:

1. "What does `useState` do in React Native and why do I need it for the flashcard flip?"
2. "How does AsyncStorage persist data across app restarts? How is it different from a database?"
3. "What is `FlatList` and why should I use it instead of `ScrollView` for a list of 100 items?"
4. "Why do I need `SafeAreaView` in a mobile app?"
5. "How does `react-native-reanimated` work for the card flip animation? What is a shared value?"

## Step 13: Create REVIEW.md (after build)

After the agentic build was complete, review the code against SPEC.md. Format as a numbered list of findings:

- Each finding marked `[PASS]`, `[FAIL]`, or `[WARN]`
- References specific file names and line numbers
- Covers: all 11 acceptance criteria, bug checks, error handling, code quality, React Native best practices

## File Change Summary

| Action | File |
|--------|------|
| Create | `data/questions.ts` |
| Create | `hooks/use-card-status.ts` |
| Edit   | `app/(tabs)/_layout.tsx` |
| Edit   | `app/(tabs)/index.tsx` (Study screen) |
| Edit   | `app/(tabs)/explore.tsx` (Manage screen) |
| Edit   | `components/ui/icon-symbol.tsx` (add icon mappings) |
| Edit   | `constants/theme.ts` (add app colors) |
| Create | `README.md` |
| Create | `prompt_log.md` |
| Create | `REVIEW.md` (after build) |
| Create | `PLAN.md` (this file) |

## Architecture Diagram

```mermaid
graph TD
    subgraph tabs ["(tabs) Layout"]
        Study["Study Screen<br/>index.tsx"]
        Manage["Manage Screen<br/>explore.tsx"]
    end

    Data["data/questions.ts<br/>218 Flashcards"]
    Hook["hooks/use-card-status.ts<br/>Status + Persistence"]
    Storage["AsyncStorage<br/>card_statuses key"]

    Study --> Data
    Study --> Hook
    Manage --> Data
    Manage --> Hook
    Hook --> Storage
```
