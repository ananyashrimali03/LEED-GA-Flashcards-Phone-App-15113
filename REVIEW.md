# AI Code Review — LEED GA Flashcard App

**Reviewed by:** Cursor Agent (Claude) — second-pass review session
**Date:** April 8, 2026
**Reviewed against:** SPEC.md acceptance criteria + general code quality

---

## Acceptance Criteria

### 1. [PASS] App opens to Study screen showing Card 1 of 100
- `app/(tabs)/index.tsx` is the first tab (`name="index"` in `_layout.tsx`)
- `currentIndex` initializes to `0`, display reads `Card {currentIndex + 1} of {filteredCards.length}`
- When filter is `"all"`, `filteredCards` = full 100-item array

### 2. [PASS] Tapping a card flips it to show the correct answer
- `Pressable` wraps the card at line 173 with `onPress={flipCard}`
- `flipCard` toggles `flipProgress` shared value between 0 and 1 using `withTiming(300ms)`
- Front face rotates 0 → 180deg, back face rotates 180 → 360deg
- `backfaceVisibility: 'hidden'` prevents both faces showing at once

### 3. [PASS] Tapping a flipped card flips it back to the question
- `flipCard` checks `isFlipped` state and toggles in both directions
- Second tap sets `flipProgress` back to 0

### 4. [PASS] "Known" button marks the card green in Manage screen
- `handleMark('known')` at line 220 calls `setStatus(currentCard.id, 'known')`
- `setStatus` writes to AsyncStorage immediately
- Manage screen reads via `getStatus()` and renders green badge (`AppColors.known = #4CAF50`)
- `useFocusEffect` in the hook ensures Manage screen reloads data when it gains focus

### 5. [PASS] "Still Learning" button marks the card orange
- Same flow as #4 with `'stillLearning'` status and orange badge (`AppColors.stillLearning = #FF9800`)

### 6. [PASS] Arrow buttons navigate to previous/next card correctly
- `goPrev` (line 64): decrements index, disabled when `currentIndex === 0`
- `goNext` (line 57): increments index, disabled when `currentIndex === filteredCards.length - 1`
- Both reset the flip animation on navigation via `resetFlip()`
- Visual disabled state via `opacity: 0.3` + `disabled` prop on Pressable

### 7. [PASS] Filter toggle shows only Still Learning cards when active
- `filteredCards` (line 33) is a `useMemo` that filters out `'known'` cards when filter is `'stillLearning'`
- Switching filter resets `currentIndex` to 0 and resets the flip
- Empty state handled: when all cards are known, shows message + "Show All Cards" button

### 8. [PASS] Manage screen shows all 100 cards with correct badges
- `FlatList` at line 88 uses `data={questions}` (all 100 cards, unfiltered)
- Each row shows `#{id}`, truncated question text (2 lines), and colored status badge
- Badge text: "Known" (green) or "Learning" (orange)

### 9. [PASS] Reset All Progress resets all cards to Still Learning after confirmation
- `handleReset` at line 21 uses `Alert.alert` with Cancel + destructive "Reset" buttons
- Reset calls `resetAll()` which persists an empty object `{}` to AsyncStorage
- `getStatus()` defaults to `'stillLearning'` when no entry exists (line 41 of hook)

### 10. [PASS] All status data persists after closing and reopening app
- `useCardStatus` hook loads from AsyncStorage on mount via `useEffect` (line 23)
- Every `setStatus` and `resetAll` call writes to AsyncStorage synchronously via `persist()`
- Data stored as JSON under key `"card_statuses"`

### 11. [PASS] App starts without errors and all 100 questions load
- All imports resolve correctly (verified via linter — zero errors)
- `data/questions.ts` exports exactly 100 items (verified via grep count)
- TypeScript types are consistent across all files
- Loading state shows `ActivityIndicator` while AsyncStorage reads

---

## Additional Findings

### 12. [WARN] Long question text may overflow the fixed-height card
- **File:** `app/(tabs)/index.tsx`, lines 174-184
- **Issue:** Card height is fixed at 340px. Several LEED questions are 3+ lines long (e.g., Q22, Q50, Q89). Combined with the QUESTION label, tap hint, and 24px padding, text can overflow the visible area.
- **Fix:** Wrap the question/answer text area in a `ScrollView` so long text is scrollable within the card.

### 13. [WARN] No error handling for corrupted AsyncStorage data
- **File:** `hooks/use-card-status.ts`, line 16
- **Issue:** `JSON.parse(raw)` will throw if stored data is somehow corrupted. This would crash the app on startup.
- **Fix:** Wrap `JSON.parse` in a try/catch block. On error, fall back to empty object `{}`.

### 14. [WARN] FlatList missing `extraData` prop for status updates
- **File:** `app/(tabs)/explore.tsx`, line 88
- **Issue:** `FlatList` relies on reference equality of `data` to decide when to re-render. Since `data={questions}` never changes, status updates may not trigger visual re-renders of individual rows in all cases.
- **Fix:** Add `extraData={knownCount}` to the FlatList so it knows to re-render when statuses change.

### 15. [PASS] Design tokens match SPEC.md
- Background: `#F5F5F5` — matches
- Card: white `#FFFFFF`, `borderRadius: 16`, shadow — matches
- Known green: `#4CAF50` — matches
- Still Learning orange: `#FF9800` — matches
- Question: 18px bold centered — matches
- Answer: 16px centered — matches
- Tab bar: white background, green active icon — matches

### 16. [PASS] Code quality and structure
- Clean separation: data (`questions.ts`), logic (`use-card-status.ts`), UI (`index.tsx`, `explore.tsx`)
- No duplicated logic — both screens share the same hook
- `useFocusEffect` keeps tabs in sync without shared context
- Proper use of `useCallback` and `useMemo` for performance
- TypeScript types are correct and consistent

### 17. [PASS] React Native best practices
- `SafeAreaView` used on both screens to avoid notch/status bar overlap
- `FlatList` used instead of `ScrollView` for the 100-item list (virtualized rendering)
- `react-native-reanimated` animations run on native UI thread
- No inline anonymous functions in performance-critical paths (renderItem is memoized)

### 18. [PASS] Navigation and tab setup
- Two tabs: "Study" (book icon) and "Manage" (list icon) — matches SPEC
- Light theme forced in root layout — matches SPEC constraint "No dark mode"
- No unused routes (modal route still in `_layout.tsx` but harmless)

---

## Summary

| Category        | PASS | FAIL | WARN |
|----------------|------|------|------|
| Acceptance (11) | 11   | 0    | 0    |
| Additional (7)  | 4    | 0    | 3    |
| **Total (18)**  | **15** | **0** | **3** |

All 11 acceptance criteria pass. Three warnings identified — all are edge-case robustness issues, not functional failures. All three have been fixed.

---

## Fixes Applied

### Fix for #12: Long question text overflow
- **Files changed:** `app/(tabs)/index.tsx`
- **What:** Wrapped question and answer text inside `ScrollView` components within the card faces. Added `cardScroll` and `cardScrollContent` styles. Changed card padding from uniform `24` to `paddingTop: 36, paddingBottom: 36, paddingHorizontal: 24` to give label and hint space.
- **Why:** Long LEED questions (e.g., Q22, Q50, Q89) could overflow the 340px card height. Now users can scroll within the card if text is long.

### Fix for #13: AsyncStorage JSON.parse error handling
- **Files changed:** `hooks/use-card-status.ts`
- **What:** Wrapped `JSON.parse(raw)` in a try/catch block. On parse failure, falls back to empty object `{}`.
- **Why:** Corrupted storage data would crash the app on startup. Now it gracefully resets.

### Fix for #14: FlatList missing extraData
- **Files changed:** `app/(tabs)/explore.tsx`
- **What:** Added `extraData={knownCount}` to the `FlatList` component.
- **Why:** Ensures FlatList re-renders all visible rows when card statuses change, even though `data={questions}` is a static reference.
