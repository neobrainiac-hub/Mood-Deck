# Mood Deck — Release candidate checklist

This checklist separates repository preparation from the final device testing and publishing steps. A checked static audit is not a substitute for a real browser/device review.

## Before pushing to GitHub

- [ ] Review the README, [Privacy & data](privacy.html), [frontend audit](FRONTEND-AUDIT-2026-12-03.md) and [licensing status](LICENSING.md).
- [ ] Confirm the repository name, owner, description and visibility.
- [ ] Decide whether the repository should be public for community review.
- [ ] Decide whether to add an open-source license. No license is included yet.
- [ ] Commit the contents of the `mood-deck/` project folder to the repository root (not an extra nested wrapper folder).
- [ ] Confirm the exact files being committed. Do not commit ZIP archives, exported personal records, Gallery media, browser profiles, `.env` files or credentials.
- [ ] Keep the GitHub issue forms enabled so reviewers can submit feedback and bug reports.
- [ ] Consider enabling GitHub Discussions if you want open-ended conversations in addition to structured reviews.
- [ ] Choose the GitHub Pages publishing source after confirming the repository's default branch and root directory (typically **Deploy from a branch → main → /(root)** for this static project).

## Manual review on desktop and mobile

- [ ] First visit: onboarding, profile creation, welcome screen and dashboard navigation.
- [ ] Mood check-in: select a mood, choose intensity/triggers, save, refresh and confirm persistence.
- [ ] Journal: save, edit/delete where available, revisit an older moment and refresh.
- [ ] Insights and Wellbeing: add sample entries and confirm the summaries remain descriptive, not diagnostic.
- [ ] Daily Encouragement: change the mood selector, save a verse/encouragement and open it in The Word.
- [ ] Words I Needed: filter, expand, share and remove saved items.
- [ ] Elo: test the offline reflection flow and confirm its prototype status is clear.
- [ ] Mood Play: test each game/reset and close its panel.
- [ ] The Word: open an uncached chapter online, open a cached chapter offline if possible, bookmark a verse and test text sizing/read-aloud.
- [ ] 365-day plan: open a day, mark it complete, refresh and confirm progress.
- [ ] The Sound: play/pause/stop each ambient track, favourite/unfavourite and test browser speech. Try Spotify only if you use it.
- [ ] Ripple Room: test all four modes, touch/drag interaction, optional sound, save/revisit/delete and reduced-motion behaviour.
- [ ] Gallery: add a non-sensitive test photo/video, preview, close and delete it.
- [ ] Community: save/edit/delete a private note and confirm the page does not imply it was published.
- [ ] Personal Space: test appearance/reading preferences, export and Start Fresh. Confirm the data described as retained really remains.
- [ ] Keyboard: tab through controls and confirm visible focus; activate the skip link.
- [ ] Check browser console and network failures where possible.

## After the repository is pushed

- [ ] Open the GitHub Pages URL on desktop and mobile.
- [ ] Confirm all page routes, assets, fonts, audio and the custom 404 page load from the deployed project path.
- [ ] Confirm the Bible API and optional Spotify embed behave as documented.
- [ ] Open the repository Issues tab and verify the three issue forms appear.
- [ ] Share the preview URL and ask reviewers to use fictional/sample content.
- [ ] Collect feedback for a defined review window before prioritising changes.

## Release boundary

Do not describe this preview as having secure accounts, cloud sync, live Elo AI, a live public Community, a complete offline Bible corpus, or licensed built-in gospel recordings. Those remain future work.
