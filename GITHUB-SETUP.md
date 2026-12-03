# Publish the Mood Deck preview on GitHub

This guide is for the first public repository and GitHub Pages preview. It does not push or deploy anything automatically.

## 1. Create the repository

1. Sign in to GitHub and create a new repository under the account that will own Mood Deck.
2. Choose the repository name and description.
3. Set visibility to **Public** if the goal is to collect community reviews.
4. Enable **Issues**. Discussions are optional but useful for open-ended conversations.
5. Do not initialise with another README if you plan to upload this project as-is; avoid creating duplicate files.

## 2. Upload the project correctly

The release ZIP contains a `mood-deck/` folder. Upload or push the **contents inside that folder** to the repository root. The repository root should contain `index.html`, `README.md`, `pages/`, `scripts/`, `styles/`, `assets/`, `data/`, `.github/` and the supporting documentation.

Do not upload the ZIP archive itself, browser data, exported reflections, personal photos/videos, local backups, `.env` files or credentials.

## 3. Enable GitHub Pages

1. Open the repository's **Settings**.
2. Select **Pages** in the sidebar.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the default branch (usually `main`) and the `/ (root)` folder.
5. Save and wait for GitHub Pages to finish publishing.
6. Open the URL shown in the Pages settings on a phone and desktop.

The project uses relative local paths, which are suitable for a GitHub Pages project site under a repository path.

## 4. Confirm feedback collection

- Open **Issues** and confirm the Community review, Bug report and Feature idea forms appear.
- Consider enabling **Discussions** under repository settings if you want broader conversations.
- Review new feedback before sharing it further. Remind people not to post private reflections, mood histories, health details, personal photos or identifying information.

## 5. Before announcing the link

- Test the published URL, including all standalone pages, audio, local assets and the custom 404 page.
- Confirm the README clearly describes the frontend-only limitations.
- Decide whether to add an open-source license. No license is included in this preview.
- Share the site as a **frontend preview for feedback**, not as a fully connected product.
