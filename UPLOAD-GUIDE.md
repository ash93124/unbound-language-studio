# Upload the Scriptorium edition to your separate GitHub site

Use the new **unbound-language-studio** repository. Do not upload these batches into the original Unbound repository.

1. Keep a backup or branch of any files already uploaded to the language repository. If a host is connected, use a review branch so commits do not publish to production unexpectedly.
2. Download Batch 1 and Batch 2. Extract both into **one folder**, preserving nested paths. They are parts of one website.
3. The top level must contain `index.html`, `manifest.json`, `sw.js`, `assets/`, `icons/`, `scriptorium/`, `practice/`, `nile-archive/` and `northern-archives/`. Batch 1 contains the homepage, Scriptorium, practice and shared tools; Batch 2 adds the Nile and Northern rooms.
4. In GitHub choose **Add file → Upload files**. Upload the **extracted contents** of Batch 1, then commit. Upload the extracted contents of Batch 2 to that same repository root, then commit. Preserve every folder. Do not upload the ZIP files as website assets. Each batch contains fewer than 100 files.
5. Your root `index.html` should now open **The Scriptorium**, with the green-and-gold manuscript design. `practice/index.html` contains the modern learning stations. It is expected that the homepage replaces the plain v0.2 starter.
6. This is a static site: no package installation and no build command are required. Configure the host to serve the folder containing the root `index.html`. For an existing Workers project, keep its verified configuration and point its assets directory to that folder; this package does not guess or overwrite your deployment settings.
7. Review before production: Coptic lesson → dictionary word → writing studio; Atlas search → Sumerian lesson; Nile classroom; Northern runes; global search for C4335 and P. Berol. 11918; notebook save; backup export/import preview; reload; phone width; RTL text; keyboard navigation; offline-ready status.
8. After the HTTPS preview is reviewed, your browser may offer Install app or Add to Home Screen. The first successful offline preparation needs all files from both batches and connectivity. External websites and map services still need internet.

For desktop-only local review, run `python -m http.server 8000` inside the assembled folder, then open http://localhost:8000/ . On a phone, localhost means the phone itself. Use an HTTPS preview for phone installation.

**Keep existing notes:** storage is tied to the website address. A separate language site cannot automatically read notes from Unbound’s old address. Export there first. Existing module keys and current Language Studio v0.2 card IDs were preserved; the new Study Desk explains backup and restore boundaries.

Nothing was deployed or published while preparing these files. Do not delete original repositories or clear browser data as part of this update.
