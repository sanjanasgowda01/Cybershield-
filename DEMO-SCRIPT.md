# CyberShield live-demo run-of-show

Target length: 90–120 seconds. Start the app with `npm run dev` and open `http://localhost:3000`. Use sample answers and non-sensitive text only. Never show API keys, passwords, one-time codes, or recovery codes.

1. **Problem and product reference (15 sec):** Explain that people need clear account-safety and recovery steps. Mention NordProtect as the Product Hunt reference and clarify that CyberShield is an original educational MVP, not an identity-monitoring service.
2. **Assessment flow (25 sec):** Start at Home, answer assessment questions, and show the results/recommendations dashboard.
3. **Recovery flow (20 sec):** Open recovery guidance and interact with the checklist. Show progress changing as items are completed.
4. **Guides and architecture (20 sec):** Show Safety Guides. Explain the App Router pages, reusable components, React Context, and local project data used by the core flow.
5. **Optional features (10 sec):** Show the chatbot only if Gemini is configured and verified; show sign-in/action plans only if Firebase is configured and verified. These are extensions, not prerequisites for the core demo.
6. **Team and GitHub (15 sec):** Each student explains their contribution and one other part of the implementation. Point to issues #1–#11 and merged PRs #12–#14.

Before presenting, both students should click through the core flow at desktop and mobile widths, verify the data resets or persists as expected, and rehearse the speaking order. If an optional service is unavailable, skip it and continue with the core local-data flow.
