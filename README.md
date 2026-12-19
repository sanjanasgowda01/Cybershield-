# CyberShield

CyberShield is an educational account-safety MVP. It helps people assess basic account habits, find recovery guidance, and follow a practical checklist. It does not scan accounts or devices and never asks for passwords or verification codes.

## Product idea and inspiration

CyberShield takes broad problem inspiration from [NordProtect's Product Hunt listing](https://www.producthunt.com/products/nordprotect?launch=nordprotect), which describes identity-theft protection with alerts and recovery support. CyberShield narrows that problem to an original, student-built educational guide; it does not copy NordProtect's interface, code, or monitoring features.

## Team and contributions

The repository history records these contributions:

- **Sanjana S Gowda (`sanjanasgowda01`)** — app shell, home page, security assessment, recovery guide and checklist, incident and privacy pages, Firebase sign-in and action-plan CRUD, initial chatbot and vulnerability-feed implementation, wireframe and project documentation.
- **Brinda Poojari (`BrindaPoojari`)** — dashboard and recommendations, navigation, security/privacy improvements, future-threat research, and chatbot safety-guide integration and error handling in [PR #14](https://github.com/sanjanasgowda01/Cybershield-/pull/14).

Both students should review this summary and be ready to explain the whole implementation during the presentation.

## Features

- Interactive security assessment and recommendations.
- Account-recovery guidance and a seven-step checklist.
- Safety guides and a public NIST vulnerability feed.
- Optional Firebase sign-in and private action-plan CRUD.
- Optional Gemini chatbot for general account-safety guidance.

The assessment, guidance, checklist, and recommendation content use local project data and shared React Context. Firebase, the NVD feed, and Gemini are additional integrations and require network access or configuration.

## Run locally

Requirements: Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. The core assessment and guidance flow works without external service keys. To try the optional account and chat features, copy `.env.example` to `.env.local`, configure Firebase and Gemini, and follow the setup notes below. Do not commit `.env.local` or expose `GOOGLE_API_KEY` in a `NEXT_PUBLIC_` variable.

```bash
npm run lint
npm run build
```

## Main pages

- `/` — home
- `/assessment` and `/dashboard` — assessment and recommendations
- `/recovery` and `/checklist` — account recovery steps
- `/incidents` — safety guides and NIST NVD feed
- `/privacy` — privacy recommendations
- `/login` and `/account` — optional Firebase authentication and personal action plans
- `/chat` — optional Gemini safety assistant

## Optional integrations

Firebase Email/Password and Google providers and Realtime Database are required for `/login` and `/account`. Apply `database.rules.json` so each signed-in user can access only `users/{uid}/plans`.

The server route `/api/chat` uses `GOOGLE_API_KEY` and LangChain with Gemini. The server route `/api/vulnerabilities` reads public CVE entries from NIST NVD. These integrations provide general educational content; they do not inspect a user's accounts or devices.

## Project deliverables

- [Student-written product assumptions](PRODUCT-ASSUMPTIONS.md) — content retained as student-authored; do not use AI-generated text in this document.
- [Design system](DESIGN-SYSTEM.md)
- [Wireframe SVG](WIREFRAME.svg) and [wireframe PNG](WIREFRAME.png)
- [Project task board](PROJECT-PLAN.md)
- [Demo run-of-show](DEMO-SCRIPT.md)

## GitHub workflow

- [PR #12](https://github.com/sanjanasgowda01/Cybershield-/pull/12) — dashboard, navigation, and safety/privacy work; merged.
- [PR #13](https://github.com/sanjanasgowda01/Cybershield-/pull/13) — Firebase authentication and action-plan CRUD; merged.
- [PR #14](https://github.com/sanjanasgowda01/Cybershield-/pull/14) — shared safety-guide content and chatbot safety/error handling; merged.

Issues #1–#11 are in the repository. Use the task board and PR links above to present assignments, status, and each student's contribution.
