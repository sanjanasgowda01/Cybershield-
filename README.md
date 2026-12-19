<!-- # CyberShield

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

Issues #1–#11 are in the repository. Use the task board and PR links above to present assignments, status, and each student's contribution. -->
#  CyberShield

**An Educational Account Safety and Recovery Platform**

CyberShield is an educational account-safety MVP designed to help people understand basic account security, assess their online safety habits, find account recovery guidance, and follow a practical recovery checklist.

The platform provides educational security recommendations and recovery support in a simple and user-friendly interface.

CyberShield does not scan accounts or devices and never asks users to share their passwords or verification codes.

## Product Idea and Inspiration

CyberShield takes broad problem inspiration from [NordProtect's Product Hunt listing](https://www.producthunt.com/products/nordprotect?launch=nordprotect), which describes identity-theft protection through alerts and recovery support.

Inspired by this problem area, CyberShield narrows the concept into an original, student-built educational platform focused on account safety awareness and recovery guidance.

The project does not copy NordProtect's interface, source code, or monitoring features.

##  Team and Contributions

The repository history records the following contributions:

**1. Sanjana S Gowda (`sanjanasgowda01`)**

- Developed the application shell and home page.
- Implemented the security assessment.
- Developed the account recovery guide and checklist.
- Created incident and privacy pages.
- Implemented Firebase sign-in and action-plan CRUD functionality.
- Developed the initial chatbot and vulnerability-feed implementation.
- Prepared the wireframe and project documentation.

**2. Brinda Poojari (`BrindaPoojari`)**

- Developed the dashboard and recommendation features.
- Worked on navigation and user interface improvements.
- Contributed to security and privacy improvements.
- Researched future cybersecurity threats.
- Integrated chatbot safety-guide content.
- Improved chatbot error handling.

Contribution reference: [Pull Request #14](https://github.com/sanjanasgowda01/Cybershield-/pull/14).

Both team members should understand the complete project implementation and be prepared to explain the features during the project presentation.

##  Features

**1. Interactive Security Assessment**

Helps users evaluate their basic account security habits through interactive questions and provides relevant recommendations.

**2. Account Recovery Guidance**

Provides educational guidance to help users understand the steps involved in recovering compromised accounts.

**3. Recovery Checklist**

Includes a seven-step checklist that allows users to track their recovery activities and monitor their progress.

**4. Safety Guides and Incident Information**

Provides cybersecurity safety guides and access to a public NIST National Vulnerability Database (NVD) feed.

**5. Privacy Recommendations**

Offers suggestions to help users improve their account privacy and security practices.

**6. Firebase Authentication and Action Plans**

Supports optional Firebase sign-in and private action-plan creation, updating, and deletion.

**7. AI Chatbot**

Provides an optional Gemini-powered chatbot for general account-safety guidance and educational support.

The assessment, recovery guidance, checklist, and recommendation content use local project data and shared React Context.

Firebase, the NIST vulnerability feed, and Gemini are additional integrations that require network access or configuration.

##  Technologies Used

- **Frontend:** React.js, Next.js
- **Styling:** CSS
- **Programming Language:** JavaScript
- **Authentication:** Firebase Authentication
- **Database:** Firebase Realtime Database
- **AI Integration:** Google Gemini
- **API Integration:** NIST National Vulnerability Database
- **Version Control:** Git and GitHub
- **Development Environment:** Visual Studio Code

##  Getting Started

Follow these steps to run CyberShield locally.

### Prerequisites

Make sure you have the following installed:

- Node.js version 20.9 or newer.
- npm (Node Package Manager).
- Visual Studio Code.
- Git.

### Installation

**Step 1: Clone the repository**

```bash
git clone https://github.com/sanjanasgowda01/Cybershield-.git
```

**Step 2: Open the project folder**

```bash
cd Cybershield-
```

**Step 3: Install dependencies**

```bash
npm install
```

**Step 4: Start the development server**

```bash
npm run dev
```

**Step 5: Open the application**

Visit the following address in your browser:

```text
http://localhost:3000
```

The core assessment and educational guidance features work without external service keys.

### Environment Configuration

To use the optional Firebase and Gemini features:

1. Create a copy of `.env.example`.
2. Rename the copied file to `.env.local`.
3. Add the required Firebase configuration.
4. Add the Gemini API key as `GOOGLE_API_KEY`.
5. Save the file and restart the development server.

**Security Note:** Never commit `.env.local` to GitHub or expose `GOOGLE_API_KEY` through a `NEXT_PUBLIC_` variable.

## 📂 Main Application Pages

- `/` – Home page.
- `/assessment` – Interactive security assessment.
- `/dashboard` – Dashboard and recommendations.
- `/recovery` – Account recovery guidance.
- `/checklist` – Seven-step recovery checklist.
- `/incidents` – Safety guides and NIST vulnerability feed.
- `/privacy` – Privacy recommendations.
- `/login` – Firebase authentication.
- `/account` – Personal action-plan management.
- `/chat` – Gemini-powered safety assistant.

## 🔌 Optional Integrations

**Firebase Integration**

Firebase Email/Password and Google authentication providers, along with Firebase Realtime Database, are required for the login and account-management features.

The `database.rules.json` file should be applied to ensure that each authenticated user can access only their own data under `users/{uid}/plans`.

**Gemini Chatbot Integration**

The `/api/chat` server route uses `GOOGLE_API_KEY` and LangChain with Gemini to provide general educational account-safety guidance.

**NIST Vulnerability Feed**

The `/api/vulnerabilities` server route retrieves publicly available CVE information from the NIST National Vulnerability Database.

These integrations provide general educational information. They do not inspect or scan users' personal accounts or devices.

## 🧪 Testing and Build

To check the project for linting issues, run:

```bash
npm run lint
```

To create a production build, run:

```bash
npm run build
```

## 📑 Project Deliverables

The following documents and resources are included in the project:

- **PRODUCT-ASSUMPTIONS.md** – Student-written product assumptions.
- **DESIGN-SYSTEM.md** – Application colors, typography, reusable components, and design guidelines.
- **WIREFRAME.svg** – Project wireframe in SVG format.
- **WIREFRAME.png** – Project wireframe in PNG format.
- **PROJECT-PLAN.md** – Project task board and development plan.
- **DEMO-SCRIPT.md** – Project demonstration flow.

Note: `PRODUCT-ASSUMPTIONS.md` is retained as student-authored content and should not be replaced with AI-generated text.

## 🔀 GitHub Workflow

The following pull requests document the team's development work:

- [PR #12](https://github.com/sanjanasgowda01/Cybershield-/pull/12) – Dashboard, navigation, and safety/privacy improvements.
- [PR #13](https://github.com/sanjanasgowda01/Cybershield-/pull/13) – Firebase authentication and action-plan CRUD.
- [PR #14](https://github.com/sanjanasgowda01/Cybershield-/pull/14) – Shared safety-guide content and chatbot safety/error handling.

All three pull requests have been merged.

Issues #1–#11 are available in the repository to review the project's tasks and development progress.

## Security and Privacy

CyberShield follows basic safety and privacy principles:

- Never requests user passwords.
- Never requests OTPs or verification codes.
- Does not scan personal accounts or devices.
- Provides educational account-safety recommendations.
- Uses Firebase authentication for optional account access.
- Keeps personal action plans associated with authenticated users.

##  Future Enhancements

- Expand cybersecurity awareness and educational resources.
- Improve personalized security recommendations.
- Add more account recovery scenarios.
- Improve chatbot responses and guidance.
- Enhance the dashboard with additional progress insights.
- Expand privacy and account-safety learning resources.

## Project Objective

The main objective of CyberShield is to make cybersecurity awareness and account recovery guidance easier to understand and accessible to everyone.

Through interactive assessments, educational resources, practical checklists, and AI-powered guidance, CyberShield aims to encourage safer online habits and help users understand how to respond to common account-security problems.

---

**Developed as a student project by Sanjana S Gowda and Brinda Poojari.**

*CyberShield – Learn. Protect. Recover.*