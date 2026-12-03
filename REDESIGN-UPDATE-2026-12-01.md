# Mood Deck — Dashboard & Personal Space Redesign

## What changed

- Reworked the Home dashboard into a modular, card-based experience with a personalized greeting, daily check-in hero, gentle reminder, emotional snapshot, daily words, quick destinations, recent check-ins and saved thought.
- Rebuilt Personal Space as a profile and preferences centre with a profile identity card, structured profile form, reading comfort controls, live reading preview, appearance choices, saved words and data actions.
- Replaced the old theme dropdown with Light / Dark / System visual choices.
- Added a shared theme system used by the main app and standalone experiences.
- Expanded text scaling so the four reading sizes affect existing pixel-based typography as well as rem-based typography. Extra Large is now a substantial increase.
- Applied reading font, line spacing, contrast and reduced-motion preferences across the app and standalone pages.
- Moved the preference bootstrap into each page head to apply the saved theme before the page is painted.
- Improved the mobile bottom navigation link styling.

## Preserved

- Existing mood check-ins, journal, insights, Elo prototype, games, wellbeing records, daily words, saved words, Bible, reading plan, music, Ripple Room, Community and Gallery.
- Existing local storage keys and the official Mood Deck logo asset.

## Current limitations

- The profile, preferences and personal records remain local to the browser/device. Supabase authentication and cloud sync are not part of this UI redesign.
- A full interactive browser regression test could not be completed in this environment. The project passed JavaScript syntax checks, HTML duplicate-ID checks, CSS parsing checks and asset/link checks.
