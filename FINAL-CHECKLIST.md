# Tech Week Sprint Milestone 1 — submission checklist

Updated against the rubric provided by the team on 19 December 2026.

## Product thinking

- [x] CyberShield product concept and MVP are documented in `PRODUCT-ASSUMPTIONS.md`.
- [x] A Product Hunt reference product is recorded in `README.md`: NordProtect. The team should explain how CyberShield addresses a narrower educational use case and uses its own UI and implementation.
- [x] Target users, main use case, feature set, assumptions, MVP inclusions and exclusions are present in the student-authored assumptions document. Its wording is preserved; students must verify that the content is their own work.

## Design deliverables

- [x] `WIREFRAME.svg` and `WIREFRAME.png` show home, assessment, recovery, safety guides, chat, and sign-in screens, plus navigation flow and key interactions.
- [ ] Both students review and can explain the wireframe.
- [x] `DESIGN-SYSTEM.md` documents color roles, typography, and reusable components.

## Repository and planning

- [x] Next.js repository and `README.md` include product idea, reference product, features, setup, team, and contribution summary.
- [x] `PROJECT-PLAN.md` records issues, owners, priorities, expected outcomes, and statuses as a repository task board.
- [x] GitHub issues #1–#11 are closed.
- [x] Pull requests #12, #13, and #14 are merged.
- [x] Reviewed formatting-only changes to `AssessmentQuestion.jsx` and `RecoveryChecklist.jsx` in commit `4ee49d8`; no functional changes were introduced.
- [x] Git history contains meaningful commits by both Sanjana S Gowda and Brinda Poojari.

## MVP and verification

- [x] Next.js App Router pages, reusable components, React Context, and local project data support the core assessment/recovery flow.
- [x] Optional Firebase, NIST NVD, and Gemini integrations are documented separately from the core flow.
- [x] `npm test` passes (2 tests) on the latest merged `main` code.
- [x] `npm run lint` and `npm run build` pass after component formatting in commit `4ee49d8`.
- [x] CyberShield is deployed to Vercel at [cybershield-sigma-blue.vercel.app](https://cybershield-sigma-blue.vercel.app) from commit `4ee49d8`; Vercel Authentication protection is enabled.
- [x] Local route smoke check returned HTTP 200 for home, assessment, dashboard, recovery, checklist, safety guides, privacy, chat, login, and account.
- [ ] Both students complete a browser walkthrough at desktop and mobile widths.
- [ ] If demonstrating Firebase or Gemini, configure and verify those services before the presentation; otherwise demo the core local-data flow.
- [ ] NVD feed needs an external-network check before presenting it as live; the local server logged 502 responses during the earlier route smoke session.

## Presentation and submission

- [x] `DEMO-SCRIPT.md` provides a walkthrough outline.
- [ ] Both students prepare and present the final slides; presentation slides are not stored in this repository.
- [ ] Both students rehearse and can explain every implementation area.
- [ ] Open the presentation and app locally, perform the live demo, and submit the repository link to the evaluator before presenting.

## Source note

NordProtect's Product Hunt listing describes identity-theft protection, alerts, and recovery support: <https://www.producthunt.com/products/nordprotect?launch=nordprotect>.
