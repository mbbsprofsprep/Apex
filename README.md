# APEX — My Mentor · Horizon

Integrated personal planner and study workspace. This branch does not replace MedPYQ or MBBS Profs Prep. Its authenticated data sources remain the original Firebase projects.

## Release checklist
- Horizon: goal/milestone/commitment hierarchy, deadline, priority, success criteria, reserved study minutes, list and horizontal roadmap, backup import/export, duplicate-resistant imports. Personal titles are excluded from AI context unless explicitly opted in.
- Study: current exam, syllabus weakness, PYQ frequency and days since practice contribute to a local priority estimate. Capacity-aware plan can run without Gemini and does not replace existing tasks. AI rebalancing archives prior plans, retains completed items, and asks before replacing open tasks.
- MedPYQ: original question ID, exam, stem, answer options and stored explanation; answer hidden until submitted. Incomplete or ambiguously keyed questions are skipped. Drill history is separate from commercial test scores, keyed by Apex user ID.
- User-specific Apex storage: `users/<uid>/apexMentor`, `users/<uid>/mentorHorizon/events`, and `users/<uid>/mentorDrills`. On initial sign-in, optionally copy the old shared `admin_private/apex_mentor` record without the config node. Source remains unmodified. Login requires existing verified admin email; the current MBBS rules also let authorized administrators access user records. This is **not** protection against the other verified administrators. Do not store sensitive personal data until a separately secured backend is deployed.
- API credentials: no new Gemini key written to Firebase. Existing browser BYOK is retained for compatibility; previously stored shared key is not removed automatically. Rotate the old key and deploy a server-side secret-backed authenticated AI endpoint before claiming production-grade key security.
- Separate MedPYQ credentials remain necessary under the existing separate Firebase Auth projects. Do not bypass MedPYQ Pro entitlement.
- Question bank cache scoped to both account identifiers with a one-hour freshness check. Protected question data is not cached by the PWA service worker (if installed).
- Firebase rules checked against MBBS Profs Prep's committed database.rules.json, **not** deployed/live rules.

## Migration and acceptance
1. Back up the original Horizon events via its Backup action. Keep old app and original shared Apex data intact.
2. Use a staging/preview hosting origin authorized in Firebase; never replace production before checking both Google/Firebase accounts. Sign into Apex with the account intended to own the migrated study data and accept the copy once. Then import the Horizon backup.
3. Import the same backup a second time; expect no duplicated events. Edit and complete a test event; verify from a second device; remove test event.
4. Open a real subject, sync both vaults. Run a MedPYQ drill. Verify original options and answer key, answer feedback only after submission, save history and reload. Test both authorized accounts and a signed-out account.
5. Check exam and lecture changes, timer restore, bookmarks, mistake bank, study logs, and AI plan history. Verify old and new accounts cannot accidentally overwrite each other's data using ordinary non-admin accounts; verify expected administrator access separately.
6. Confirm no personally identifying clinical data in the mentor. Test browser service worker and mobile layout.
7. Keep legacy database records and snapshot. Revert Git commit if needed. New data lives in separate paths and must be exported/merged before reverting any data migration.

## Not activated by this branch
A server-side Gemini proxy and secrets, scheduled true background notifications (requires push sender, FCM configuration and user consent), secure cross-project single sign-on and two-way commercial progress synchronization. No billing services enabled and no new recurring scheduled jobs created. The source-based static checks do not replace authenticated Firebase end-to-end tests.
