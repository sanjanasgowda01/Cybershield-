# CyberShield Milestone Presentation Script

**Presenters:** Sanjana S Gowda and Brinda Poojari | **Target length:** 7–9 minutes, including the demo

## Presenter preparation

This script describes the implementation in the repository. Before presenting, verify the live services and the deployed link:

- The Vercel project currently has no production environment variables, and Vercel Authentication is enabled. The deployed URL may ask visitors to sign in.
- Production URL: [https://cybershield-sigma-blue.vercel.app](https://cybershield-sigma-blue.vercel.app). Confirm evaluator access before presenting.
- Add and verify the Firebase client variables in Vercel, enable Email/Password and Google providers, and apply `database.rules.json` to the Realtime Database before demonstrating live sign-in or saved plans.
- Add `GOOGLE_API_KEY` and `GEMINI_MODEL=gemini-3.8-flash` in Vercel before demonstrating live chatbot replies. The API route currently falls back to the retired `gemini-2.0-flash` model if no model is configured.
- Check that the NIST NVD feed loads. It returned HTTP 502 during the latest local check; if it is still unavailable, show its error state and explain the integration without claiming live results.
- Make the deployed link accessible to the evaluators, or use the local app for the demo. Never show or share passwords, one-time codes, recovery codes, API keys, or other secrets.
- Keep API keys in environment variables only. `.env.local` is for local development; use the placeholder names in `.env.example` as the setup guide and never commit secret values.

## 1. Introduction

**Sanjana:** Good morning, respected faculty members. We are Sanjana S Gowda and Brinda Poojari. Today we are presenting CyberShield, an educational account-safety and recovery application built with Next.js and React.

**Brinda:** CyberShield helps students and individuals understand safer online habits and find clear steps to take when they suspect an account has been compromised. It provides education and guidance; it does not scan devices or automatically detect account breaches.

## 2. Problem Statement

**Sanjana:** People use email, social media, and many other online services every day. When someone suspects an account has been hacked, it can be hard to know where to start. They may be unsure how to secure the account, review its settings, or recover access safely.

**Brinda:** CyberShield addresses that problem with a short security assessment, relevant recommendations, recovery guidance, and a checklist that helps users track the steps they choose to take.

## 3. Product Inspiration

**Sanjana:** Our product idea was inspired by NordProtect, which we found through its Product Hunt listing. We used it as a reference for the broader problem of helping people respond to identity and account-security risks.

**Brinda:** CyberShield is our own student-built implementation, interface, and educational MVP. We narrowed the idea to account-safety awareness and recovery guidance. We did not copy NordProtect's interface or code, and CyberShield does not claim to monitor identities or accounts.

## 4. Target Users and Assumptions

**Sanjana:** Our target users are students and individuals who regularly use online accounts, social media, email, and digital services. Our product assumptions document was written by us as students and is included in the repository.

**Brinda:** We assume that some users have limited cybersecurity knowledge and benefit from clear, practical instructions. The main use case is helping someone understand basic safety practices and follow guidance when they suspect an account has been compromised.

## 5. Core Features and MVP Scope

**Brinda:** The application includes:

- A security assessment and a dashboard with recommendations.
- Account-recovery guidance and a seven-step interactive checklist.
- Privacy recommendations and information about common incidents.
- A public NIST National Vulnerability Database feed.
- A Gemini chatbot implemented through a Next.js API route with LangChain.

**Sanjana:** I will explain the Firebase features: Email/Password and Google sign-in, protected account access, logout, and per-user action-plan create, read, update, and delete operations. Assessment questions, recovery guidance, recommendations, and safety-guide content use local project data. Personal action plans are stored under each signed-in user's ID in Firebase Realtime Database.

**Brinda:** The chatbot sends recent conversation history to the server route, which supplies CyberShield safety guidance to Gemini.

**Brinda:** Automatic hacking detection, antivirus scanning, automatic account recovery, and automatic changes to users' account settings are outside our scope. The vulnerability feed shows public records; it does not determine whether a user's device or account is affected.

## 6. Wireframe

**Sanjana:** Before development, we planned the main screens and navigation using a wireframe. The exported files, `WIREFRAME.svg` and `WIREFRAME.png`, are in the repository.

**Brinda:** The wireframe covers the homepage, assessment, dashboard, incident information, privacy recommendations, recovery guidance, chat, and sign-in. It helped us plan how users move between these screens before implementing the interface.

## 7. Design System

**Brinda:** We documented the visual design in `DESIGN-SYSTEM.md`. It describes the color roles, typography, buttons, cards, navigation, assessment controls, and recovery checklist.

**Sanjana:** Shared components such as the navigation, footer, cards, and progress indicators help keep the interface consistent. The app uses Tailwind CSS alongside its global CSS styles.

## 8. Technologies

**Sanjana:** The project uses Next.js App Router and React. It is a mixed JavaScript and TypeScript codebase: many pages and components use JavaScript, while authentication, account management, chat, and API routes include TypeScript.

**Brinda:** We use React Context for shared application state and authentication state. The NIST NVD is the public REST API, and the chatbot uses Gemini through LangChain. Git and GitHub support version control and team collaboration.

## 9. Next.js Architecture

**Sanjana:** The `app` directory contains the routes. For example, `app/page.jsx` is the homepage, `app/chat/page.tsx` is the chat page, and `app/incidents/page.jsx` shows incident information.

**Brinda:** The Next.js API routes are `app/api/chat/route.ts` for Gemini and `app/api/vulnerabilities/route.ts` for the NVD request. Reusable components are in `src/components`, shared contexts are in `src/context`, and project content is in `src/data`.

## 10. React Context

**Brinda:** React Context lets related components use shared state without passing the same props through every level of the component tree.

**Sanjana:** `CyberShieldContext` shares assessment and checklist state. `AuthContext` shares the Firebase user, loading status, configuration status, and logout action. Firebase is initialized in `src/lib/firebase.ts`. The account page redirects unsigned-in users to sign-in, and the Realtime Database rules restrict reads and writes to the matching authenticated user ID.

## 11. Data and External Services

**Sanjana:** Static project data supplies the assessment questions, recommendations, recovery guidance, and safety guides. It is not a substitute for the backend features.

**Sanjana:** Firebase Realtime Database stores each user's action plans separately under `users/{uid}/plans`. The application uses push/read/update/delete operations, and `database.rules.json` contains per-user access rules. We will only claim that this is working live after confirming the rules are applied in Firebase.

**Sanjana:** The NVD feed has loading, error, and empty states. The chatbot also handles missing configuration and failed responses. External services can be unavailable, so we show those states instead of presenting missing data as a successful result.

## 12. GitHub Workflow and Team Contributions

**Sanjana:** We tracked development with GitHub Issues #1–#11 and merged Pull Requests #12–#14. The repository's `PROJECT-PLAN.md` records the task split and outcomes; it is a tracked Markdown task board. The README explains how to install and run the app, and `.env.example` lists the environment variables needed for Firebase and Gemini. Our Git history shows meaningful commits from both team members.

**Sanjana:** I worked on the app shell and homepage, assessment, recovery guide and checklist, incident and privacy pages, Firebase sign-in and action-plan CRUD, initial chatbot and vulnerability-feed implementation, wireframe, and project documentation.

**Brinda:** I worked on the recommendations dashboard, navigation and interface improvements, security and privacy work, future-threat research, and chatbot safety-guide content and error handling. We have both contributed code and should both be ready to explain the complete application.

## 13. Live Demonstration

**Sanjana:** First, this is the CyberShield homepage. It introduces the product and links to the main features.

**Brinda:** Next, I will open the assessment and answer the questions using sample responses. The dashboard then displays recommendations based on those answers.

**Sanjana:** I will show the recovery guidance and checklist. Checking and unchecking items updates the progress, and the checklist can be reset. I will then show the privacy recommendations and incident information.

**Brinda:** If the NVD service is responding, I will show the public vulnerability records and explain that they do not scan a user's device. If it is unavailable, I will show the error state.

**Sanjana:** If Firebase is configured, I will demonstrate Email/Password sign-in and Google Sign-In with a test account. The account page is protected by an authentication check. I will create, read, edit, and delete a non-sensitive action plan, then log out. These plans are stored under the signed-in user's ID and protected by the Realtime Database rules.

**Brinda:** If Gemini is configured, we will ask the chatbot a general account-safety question and show the conversation history. The chat request goes through our Next.js API route, which calls Gemini through LangChain. We will not display credentials or personal secrets.

## 14. Learning Outcomes

**Brinda:** Through this project, we practiced building an application with Next.js and React, organizing reusable components, sharing state through Context, and separating page, data, and API code.

**Sanjana:** We also learned how authentication, per-user database rules, external APIs, environment variables, AI API routes, and GitHub collaboration fit into a full-stack application. Both of us can explain the features, data flow, and limitations.

## 15. Conclusion

**Sanjana:** To conclude, CyberShield makes account-safety education and recovery guidance easier to follow.

**Brinda:** It combines an assessment, recommendations, recovery steps, and full-stack integrations while being clear about what the product can and cannot do.

**Both:** Thank you.

## Final submission checks

- Test Firebase sign-in, Google sign-in, and all four action-plan operations with a test account.
- Confirm the deployed Realtime Database rules restrict access by user ID.
- Configure and test `GOOGLE_API_KEY` and `GEMINI_MODEL` in Vercel; update the chat route's fallback model before relying on the default.
- Check that the NVD feed returns results and that its error state remains usable.
- Make the Vercel production deployment accessible to evaluators, or confirm evaluator access.
- Both students should rehearse the full flow at desktop and mobile widths and be able to explain every feature.
