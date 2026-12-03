# Mood Deck — Frontend audit and update

**Working source:** `Mood-Deck-Date-Spacings-Fix.zip`  
**Update date:** 3 December 2026

## Changes made in this update

### Daily Encouragement
- Daily Verse uses a date-stable selection shared by date, with complete KJV verse text or a short passage and a reflection.
- The verse can be saved to Words I Needed or opened in The Word reader.
- Words for Your Mood can be explored manually across 14 feelings: hope, anxiety, fear, sadness, loneliness, frustration, anger, exhaustion, confusion, uncertainty, discouragement, peace, gratitude and happiness.
- Each mood reflection is paired with a KJV passage. Saved mood encouragement retains both the reflection and the scripture text/reference.
- Original Mood Deck quotes can be saved and shared.
- Words I Needed supports filtering by verse, mood encouragement and quote; expanded reading; share through the device share sheet/clipboard; and removal.

### Wellbeing and Insights
- Added six optional daily habit markers: hydration, movement, mindful pause, rest, connection and nourishment.
- Wellbeing logs retain sleep, water, movement, stress, energy, habits and an optional note.
- Insights compares same-day mood and wellbeing entries in descriptive stress bands. It explicitly avoids causal or diagnostic language.
- CSV/PDF export includes wellbeing habits, saved scripture references/text, revisit reflections, Ripple Room reflections and private Community notes.
- Start fresh now clears mood, journal, wellbeing, saved words, revisit reflections, Ripple Room reflections, private Community notes and garden records. Gallery media, profile and appearance preferences are kept separately and this is stated in the confirmation.

### Preferences and accessibility
- Corrected text-size scaling so root/rem text and fixed-pixel text scale consistently without compounding the root-size multiplier.
- Dark theme styling now also covers first-run authentication and splash/loading surfaces.
- High-contrast dark mode has explicit high-contrast text and border values.
- Reduced motion respects both the in-app preference and the operating system preference. Programmatic scrolling and Ripple Room animation honor the effective setting.
- Reading comfort preview remains live and uses the same global preference variables as the rest of the app.

### Ripple Room, Gallery and Community
- Ripple Room now renders a cinematic, WebGL-based architectural sanctuary with a reflective water surface and touch/drag ripples; a 2D fallback is retained for browsers without WebGL.
- Four reflection modes shift the scene accent and prompts; ocean ambience uses the existing local audio asset and only starts after the user enables it.
- Ripple Room saves reflections in a visible local library with revisit and delete actions.
- Reduced-motion mode stops continuous animation and redraws only when the user interacts.
- Gallery lightbox now has dialog semantics, initial focus, Escape-to-close, focus restoration and URL cleanup.
- Community no longer invents sample members or presents local interactions as public social activity. The current page saves private notes on this device with edit/delete actions. Real discovery, publishing, messaging and friend requests require secure accounts and a backend.

## Existing feature audit

| Feature | Current state | Important boundary |
|---|---|---|
| Mood check-in | 26 moods, intensity, triggers, notes, local persistence | Local browser storage |
| Journal | Local entries, history, calendar and revisit reflections | Local browser storage |
| Insights | Seven-day rhythm, emotion mix, recurring influences, wellbeing observations | Descriptive, not diagnostic |
| Wellbeing | Sleep, hydration, movement, stress, energy and six daily habits | Not medical advice or assessment |
| Daily Encouragement | Date-stable KJV verse, mood guidance, original quote, saved library | Curated KJV excerpts; not a full offline Bible corpus |
| Elo | Guided reflection replies | Offline scripted prototype, not a live AI model |
| Mood Play | Mood Match, Mindful Memory, Gratitude Garden, Zen Pause and breathing studio | Frontend interactions |
| The Word | 66-book KJV reader, chapter navigation, reference jump, bookmarks, read-aloud and cache | First-time chapter loads need internet |
| 365-day plan | 365 days; all 1,189 canonical chapters appear once | Sequential chapter allocation, not a thematic devotional |
| The Sound | Three original ambient audio files, generated tone/voice features, Spotify embeds | No licensed built-in gospel catalogue or recorded human narration |
| Ripple Room | WebGL-rendered architectural sanctuary, interactive water ripples, four modes, ocean ambience, saved reflections | Shader-rendered 3D-inspired scene (not a navigable 3D world); 2D fallback on unsupported browsers; reflections remain local |
| Gallery | IndexedDB photo/video storage, filters, preview and delete | Current browser/device only |
| Community | Private local notes, edit and delete; honest unavailable-state for social functions | No real member accounts or cross-device social features |
| Personal Space | Profile, appearance, reading comfort, local data actions | Profile is not secure authentication |

## Verification

- 11 JavaScript files passed `node --check`.
- 6 HTML files parsed; no duplicate IDs found.
- 10 CSS files parsed without syntax errors.
- Local script, stylesheet and media references were checked; no missing local references found.
- Bible metadata contains 66 books and 1,189 chapters.
- The 365-day schedule contains 365 days and exactly 1,189 unique chapter references, with no missing or extra chapters.
- A full interactive browser regression test was not completed: Chromium navigation was blocked by the execution environment. No claim of full browser testing is made.

## Still required before backend work

1. Complete the intended immersive 3D/WebGL direction for Ripple Room if that remains the approved visual target.
2. Decide the licensed/approved source for a built-in gospel music catalogue and recorded narration.
3. Decide whether Mood Deck will bundle a complete offline KJV corpus or continue with online chapter loading and local cache.
4. Replace Elo's offline reflection library with the approved secure AI service integration after backend design.
5. Build the real Community service: verified accounts, discovery, posts, friend requests, messaging, blocking/reporting, moderation and privacy controls.
6. Run full manual/browser regression testing on real desktop and mobile devices before frontend sign-off.


### Ripple Room 2.0 refinement — 3 December 2026
- Replaced the 2D-only canvas scene with a custom WebGL shader-rendered architectural sanctuary and reflective water surface.
- Added responsive touch/drag ripple interaction, four scene accent palettes, and a 2D fallback when WebGL is unavailable.
- Replaced the generated oscillator tone with the existing local ocean-wave audio asset; playback remains user-controlled.
- Retained local reflection saving, revisit/delete, and reduced-motion behavior.
- Boundary: this is a shader-rendered, 3D-inspired scene, not a navigable 3D world with free camera movement or a fully modeled environment.

## Release-candidate preparation — 3 December 2026

- Added a user-facing Privacy & data page and linked it from the app and standalone experience pages. It explains local browser storage, IndexedDB media, external services and the limits of the current preview.
- Expanded Start Fresh to also clear Bible bookmarks, reading-plan completion, Sound favourites, the saved Spotify embed URL, the legacy local community handle and the daily check-in reminder. It continues to retain the local profile, appearance preferences, cached Bible chapters and Gallery media; the confirmation text now matches this behaviour.
- Added keyboard skip links, shared visible focus styling and explicit accessible names for text fields that previously relied on placeholders.
- Added page descriptions, social metadata and the Mood Deck SVG favicon; added a GitHub Pages 404 page and `.nojekyll`.
- Added GitHub issue forms for community reviews, bug reports and feature ideas, plus contribution, security, feedback and release-checklist documentation.
- Reworked the README for public preview visitors and added a changelog, `.gitignore` and licensing-status note. No open-source license has been selected or added.

### Release-candidate static verification

- All 8 HTML documents (main app, five experience pages, privacy page and 404 page) parsed; no duplicate IDs were found.
- All local script, stylesheet, image, audio and page references were checked for missing files.
- All project JavaScript files passed `node --check`.
- All CSS files parsed without syntax errors.
- GitHub issue-form YAML files parsed successfully.
- The reading plan contains 365 days and 1,189 unique book/chapter pairs.
- A full interactive browser/device regression test is still outstanding. Browser navigation in this execution environment was blocked, so this update does not claim a completed visual or interaction test.
