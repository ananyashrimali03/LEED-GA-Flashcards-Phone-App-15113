# LEED GA Flashcard Study App

## What This App Does & Why I Chose It

As I'm preparing to take my LEED Green Associate certification and preparing for the same, I wanted a nice flashcard system to prepare the MCQs. The app is an interactive flashcard based LEED GA preperation app.

## Screens

### Study Screen (Home Tab)

This is the main study screen where you flip through flashcards one at a time. You can tap a card to flip it and reveal the answer, use arrow buttons to navigate between cards, mark cards as Known or Still Learning, and filter to only see cards you haven't mastered yet.

### Manage Screen (Second Tab)

This screen shows every flashcard from the LEED GA Question Bank 2025 deck in a scrollable list. Each card has a colored badge showing whether it's Known (green) or Still Learning (orange). At the top you can see your progress and there's a button to reset all progress.

## Demo video

Screen recording of the app running on a phone (Study and Manage tabs, flip, marking cards, persistence): [YouTube Shorts demo](https://youtube.com/shorts/7-48PmHGH6E?feature=share)

## Setup & Run Instructions

1. Clone the repository:
   ```bash
   git clone https://github.com/ananyashrimali03/LEED-GA-Flashcards-Phone-App-15113.git
   cd Carbon-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Expo development server:
   ```bash
   npx expo start
   ```

4. Run the app:
   - **Android phone**: Open the Expo Go app and scan the QR code shown in the terminal
   - **iPhone simulator**: Press `i` in the terminal (requires Xcode installed on a Mac)
   - **Android simulator**: Press `a` in the terminal (requires Android Studio)

   Make sure your phone and computer are on the same Wi-Fi network.

### Dependencies

- React Native with Expo SDK 54
- `expo-router` for file-based navigation
- `@react-native-async-storage/async-storage` for local data persistence
- `react-native-reanimated` for card flip animation

No API keys or backend services are required. All questions are bundled in the app.

## One Thing I Learned

In HW8, I realised the power of planning well. And so I wanted to be really clear and well planned for this task. After writing the spec, I asked AI to organize it and read it and then asked the agent to prepare a solid workflow plan to follow each step clearly and efficiently. I wanted to see if it can execute the plan in a single agent prompt and realized it did a really great job. I had to tweak very minor things such as adding options along with the questions on the card but nothing really to the app engineering part, agent handled it really well.

## Technical Notes

- The full question bank lives in `data/questions.ts` (LEED GA Question Bank 2025; regenerate from the PDF with `scripts/extract_leed_pdf.py` and `scripts/build_questions_from_extract.py`)
- Card progress (Known / Still Learning) is persisted via AsyncStorage and survives app restarts
- The card flip uses a Y-axis rotation animation built with `react-native-reanimated`
- The app uses a light-only theme with a consistent green (#4CAF50) and orange (#FF9800) color scheme
