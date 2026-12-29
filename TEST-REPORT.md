# Test report — Scriptorium & Language Studio v0.3

## Passed checks

36 named checks passed in Node.js:

- `checks/logic-check.cjs`: 16 practice regressions covering initialization, flashcard and builder XP, incomplete quiz handling, best-score accounting, resource filtering, backup validation and idempotent merge, safe text rendering, pointer ownership, pen filtering, cancellation, dot strokes, resize/undo data, guide-mask behavior, saved review times, scripted conversation and storage failure warnings.
- `checks/integration-check.cjs`: 14 integration checks covering original dataset counts; Coptic course/reader initialization; original Coptic storage key; dictionary lemma filtering and practice links; 121-path Atlas/sign/lesson initialization and DTD rejection; 155-entry directory filtering; dictionary global search; safe notebook saving; whole-site backup validation/preview/restore; unsafe module/field rejection; corrupt notebook protection; 543 unique inherited card IDs with no synthesized historical voices; stopping safely if a rollback snapshot cannot be created; and restoring prior values after a failed multi-room write.
- `checks/cache-check.cjs`: six mocked cache-lifecycle checks covering existing precache files, scoped cache cleanup, no interception of external/unrelated requests, shell responses without network, directory/query-string cache lookup and ignoring non-GET requests.

Additional structural validation passed on 61 HTML pages: 1,409 local link/asset references resolved; no duplicate HTML IDs; 22 application script syntax checks passed; JSON files parsed successfully. The original core language datasets, font files and licensing notices were compared byte for byte against the selected source archive files. Release archives were checked for corruption and exact reassembly.

The C4335 search deliberately returns both its own entry and the contrasting C4334 entry because the source collection cross-references them. These are two different grammatical records, not an erroneous duplicate.

## Test method and limits

The logic fixtures use a small DOM substitute and `@napi-rs/canvas`. They do not emulate real layout, fonts, screen readers, storage policies, XML parsing or service-worker execution. The cache tests use mocked APIs, not a browser cache. Passing these checks does not prove mobile installability or browser offline behavior.

The workspace previously had a Chromium launcher with no working binary. A browser download was unavailable and the cloud browser could not access workspace localhost. No successful real-browser test is claimed for this release. `checks/browser-check.cjs` is included as a reproducible practice-browser suite but was not executed here.

Still unverified: actual phone/PWA installation, portrait/landscape visual layout and overflow, physical pen pressure/palm behavior, browser font shaping for Coptic/cuneiform/RTL, keyboard and assistive technology behavior, browser speech permissions/services, successful TEI preview/alignment through DOMParser, print output, real airplane-mode reopening, Cloudflare deployment and live external source/map availability.

## Reproduction

The website itself has no development dependencies. For the logic checks, install `@napi-rs/canvas` in a separate development environment, then run:

```sh
node checks/logic-check.cjs
node checks/integration-check.cjs
node checks/cache-check.cjs
python checks/static-check.py
```

For browser checks, install Playwright and a working Chromium. Serve the assembled site root on port 8765 and run:

```sh
STUDIO_URL=http://127.0.0.1:8765/practice/ CHROMIUM_PATH=/path/to/chromium node checks/browser-check.cjs
```

The browser suite uses a temporary test context and test-only data. Review the restored Coptic/Atlas/Nile/Northern rooms manually in addition to that practice suite before publishing.

Source access and rights notes are inherited unless the modern directory explicitly records a prior check. This integration did not re-audit every external resource or reproduce any external course.
