# Dikshant Raj - Portfolio

A beautiful, dynamic, glassmorphic portfolio built with HTML, CSS, and Vanilla JavaScript.

## Features
- **Dynamic Content:** All projects, skills, education, and experience sections are rendered via JavaScript from the `script.js` data arrays. You can easily update your portfolio by just editing `script.js`.
- **Glassmorphism Design:** Beautiful dark premium theme with blurred cards and animated glowing orbs in the background.
- **Scroll Animations:** Built-in `IntersectionObserver` smoothly fades items in as the user scrolls down the page.
- **Responsive Navigation:** Interactive navigation menu that tracks your current location on the page.

## How to Edit Content
All resume data is centrally located at the top of `script.js`.
To add a new project, simply add a new object to the `portfolioData.projects` array. No need to touch the HTML!

## Deployment Instructions

### Option 1: Vercel (Recommended, Easiest)
1. Push this folder to a GitHub repository.
2. Go to [Vercel](https://vercel.com/) and sign in with GitHub.
3. Click **Add New Project** and import your portfolio repository.
4. Since this is a vanilla HTML/CSS/JS project, Vercel will auto-detect everything. Just click **Deploy**.
5. Your portfolio is live!

### Option 2: GitHub Pages
1. Create a new repository on GitHub (e.g., `portfolio`).
2. Upload `index.html`, `style.css`, and `script.js` to the repository.
3. Go to your repository's **Settings** > **Pages**.
4. Under "Build and deployment", select the `main` branch and `/root` folder.
5. Save, and your portfolio will be visible at `https://[your-username].github.io/[repo-name]`.
