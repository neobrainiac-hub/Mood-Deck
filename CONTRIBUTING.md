# Contributing to Mood Deck

Thank you for taking the time to review Mood Deck.

## Ways to help

- Try the preview on a desktop and a phone.
- Report reproducible bugs using the Bug report issue form.
- Share product feedback using the Community review form.
- Suggest improvements using the Feature idea form.

## Before opening an issue

- Check whether the issue has already been reported.
- Include the page or feature, what you expected, what happened and your browser/device.
- Keep reports respectful and specific.
- Never post private journal entries, mood histories, health information, passwords, account details or screenshots containing personal information.

## Development setup

Mood Deck is a static HTML, CSS and vanilla JavaScript project. There is no package manager or build step.

1. Clone or download the repository.
2. Open the project folder in your editor.
3. Start a local static server (for example, VS Code Live Server or `python -m http.server`).
4. Open `index.html` through the local server. Do not rely on `file://` for features that use `fetch()`.

## Code expectations

- Keep the project framework-free unless the maintainer approves a change in direction.
- Preserve existing local-storage keys unless a migration is explicitly planned.
- Keep privacy boundaries honest: local-only features must not be described as cloud or multi-user features.
- Make controls keyboard accessible and provide visible focus states.
- Respect reduced-motion preferences.
- Do not add analytics, advertising, external SDKs or new data collection without explicit product and privacy review.
- Do not commit secrets, `.env` files, user data, exported journals, personal media or local ZIP archives.

## Scope of this preview

The current public preview is frontend-only. Do not submit changes that imply secure accounts, live AI, cloud sync or real community publishing are available until the backend and safeguarding design have been reviewed.
