# Test report — Unbound Language Studio v0.2

29 December 2026

## Executed checks

`checks/logic-check.cjs` passed 16 checks using Node.js, a deliberately small DOM fixture and native canvas (`@napi-rs/canvas`). This tests application logic and drawing functions without claiming real browser behavior:

1. Initialization of all eight stations without syntax/runtime exceptions.
2. Flashcard progress and deterministic XP when toggled.
3. Sentence-builder completion awarded once.
4. Incomplete quiz rejection and best-score XP accounting.
5. Resource filters and hiding six follow-up leads by default.
6. Invalid versions, quiz/trace score ranges, locale tags and unsafe IDs rejected.
7. State round-trip and repeat merge import do not inflate XP.
8. Invalid file import leaves state unchanged.
9. Custom RTL fields and markup-like notes remain plain text.
10. Conflicting custom-card IDs reject imports without mutation.
11. Pen filtering, pointer ownership, cancellation and visible dot strokes.
12. Normalized drawing data survives resize and undo.
13. Guide mask excludes ruled guidelines; empty ink produces zero overlap.
14. Writing attempts save review times and avoid claims of stroke-order assessment.
15. Scripted roleplay responds without interpreting learner markup as HTML.
16. Storage write failure retains usable session state and shows a warning.

`checks/cache-check.cjs` passed four checks with mocked Service Worker lifecycle and cache APIs:

17. Installation enumerates the expected five cache entries (directory URL, index, manifest and two icons).
18. Activation removes only the current app path's older caches.
19. External and unrelated requests are not intercepted.
20. A cached shell response is returned without a network request.

Additional structural checks passed: unique DOM IDs; literal element-ID references resolve; resource URLs are HTTPS; manifest icons exist; zoom remains enabled; no unresolved source placeholder; application and service worker pass `node --check`.

## Browser and device limitations

The included `checks/studio-check.cjs` browser suite was attempted but did not execute: `/usr/bin/chromium` points to a missing executable. Installing Playwright Chromium failed with a network HTTP 403. The separate cloud browser could not reach the workspace's localhost preview. No browser test results, screenshots, real installability result or offline-browser result are claimed.

Still unverified: real responsive visual layout and mobile overflow; keyboard and screen-reader behavior in a browser; print layout; actual persistent storage across browser restarts; speech voice availability and dictation permission/error handling; real pen pressure/palm behavior; browser canvas font differences and RTL shaping; browser cache lifecycle and airplane-mode reopen; Android/iOS install UI; integration or regression against production Unbound.

The core should be reviewed on a phone using an HTTPS preview before production use. External providers were researched through web search and page extraction; not every linked course was completed or tested interactively. Follow-up records remain labelled.

## Reproduce

No test tools are needed to run the app itself. For the logic suite install `@napi-rs/canvas` in a development environment, then run `node checks/logic-check.cjs`. Run `node checks/cache-check.cjs` for cache logic.

For the browser suite install Playwright and a working Chromium, serve the app's parent folder on port 8765, and run:

```sh
STUDIO_URL=http://127.0.0.1:8765/unbound-language-studio/ CHROMIUM_PATH=/path/to/chromium node checks/studio-check.cjs
```

If serving the extracted folder directly, set STUDIO_URL to its root URL instead. The browser suite creates isolated test-only progress, exercises UI and imports, checks mobile width, then tests an offline reload and recovery states.
