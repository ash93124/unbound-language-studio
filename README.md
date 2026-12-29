# The Scriptorium & Language Studio — v0.3

Prepared for Ashley May. A separate GitHub-ready language site, using the original Scriptorium design as its main entrance. This package was assembled locally; no repository, Cloudflare project, live Unbound website or original saved archive was modified.

## Start here

Extract **both batches into the same folder**. The folder containing `index.html` is the website root. Read `UPLOAD-GUIDE.md` before uploading. There is no build step, paid API, application account or package install required to use the site.

Opening `index.html` directly supports most bundled learning tools. For the PWA, fonts and offline lifecycle, use a local server for desktop review, then an HTTPS preview for phone installation. External maps, source websites and browser speech services are separate online resources.

## Your preferred design

The homepage is the actual restored Scriptorium: the dark forest background, gold serif headings and parchment manuscript specimen are retained. Its eight Coptic lessons, 30-letter keyboard, manuscript reading table, glossary, vocabulary practice, TEI XML preview and notebook remain in place. A new room directory connects modern practice, the Atlas, Nile and Northern collections.

The other language rooms use a shared Scriptorium-themed frame, navigation and breadcrumbs. The modern practice page is restyled to match rather than replacing the Scriptorium with the earlier plain starter layout.

## Included material

| Area | Included |
| --- | --- |
| Coptic Scriptorium | Eight starter lessons, 30 letters, 26 glossary words, P. Berol. 11918 study reader, keyboard, freehand pad, TEI preview and notes |
| Coptic Word Collection | All 212 inherited entry groups with senses, spellings, source status, lexical IDs and reading caveats |
| Ancient Language Atlas | All 121 inherited language/script pathways, eight Sumerian study signs, six starter lessons, source directory and aligned-text laboratory |
| Nile Archive | All 18 classroom pages; eleven vocabulary tracks and seven community/regional orientations, plus the supplied comparison, manuscript and context pages |
| Northern Archives | Nine twelve-word vocabulary tracks, four rune keyboards, language history, normalized parallel reader, student notebook and the supplied context rooms |
| Shared directory | 155 study entries across collections; these are not 155 unique languages or complete courses |
| Practice studio | Seven original sample decks plus 28 inherited writing/vocabulary packs: 35 decks and 568 cards total before personal custom cards |
| Research discovery | 731 search records and a combined directory of 159 distinct source URLs, retaining inherited source notes |
| Study Desk | New research notebook, progress summaries across rooms, whole-site backup export and validated room-by-room restore |

The original modern directory of 36 records remains inside Practice, with its coverage labels and free-access follow-up filter. Six uncertain free-access leads remain hidden by default. The combined scholarly directory deduplicates by URL, retaining the first source record; the complete original source datasets remain in their rooms.

An orientation, dictionary reference, script index or undeciphered script is not presented as a complete teaching course. Inherited scholarly review dates and access caveats have not been replaced with claims of fresh verification. No new external course content was downloaded or copied in this integration.

## Writing connections

- A Coptic dictionary entry can open its exact headword in the pressure-sensitive writing studio.
- Selecting a Coptic alphabet letter updates a link to trace that letter.
- A Nile classroom’s selected vocabulary word can open its matching practice card.
- Northern language and rune selectors link to their corresponding writing decks.
- All original room tools remain available; their separate progress records are not silently merged or reset.

Coptic, cuneiform and runic fonts and their original license files are bundled. Unicode glyphs are modern font renderings, not manuscript facsimiles. Historical-language practice packs have no synthesized historical audio. Reading cues and guide-overlap scores are not claims of recovered pronunciation or correct stroke order.

## Progress and backups

The existing module keys are preserved:

- `unbound-scriptorium-v1`
- `unbound-atlas-v1`
- `unbound-coptic-collection-v1`
- `unbound-nile-archive-v01`
- `unbound-northern-v015`
- `unbound_language_studio_v2`

The new research notebook uses `unbound-language-desk-v1`. The Study Desk reads these records for summaries. Whole-site export includes the saved raw records for these seven rooms, including the practice app’s custom cards, writing drafts and latest conversations.

Whole-site import validates the backup, lists the rooms it would replace and requires an explicit Restore action and confirmation. It snapshots the current data under `unbound-language-restore-rollback-v1` before writing. Export that rollback snapshot from the same screen if needed. Rooms absent from an import are kept. This is a **replace-by-listed-room** operation; it is not the practice app’s merge importer. The practice Save Bank retains its own validated version-2 merge import.

The whole-site importer accepts whole-site backups from this edition. Existing individual room exports can still be retained as recovery files, but are not guessed into a new room format. Shared-backup size limit: 12 MB; practice-backup limit: 8 MB. Corrupt room data can be exported for manual recovery but is rejected by restore validation.

Browser storage belongs to the origin. A new domain, GitHub Pages site, Cloudflare preview or different device will not automatically see the old Unbound site’s notes. Existing same-origin data remains under its original keys. Export on the original site before changing domains; there is no cross-origin scraping, account sync or automatic migration from an unavailable browser.

## PWA and offline use

The root manifest starts at the Scriptorium homepage. The service worker prepares the bundled rooms, datasets, fonts and practice tools for offline use. Directory navigation and practice links with query strings are mapped to their cached pages. Cache cleanup is limited to this app’s own path namespace, preserving caches from other Unbound applications.

The static cache includes all runtime content, so it needs both upload batches. If any required file is missing, offline preparation can fail. Install/update readiness must still be checked in a real browser. Existing open v0.2 windows can keep the old worker active: close all Language Studio tabs/windows, then reopen while online. Do not clear browser storage as an update step.

External sources, live maps, map tiles, remote speech recognition and future AI services are not made offline by this package. PWA `standalone` display is not a guarantee that operating-system UI disappears. Dictation is optional and may contact the browser’s speech provider; text entry always remains available. There is no connected AI tutor or cloud service.

## Source restoration

The supplied Unbound v0.15 bundle contained the Scriptorium HTML but omitted its application scripts, dictionary/atlas datasets and styles. The complete v0.14 batches restore those dependencies. Their Coptic and Atlas data match the full v0.13 archive byte for byte; the newly supplied v0.11, v0.12 and v0.13 archives were compared as well. Newer v0.15 page/navigation additions and Nile search anchors were retained. The separate Nile v0.2 upload was compared; v0.15 differs mainly by integration links and stable anchors.

The Arcana-specific uploads were inspected only for context relevant to language navigation. Tarot content was not imported into the language site. Sacred-text study remains linked through Unbound rather than duplicating the whole religious library.

`SOURCE-PRESERVATION.json` lists selected source files, their original hashes and the final hashes. Core language datasets and font/license files remain intact. `LINK-MIGRATION.json` lists inherited links changed to local language destinations or back to the main Unbound website. Outbound links have not been proven live by this package.

Dictionary data keeps its existing CC BY-SA attribution and caveats. Manuscript data keeps the supplied attribution and edition-specific notes. The adapted practice collection points back to those sources; no blanket public-domain license is asserted. Full original licensing and research files remain alongside the data.

## Validation and limits

See `TEST-REPORT.md`. Thirty-six logic/integration/cache checks passed, plus structural checks on 61 HTML pages and 1,409 local link/asset references. No missing local targets or duplicate HTML IDs were found. Syntax and JSON checks passed.

These are Node fixtures/native-canvas and static checks, not real browser rendering. Actual phone installation, visual layout, assistive technology, hardware stylus pressure, speech, printing and browser offline reopens remain unverified. The workspace’s Chromium launcher was previously missing its executable, and this environment has no verified browser test result. The original successful-XML/TEI rendering paths are preserved but not newly validated against a real browser DOMParser.

Stroke-order animation, an AI grammar tutor, cloud sync and complete curricula for every language are not included. The website is ready for a review upload to the new language repository; review before publishing.
