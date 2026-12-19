# CyberShield

CyberShield is an educational account-safety app with a security assessment, recovery guidance, per-user action plans, a public NIST vulnerability feed, and an AI help chat. It does not scan accounts or devices and never needs passwords, one-time passcodes, or recovery codes.

## Requirements

- Node.js 20.9 or newer
- TypeScript 5 and Tailwind CSS 4 (installed with the project dependencies)
- A Firebase project with Email/Password and Google Authentication enabled, plus Realtime Database
- A Google AI Studio API key for Gemini chat

## Local setup

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env.local` and fill in the Firebase web app configuration and server-only `GOOGLE_API_KEY`.
3. In Firebase Console, enable Email/Password and Google providers under Authentication. Add your local and deployed domains to the authorized domains list.
4. Create a Realtime Database. Deploy the included per-user rules from **Realtime Database → Rules** or install Firebase CLI, select your project, and run `firebase deploy --only database`. Set the project's database URL in `NEXT_PUBLIC_FIREBASE_DATABASE_URL`.
5. Start the app with `npm run dev`, then open `http://localhost:3000`.

The Gemini key is read only by the server route at `/api/chat`; never prefix it with `NEXT_PUBLIC_`. Firebase web configuration is public client configuration. Realtime Database rules restrict access to each authenticated user's own `users/{uid}` path.

Tailwind CSS 4 is included through the Next.js PostCSS plugin and imported from `app/tailwind.css`; existing screens also retain their established component styles.

## Environment variables

See `.env.example`. Firebase values come from Firebase Console → Project settings → Your apps. Keep `.env.local` out of Git. `GEMINI_MODEL` optionally selects a supported Gemini model; the default is `gemini-3.8-flash`.

## Main routes

- `/` landing page
- `/assessment` security assessment
- `/dashboard` assessment results
- `/recovery` and `/checklist` recovery guidance
- `/incidents` safety guides and the live NIST NVD public feed
- `/privacy` privacy recommendations
- `/login` Email/Password and Google sign-in
- `/account` protected Firebase action-plan CRUD
- `/chat` Gemini assistant backed by LangChain in `/api/chat`

## Data and safety

Action plans are stored at `users/{uid}/plans/{planId}` in Firebase Realtime Database. Firebase Authentication state is shared through React Context. The database rules deny unauthenticated access and scope authenticated reads/writes to the matching user ID. Do not put secrets in plan titles or notes.

The NIST NVD feed is fetched server-side from its public CVE API at `/api/vulnerabilities` and has loading, error, and empty states. It is educational content and does not indicate that a user's accounts or devices are affected.

The chat sends recent user/assistant messages to the Next.js API route, which calls Gemini through LangChain. The model prompt limits it to general educational guidance. Avoid sending personal information; the chat is not a secure channel for account secrets.

## Deploy

Deploy the repository with Vercel or another Next.js host. Configure all variables from `.env.example` in the hosting provider, apply the Realtime Database rules, and add the deployment domain to Firebase Authentication's authorized domains. Keep `GOOGLE_API_KEY` server-only. Verify sign-in, plan CRUD, NVD loading, and chat on the deployed domain.

## Project documents and submission items

- `PRODUCT-ASSUMPTION.md` is the student-authored product assumptions document.
- `DESIGN-SYSTEM.md` records the current UI tokens and components.
- `WIREFRAME.svg` and `WIREFRAME.png` are exported low-fidelity wireframes for the home, assessment, recovery, safety guides, chat, and sign-in pages; the team should review them before submission.
- `DEMO-SCRIPT.md` provides a short walkthrough outline for the team to record.
- GitHub issue/PR evidence from both team members, the deployed URL, and the short demo still need to be supplied by the team; this repository cannot establish those external contributions or accounts.
