# Agent Persistent Memory

> **Every agent session MUST read this file first** (defined in `.agent/rules.md`).
> **Every agent session MUST update this file before ending.**

---

## 🔑 User Preferences
- **Language**: 繁體中文 preferred for casual conversation; code/commits in English.
- **Style**: Direct, no fluff. Get things done with high engineering rigor.

---

## 📋 Current Active Tasks
- None recorded.

---

## 🏗️ Architectural Context
- **Project**: learn-frontend-projects
- **Archetype**: web-spa (Web SPA / Frontend)
- **Features**: bot-pr-exempt
- **Layout**: React app in `frontend/`, Go API in `backend/`; the repository root has no `package.json`.
- **Default branch**: `master`. The generated tools assume `main`, so their base branch was changed here.
- **Deployment**: manual, `npm run deploy` in `frontend/`. No workflow publishes the site.
- **Git hooks**: not installed by `npm install`; run `node scripts/install-hooks.mjs` once per clone to enable them.

---

## ✅ Completed Decisions & Lessons Learned
- Initialized with Youchen two-tier scaffolding system.
- Left out `strict-linting`: a root `eslint.config.mjs` would replace the ESLint settings in `frontend/package.json` and needs packages that are not installed.
- Left out `chained-prs`: it forbids squash merges, which this repository uses.
- Left out release management: the frontend is a private package without releases.
- `pr_tool.py verify` expects SonarCloud and DeepSource results, so it cannot pass until those are set up for this repository.
