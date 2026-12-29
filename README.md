# Unbound Language Studio v0.2

Prepared for Ashley May · 29 December 2026

A no-build static learning starter for World Languages & Scriptorium. This is a separate preview package, not an update applied to the live Unbound Library. No deployment, publishing, original saved-file replacement or repository changes were performed.

## Start locally

Extract the ZIP into a new folder. Open `index.html` for local-file practice. All application CSS, JavaScript, sample lessons and resource records are embedded in that file. PWA installation and service-worker caching do not work from a `file:` URL.

For a local desktop preview, run this inside the extracted folder:

```sh
python -m http.server 8000
```

Open http://localhost:8000/ . On a phone, `localhost` means the phone itself, not your computer; a normal computer LAN HTTP address is not equivalent to HTTPS for PWA features. Use an HTTPS preview host for phone installation testing.

The runtime files are `index.html`, `manifest.json`, `sw.js` and the two PNG icons in `icons/`. Keep the directory structure. The JSON and CSV resource tables are editable/exportable source copies; the app uses its embedded copy and has a JSON export button. Updating the standalone JSON alone will not update the embedded app database.

## Included

- Eight stations: writing, flashcards, sentence builder, exit ticket, conversation, resources, custom cards, Save Bank.
- Seven separate starter language decks: Spanish, French, Japanese, Mandarin Chinese, Korean, Arabic and Hebrew; plus personal custom cards.
- Writing with pen pressure where supported, finger/mouse input, a pen-only filter, active-pointer ownership, dot strokes, undo, optional guide, normalized draft storage and resize redraw.
- Guide-overlap feedback and a simple 1–60 day writing review schedule. Attempts below 75% overlap get a one-day interval; higher-overlap attempts increase the interval. This is a practice heuristic, not validated SRS, stroke-order grading, handwriting recognition or a proficiency assessment.
- Flashcard progress, sentence completion and best quiz scores. XP is derived from unique learned cards, completed builders, best quiz scores and unique writing items with at least 60% best guide overlap. Repeat checks or repeated backup imports do not add duplicate XP.
- Spanish/French/Japanese example sentence builders, two-question quizzes and three short scripted roleplays each. Other languages explicitly show that these stations have no sample activity yet.
- Optional browser speech output and opt-in dictation. A transcript is never labelled a pronunciation score. No microphone recording is stored by this app.
- A custom Unicode card form with direction, language tag, reading hint and voice locale. Exact script coverage depends on installed fonts; this package does not bundle world-script fonts.
- 36 resource records with language and coverage filters, original descriptions, free-access boundaries, review dates and follow-up status. Thirty appear by default with All languages selected; six leads are hidden until the learner includes resources requiring follow-up. Some providers have more than one record for distinct tracks.
- Local progress and custom cards, current writing drafts and latest scenario transcripts; JSON backup export; validated, non-destructive merge import; print styles; standalone PWA manifest and scoped caching.

## Resource classification

“Structured course” describes an organized course or a course archive; it is not a promise of fluency, completeness, certification or a particular CEFR level. “Partial / intro / practice” covers short courses or skill practice. “Reference / script / catalogue” covers lookup and discovery resources.

Mixed paid/free providers are described as such. Talk To Me In Korean's main curriculum is not treated as a free course. SpanishDictionary's full free-access boundary is marked for follow-up. TV5MONDE is classified as practice rather than a guaranteed complete A1–B2 curriculum. Course counts from pasted descriptions are not treated as permanently reliable facts. Language Transfer's introductions and longer courses are distinguished; its Japanese and BSL work is not represented as completed courses.

Resource links open externally. No external lessons, audio, dictionary content, charts or third-party character datasets are redistributed. “Free to access” does not grant a blanket reuse license. Rights have not been audited item by item. FirstVoices materials remain subject to community-controlled access. Details are in `resources.json` and `resources.csv`.

## Backups and privacy

There is no cloud account, telemetry, paid service or AI connection. The app makes no external course requests automatically. Opening a resource contacts that external website. Dictation, if supported and explicitly started, may send audio to the browser vendor's speech provider; read your browser's terms. Speech output uses available device voices, which may depend on network access.

The storage key is `unbound_language_studio_v2`. Earlier pasted starter keys are untouched. There is no automatic migration from those older formats; unsupported import versions are rejected rather than guessed. Export older apps' data before moving or integrating them. This package has not inspected or migrated production Unbound progress.

Imports merge cards and completion sets, retain the best quiz/overlap results, and keep existing writing drafts and conversations on conflicts. Import is not a whole-device synchronization service. A conflicting custom-card ID with different content is rejected. Imported XP values are not trusted; XP is recalculated. Files over 8 MB are rejected. Keep backups private if they contain personal conversation or custom-card content.

Storage failures show a warning while the session remains usable. Unreadable saved data is left untouched and automatic writes are blocked until reset; export the current session before recovery. Reset asks for confirmation and erases only this app's current data, not other applications or earlier starter keys.

## Preview upload and mobile installation

1. Use a new repository or preview branch. Keep the current Unbound site and repository unchanged.
2. Upload the extracted files and `icons/` directory, retaining paths. Do not upload the ZIP as the website. No package install or build command is required; a static host should serve this folder directly.
3. For an existing Cloudflare Workers project, retain its configuration until the actual project is inspected; its assets directory must point to the extracted static site folder. Do not replace production configuration with guessed settings. For Pages, choose the folder containing `index.html` as the static output.
4. Visit the HTTPS preview on the phone. Wait for “Core practice ready offline.” Close and reopen once, then test in airplane mode. External resources and some voices will still need internet.
5. Use the browser's install/add-to-home-screen option if available. On Safari this is generally under Share; Android browser menu wording varies. The Install app button appears only when the browser offers an install prompt. `standalone` requests an app window; it is not guaranteed immersive fullscreen and does not remove all operating-system UI.
6. Verify your device's fonts, pen identification, RTL appearance, voice availability, backups and offline reopen before deploying to a production path.

The service worker caches only its shell allowlist, never the full external learning sites. Its cache namespace includes the app path and its cleanup removes only that namespace. It does not call `skipWaiting`, so an update can wait until older controlled windows are closed. Increment the cache version and ship the HTML and worker together for updates.

## Test status

See `TEST-REPORT.md`. Twenty app-logic/cache checks and structural/syntax checks passed. The browser test suite is included but did not run because this environment lacks a working Chromium binary. Physical phone installation, real microphone and stylus behavior, visual layout and real browser offline reopens are unverified. Do not interpret the passing unit checks as browser certification.

## Deferred extensions

Hanzi Writer / KanjiVG stroke-order integration is not included. Those require script-appropriate datasets, licensing/attribution review and offline packaging; Hanzi data must not be assumed to teach Japanese variants or Hangul. The plain canvas does not validate stroke direction. A real AI tutor also needs a backend; `generateAssistantReply` is the adapter seam, with no API keys or unconfigured fetch endpoint. Learner profiles and cloud sync are not included.

A worldwide language catalogue, full lessons for every language, source-by-source license auditing and migration into existing Unbound navigation/search remain larger follow-on work.

## Source notes

Provider URLs and per-record verification notes are in the resource exports. Main implementation references checked on 29 December 2026:

- https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers
- https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition
- https://hanziwriter.org/docs.html — reviewed for future integration, not bundled
- https://firstvoices.atlassian.net/wiki/spaces/FIR1/pages/1705033/FirstVoices+Fact+Sheet — community access documentation
- https://www.languagetransfer.org/courses
- https://www.howtostudykorean.com/ and its store pages — free lessons versus paid supplements
- https://madinaharabic.com/free-content and its grammar page
- https://www.pealim.com/

The implementation combines the user's supplied activity content with a new app structure, validation and cache handling. Icons are original geometric book symbols. No claim of a blanket license over linked third-party content is made.
