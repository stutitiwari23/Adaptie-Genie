## About

Adapti-Genie is an adaptive learning platform that personalizes learning content and accessibility features for learners with diverse needs.

## Quick start

- Install (frontend):
	- `npm ci`
	- `npm run dev`

- Build (frontend):
	- `npm run build`

- Backend (Python):
	- `python -m venv .venv`
	- PowerShell activate: `.\.venv\Scripts\Activate.ps1`
	- `pip install -r ml_backend/requirements.txt`
	- `python ml_backend/app.py`

## Author

Stuti Tiwari — stutitiwari23 on GitHub & Renu Kumari Prajapati — renu-code123 on Github

---

## Features

- Personalized learning paths driven by configurable rules
- Accessibility-first components (contrast, TTS, focus management)
- Learner profile, dashboard, and progress analytics
- Small Python backend for lightweight model serving

## Local development

1. Install dependencies

```powershell
npm ci
```

2. Run the dev server

```powershell
npm run dev
```

3. Build for production

```powershell
npm run build
```

4. Serve the built app locally

```powershell
npm run preview
```

## Deploy

You can deploy the `dist/` output to any static host (Netlify, Vercel, GitHub Pages) and run the Python backend on a small VM or serverless function as required.
