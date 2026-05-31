# Aakansha Maurya — Portfolio Website

## Quick Start (VS Code)

1. Open this folder in VS Code
2. Open the terminal (Ctrl + ` or View → Terminal)
3. Run:
   ```
   npm install
   node server.js
   ```
4. Open your browser at **http://localhost:3000**

---

## File Structure (what goes where)

```
portfolio/
├── server.js               ← Backend server (run this to start)
├── package.json            ← Node.js dependencies
├── data/
│   ├── projects.json       ← ✏️ ADD/EDIT projects here
│   └── casestudies.json    ← ✏️ ADD/EDIT case studies here
└── public/
    ├── index.html          ← Home page
    ├── about.html          ← About page
    ├── blog.html           ← Blog / Articles page
    ├── casestudy.html      ← Case Studies page
    ├── projects.html       ← Projects page
    ├── contact.html        ← Contact page
    ├── assets/
    │   └── aakansha.jpg    ← Your photo (already added)
    │   └── (add more images here for projects)
    ├── css/
    │   └── style.css       ← All styles (well-commented by section)
    └── js/
        ├── nav.js          ← Sidebar + mobile nav (edit social links here)
        └── main.js         ← Shared JS (animations, form, scroll)
```

---

## How to edit things

### Change your name, tagline, bio
→ Open any `.html` file and look for the `✏️ EDIT` comments

### Add a project
→ Open `data/projects.json`, copy an existing block, fill in your details.
→ To add a project image: put the image in `public/assets/`, then set `"image": "/assets/yourfile.jpg"` in the JSON.

### Add a case study
→ Open `data/casestudies.json`, copy an existing block, fill in your details.

### Add a Medium article
→ Just publish on Medium! Articles appear automatically on the Blog page (fetched from your RSS feed).

### Add a LinkedIn article
→ Open `blog.html`, find the `<!-- ✏️ LINKEDIN ARTICLE -->` comment, copy the card block, and paste your link + title.

### Change social links
→ Open `public/js/nav.js` and edit the `SOCIAL_LINKS` array at the top.

### Change your email address
→ Search for `aakansha.maurya@email.com` across all files and replace.

### Add a project image
→ Drop the file into `public/assets/` (e.g. `erp-cover.jpg`)
→ In `data/projects.json` set `"image": "/assets/erp-cover.jpg"`

### Change the colour theme
→ Open `public/css/style.css`, look at Section 1 (CSS Variables) at the top.
→ `--accent` is the gold colour. `--bg` is the background. Change those two and the whole site updates.

---

## Deploying (when ready)

**Option A — Vercel (easiest, free)**
1. Push this folder to GitHub
2. Go to vercel.com → Import project → select your repo
3. Vercel detects Node.js and deploys automatically

**Option B — Railway / Render**
Both support Node.js apps. Connect your GitHub repo and they'll run `node server.js` automatically.

---

## Medium RSS
Articles are fetched from `https://medium.com/feed/@aakansha.maurya57`.
If your Medium username changes, update `MEDIUM_USERNAME` in `server.js` line ~34.

