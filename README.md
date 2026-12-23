# PlacementAI — Career Studio
Source export based on Version 27, prepared for local development and GitHub.
This export covers civilian education, IT, engineering, science, pharmacy and general career preparation.

## Start locally (no account or API key)
Requirements: Node.js 22.13+ and npm. Node.js 24 LTS is recommended.
From this folder:
```sh
npm run preview:guest
```
Open http://127.0.0.1:4173 and select **Continue as guest**. No npm install is required for guest preview because the browser runtime assets are bundled. The local preview is loopback-only and offers original educational references, not cloud model inference. Student history is browser-local. No SMS messages, paid API calls or real account requests are sent by default.

## Project layout
- `public/` — HTML, CSS, UI modules, bundled browser libraries, original practice questions, academic classifier and paper library.
- `server/` — academic tutor, provider adapter, reference bank and authenticated profile API.
- `worker/`, `app/`, `vite.config.ts` — original Cloudflare Worker/Vinext deployment integration.
- `db/`, `drizzle/`, `firestore.rules` — schema, migrations and security rules.
- `scripts/test-*.mjs` — local automated checks. Example: `node scripts/test-learning-quality.mjs`.
- `scripts/local-preview.mjs` — standalone local guest development server.

## Features
Academic question analysis (text-based PDF/TXT), original quizzes, study roadmaps, flashcards, interview practice, resume skill matching, and a fictional student-directory demo. The paper library links to publisher archives; it does not include copies of every historical paper. The classifier is educational: 40/52 on one internal held-out benchmark and 28/32 in a separate developer-authored evaluation. These are not independent certification or guarantees.

## Configure your own deployment
This export intentionally contains no original deployment ID, Firebase project credentials, real student records, API keys, production database files, or repository history. The Firebase client configuration is empty and hosted-only sign-in is hidden in local preview. No paid services are enabled.
- Install the framework dependencies with `npm ci` and use a supported Node version.
- Use an authorized Firebase project for email/password, Google sign-in and Firestore. Configure the Web SDK values in `public/firebase-config.js`, apply the included Firestore rules, and authorize your own hostname.
- Phone authentication is test-only in the source and disabled by default. Do not turn on SMS billing unless separately authorized. Test phone authentication requires separate provider configuration and a fictional test number.
- The original Worker profile API relies on a trusted hosting platform supplying verified identity headers. Never expose it directly on a public server that accepts client-supplied identity headers. The included standalone preview deliberately strips identity headers and does not implement hosted account endpoints.
- Configure a new deployment's own identity, D1 binding and migrations. The hosting manifest is a template and must be assigned a valid deployment ID through the hosting platform before publishing.
- Optional inference credentials belong exclusively in secure runtime secrets, never public JavaScript or Git. No provider is required to use academic references in local preview. Community inference in the hosted adapter is opt-in, quota-limited and availability is not guaranteed. Service authorization and age eligibility must be confirmed before enabling an alternative provider.

## Test and version notes
Run:
```sh
node scripts/test-learning-quality.mjs
node scripts/test-unseen-academic.mjs
node scripts/test-paper-index.mjs
node scripts/test-profile.mjs
node scripts/test-sync-client.mjs
node scripts/test-tutor.mjs
node scripts/test-community.mjs
node scripts/test-native-community.mjs
```
Provider tests mock requests. Live cloud identity, cloud synchronization across devices and inference need separate deployment verification. The export excludes military-specific preparation material and original live service configuration; it is not a bit-for-bit copy of the hosted website. Bundled third-party libraries retain their accompanying license notices. Do not commit personal data or secrets.

## Advanced learning release (v26)

- **Grounded Study Assistant** ranks the original academic reference bank and authorized locally imported notes using term retrieval. It shows source passages and can request a validated cloud-selected study activity sequence from the best matching original reference, with explicit consent. The imported note text and raw question do not leave the device. This is a bounded retrieval-plus-generation workflow, not unrestricted document chat.
- **Voice Interview Lab** offers supported-browser speech recognition and local text-to-speech, with manual text entry and heuristic structure feedback. The browser may use its own recognition service after explicit consent. PlacementAI does not record audio; transcripts are temporary.
- **Adaptive Practice** recommends questions from the selected subject using a smoothed mastery estimate, a length-based difficulty proxy and new/missed-question priority. This is not a calibrated psychometric model.
- **Coding Assessment** grades six exercises with a bounded expression parser and deterministic tests. No arbitrary code execution or network access.
- **Model Evaluation** accepts authorized, independently prepared JSON label/text examples and displays accuracy, per-class precision, recall, F1 and confusion matrix; reports can be downloaded. Existing benchmarks are developer-run, not external certification.
- **Learning Operations** reports the current local profile's advanced practice metrics and fictional roster counts. It is not an authenticated multi-user administrator portal.

### Local deployment and CI
Node 24 is recommended. To open the sanitized civilian guest build:
```sh
npm run preview:guest
```
Open http://127.0.0.1:4173. No account, production database, cloud model or SMS credentials are used in this preview.

```sh
npm test
docker build -t placementai-guest .
docker run --rm -p 127.0.0.1:4173:4173 placementai-guest
```
The Docker image runs a non-root guest reference preview, not the hosted authentication/database service. GitHub Actions checks the academic test suites and builds this image when the workflow is committed to an authorized GitHub repository. A production migration requires a separately configured identity provider, database, HTTPS and verified inference endpoint if desired. Never commit credentials or production data. No paid API service is enabled by these changes.

### Verification improvements (v27)
The voice lab includes a read-only support/permission check; actual microphone recognition still requires an explicit user permission and a compatible browser. The model evaluation workspace accepts JSON or a quoted CSV with columns `text,label`. A third-party evaluator should supply the labeled data to establish external validation; developer test scores are not external certification.

The owner-only hosted operations endpoint checks the verified platform-provided identity and an explicitly configured server setting, `OPERATIONS_ADMIN_EMAIL`. It fails closed if not configured. It exposes only a bucketed seven-day count of reserved tutor requests, not student data, user hashes, or individual activity. A platform owner should authorize the setting and sign in to verify it. The local preview never trusts authentication headers.

The automated test suite now includes aggregate authorization, CSV parsing, and an HTTP smoke test of the sanitized guest application. The GitHub Actions workflow additionally builds and smoke-tests the Docker container on an authorized repository runner. Local host testing does not certify the container image or GitHub publication.
