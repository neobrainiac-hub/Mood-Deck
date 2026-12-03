# Mood Deck

**Feel. Understand. Become.**

Mood Deck is a personal space for emotional check-ins, reflection, Scripture, gentle wellbeing practices and moments of calm. This repository is an early **frontend preview** built with HTML, CSS and vanilla JavaScript.

> Mood Deck is being shared for exploration and community feedback. It is not yet a fully connected service: profiles and personal records stay in the current browser, Elo is an offline reflection prototype, and Community is not a live multi-user network.

## Explore the preview

- **Home & Check-in** — explore 26 moods, record intensity, triggers and notes.
- **Journal & Insights** — keep private reflections, revisit earlier moments and notice descriptive patterns.
- **Wellbeing** — record sleep, hydration, movement, stress, energy and optional daily habits. This is not a medical assessment.
- **Daily Encouragement** — explore a date-stable KJV verse, mood-based encouragement and original Mood Deck thoughts.
- **Words I Needed** — save, filter, revisit, share or remove verses and reflections.
- **Elo** — try guided, offline reflection prompts. It is not a live AI assistant or a substitute for professional support.
- **Mood Play** — try mindful mini-experiences and gentle resets.
- **The Word** — browse all 66 KJV books, navigate chapters, bookmark passages and use browser read-aloud.
- **365-day Bible plan** — follow a sequential plan that allocates all 1,189 chapters across 365 days.
- **The Sound** — listen to three included ambient soundscapes, use device speech for Psalm 23:1 or optionally load an official Spotify embed.
- **Ripple Room** — explore a WebGL-rendered sanctuary and interactive water surface, choose one of four reflection modes, and save private reflections.
- **The Gallery** — save photos and videos in browser-local IndexedDB.
- **Community** — write private local notes. Member discovery, publishing, friend requests and messaging are not connected.

## Run locally

No package manager, framework or build step is required.

1. Download or clone this repository.
2. Open the project folder in VS Code or another editor.
3. Start a local server, such as VS Code Live Server or:

   ```bash
   python -m http.server 8000
   ```

4. Visit `http://localhost:8000` in your browser.

Use a local server rather than opening `index.html` with `file://`, because the Bible reader and reading plan use `fetch()`.

## Data and privacy

- Mood entries, journal notes, wellbeing records, profile details, preferences, saved words, bookmarks, reading progress, private Community notes, Ripple Room reflections and Sound preferences are stored in browser local storage.
- Gallery photos and videos are stored in IndexedDB in the current browser profile.
- This preview has no account system, cloud backup, server-side storage or cross-device sync. Browser data is not encrypted by Mood Deck; avoid using it on a shared device for sensitive information.
- The Word requests uncached KJV chapters from `api.getbible.net` and caches successfully opened chapters locally.
- Google Fonts is used for typography. Spotify is contacted when users follow Spotify links or load an embed; a previously saved embed may be restored automatically on a later visit.
- No analytics or advertising scripts are included in this project build.
- Personal Space includes an export of supported reflection records and a **Start Fresh** action. Start Fresh clears the personal records listed in the app's confirmation but keeps the local profile, appearance preferences, cached Bible chapters and Gallery media. Use your browser's site-data controls to clear all Mood Deck data.

Read [Privacy & data](privacy.html) for the user-facing explanation. See [GITHUB-SETUP.md](GITHUB-SETUP.md) for the publishing steps.

## Current limitations

| Experience | Current preview boundary |
|---|---|
| Elo | Offline scripted reflection prototype; secure AI integration is not connected. |
| Community | Private local notes only; no real accounts, public feed, member discovery or messaging. |
| Profile | Local profile, not secure authentication. |
| Ripple Room | Shader-rendered, 3D-inspired scene with a 2D fallback; not a navigable 3D world. |
| The Word | KJV chapter data is loaded online the first time a chapter is opened; cached chapters remain on that device. The full Bible corpus is not bundled offline. |
| The Sound | Three included ambient soundscapes and browser-generated speech; no licensed built-in gospel catalogue or studio narration. |
| Cloud features | Supabase/backend is not connected; no sync or server recovery. |

See [the frontend audit](FRONTEND-AUDIT-2026-12-03.md) for the detailed feature status and verification notes.

## Help review Mood Deck

We want honest feedback before the next development phase. Try the preview on your phone and desktop, then tell us:

- What worked well?
- What felt confusing or unfinished?
- Which feature felt most meaningful?
- What should be improved first?

Open the repository’s **Issues** tab and choose the **Community review**, **Bug report** or **Feature idea** form. See [FEEDBACK.md](FEEDBACK.md) for a suggested testing path.

Please do not post private reflections, mood histories, health information, personal photos or other identifying information in public issues.

## Project structure

```text
mood-deck/
├── index.html
├── privacy.html
├── pages/                 # Bible, reading plan, Sound, Ripple Room, Community
├── scripts/               # Vanilla JavaScript experiences
├── styles/                # Shared and feature-specific styles
├── assets/                # Brand mark, avatar and audio assets
├── data/                  # Static reading-plan data
├── backend/               # Supabase schema groundwork only; not connected
└── .github/               # Community issue forms and PR template
```

## Development checks

The project has no automated test runner yet. Before a review build, check JavaScript syntax, HTML structure, CSS parsing, local asset paths, the 365-day reading plan and ZIP integrity. A manual browser and device regression pass is still required before calling the preview fully tested.

## Credit and licensing

Created by **Neobrainiac**. The repository currently has no open-source license; see [LICENSING.md](LICENSING.md) before reusing or redistributing code or assets. The KJV data endpoint, Google Fonts and Spotify embeds are external services and remain subject to their own terms.
