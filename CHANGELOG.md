# Changelog

## 1.18.0

- **Digital signatures** shows who signed a PDF, which certificate they used and whether the signed data has changed. Folio flags later changes separately.
- The desktop app checks the certificate chain against system authorities and checks supported revocation lists included in the signature. You can also download lists from the issuers shown in the panel.
- **Hand** now scrolls the document with the arrow keys. The page scrollbar is wider and easier to see.

## 1.17.0

- **Hand** in the toolbar moves the page by dragging, for large documents such as maps. Hold `Space` to use it from any tool, or drag with the middle mouse button.
- **Full screen** (`F`) sits beside the zoom controls and hides them; press `Esc` or right-click the page to leave it. Pages are centered, and a page that fits the window no longer leaves a wide band below it.
- The page and zoom controls can be moved by their grip (double-click puts them back) or hidden; bring them back with the button in the top bar or from **More**.
- **Draw** has a new two-row bar: pen, line, rectangle, oval or arrow; line thickness (3 pt by default); any color from the color picker; open, filled or double arrows with an adjustable head; and solid or see-through fill for rectangles and ovals. Hold `Ctrl` for a square, a circle or lines at 45°.
- **Text** boxes have a text size and any color.
- Choose **Select** and click a drawing, text box or signature to select it. The bar then shows its style, and changing thickness, color, text size, arrow head or fill changes the selected object. The toolbar under it is translated and deletes with a cross.
- **Undo** appears in the top bar whenever there's something to take back.
- Drawings, text and highlights that aren't in the PDF file yet count as unsaved: the title shows a dot, **Save** appears, and closing asks whether to save. Folio still keeps them for you until you save.
- Fixed: pages could look distorted at high zoom with PDF dark mode off.

## 1.16.0

- **pdf-folio** by Martin Lacina, based on Folio 1.15.1. Download new versions from the releases page on GitHub (martinlacina1/pdf-folio); automatic updates are off so the official Folio doesn't replace this version.
- Folio speaks 27 languages and follows your system language. Choose another one in **Settings → Language**.
- **Save** (`Ctrl+S`) writes your changes back to the PDF you opened; **Save copy** (`Ctrl+Shift+S`) still exports a copy. The previous version stays in **Version history**. Documents without a file, such as ones opened from a link, use **Save as…**, and documents reopened from your recent files save back to their file as long as it hasn't changed on disk.
- Closing Folio with unsaved changes now offers **Save**, which saves every marked tab and then closes.
- Text editing works with letters the PDF's embedded font doesn't include, such as Czech diacritics: the line is rewritten in a full font matched to the original's size, color, weight and width. Typographic spaces and hidden characters copied from the document no longer block an edit.
- Signatures keep the ink's color and smooth edges. Turn off **Remove background** to use the photo as it is.
- The toolbar that appears for selected text opens beside the pointer, with a larger **Copy** button nearest to it; **Ask AI** is a smaller icon.
- The sidebar starts closed and its button stands out, so it's easy to find.
- Folio registers as a PDF app in Windows (**Open with** and **Default apps**), with its own icon for the app and PDF files.

## 1.15.1

- After you update Folio, **What's new** shows the changes once. If you skip versions, it includes the releases you missed.
- Open **Settings → About → View changelog** to browse five releases at a time. Expand a version to read its notes, or follow **View releases on GitHub**.
- Closing the Ask AI panel now stops the answer in progress.

## 1.15.0

- Choose **Edit mode** to change text in a PDF or replace an embedded picture with a PNG or JPEG. Choose **Save copy** to keep the edited PDF.
- Open **More → Version history** to see what changed and reopen or download an earlier copy.

## 1.14.0

- Bookmark a page with the ribbon beside its thumbnail in **Pages**. Choose **Bookmarked** to see your saved pages and jump to one.
- Choose **Draw** to add rectangles, ovals, and arrows in your preferred ink color. **Save a copy** includes them in the PDF.
- In **Notes → Export**, copy your reading notes as Markdown or save them as JSON. The JSON includes page numbers, bookmarks, highlight colors, and drawing coordinates.

## 1.13.1

- Choose **Highlight** in the toolbar to mark each passage as soon as you finish selecting it. Switch colors between passages, then choose **Done** or press `Esc` to return to reading.

## 1.13.0

- Select or drop several PDFs to open them in one window. Each document keeps its page, zoom, and unsaved edits when you switch tabs.
- The tab strip appears when you open a second tab and disappears when only one remains. Choose **More → New tab** to open another document.

## 1.12.2

- Folio starts recognizing scanned text in the background when you open a PDF. Jumping to a page gives it priority.
  A message above the page controls shows when its text is still being prepared.
- Text selections stay visible on scans in **PDF dark mode**. You can start or end a drag just outside the printed words.
- Three-digit page numbers fit in the page field, and the macOS unsaved-work prompt shows the Mac save shortcut.

## 1.12.1

- On Windows, click **Restart** once to update. Folio shows a progress message and reopens the updated copy when installation finishes.

## 1.12.0

- Select, copy, and highlight English text on scanned pages in the PDF you already have open. Folio runs OCR
  on your device as those pages come into view, even offline.
- Open **⋯ → PDF dark mode** to dim the pages while keeping photos and figures in color.

## 1.11.0

- Turn on **Scroll one page at a time** in Settings to turn pages with each mouse wheel click or trackpad swipe.
- **Copy response** copies an Ask AI answer with its Markdown formatting and page citations.
- Choose **Reorder pages** in Pages or Outline, drag a page or enter its new position, then save and open the
  reordered PDF copy. Bookmarks, annotations and filled form fields follow their pages.

## 1.10.9

- Opening a Word document now checks the source and converted PDF before reusing a saved copy. Folio also
  protects private output files and limits the work a document can cause during conversion.
- PDF imports enforce the size limit before buffering the whole file and accept up to 10,000 pages. Desktop URL
  imports check the address they actually connect to, including redirects and images on imported webpages.
- Recent previews, annotations and Ask AI conversations follow the full document contents. Folio keeps older
  records for PDFs over 2 MiB on disk when it cannot safely match them. Ask AI keeps document text separate from its instructions.
- The release process verifies the source tag, build and platform artifacts. Linux package users receive a second
  trusted apt key through an update signed by the existing key. Install this release before the signing-key switch.

## 1.10.8

- Clicking a link in a PDF shows where it goes and asks before opening your browser or mail app. A PDF can make a link
  invisible and as large as the page, so any click could open a site.
- A pasted or dropped link fills in **Open from URL** instead of opening straight away, so you can check it first.
- Links and webpages can't reach your computer or local network (your router, a NAS, a dev server) unless you say so.
  Before, a web address that only pointed there by name got through.
- Word documents that Folio converts itself are read in a separate process. A document built to use up memory now
  fails with a message instead of closing Folio. LibreOffice converts with macros and linked content turned off.

## 1.10.7

- Highlighting keeps working after your first highlight. Before, it could stop until you reopened the document, and
  on a busy computer a highlight could be dropped.

## 1.10.6

- Open Word documents (.docx and .doc) in Folio: right-click and choose **Open with → Folio**, use **Open**, or drop
  one in. Folio converts it to a PDF, saves it next to the original ("Report.docx" gets "Report.pdf"), and opens it.
  It uses Microsoft Word or LibreOffice when installed, otherwise its own converter for .docx. Word stays the
  default app for double-clicking.

## 1.10.5

- Ask AI shows equations as math, in answers and in saved chats.
- Printing no longer marks unsaved highlights and signatures as saved, so Folio still asks before you open another
  document over them.
- Highlighting text on a page that's still loading works. Before, it could drop the highlight and your selection.
- Opening a PDF uses less memory by avoiding an extra copy of the document.
- Downloads include fewer unused resources without changing Folio's language or PDF support.
- The Ask AI welcome card stays inside its panel instead of covering the document.

## 1.10.3

- **Copy** buttons work in the desktop app. Copying selected text, **Copy all** in Notes, and **Copy image** said
  "Copied" but left the clipboard unchanged.
- Text boxes come back when you reopen a document. Before, they reopened empty and the next auto-save removed them.
- **Save a copy** and **Print** include every saved mark, not just the ones on pages you'd scrolled to since reopening.
- Opening another document over a placed signature, or over markup on a password-protected PDF, asks first instead of
  discarding it.

## 1.10.2

- **What's new** in Settings shows this changelog inside Folio.
- Opening, saving, or printing a document that fails now says so instead of doing nothing, and a Recent entry that
  can no longer be read is removed with a message. On the desktop, if printing fails, Folio saves a copy instead.
- Opening a PDF from your file manager no longer freezes Folio while it loads, and files over 300 MB are refused with
  a message (the same limit as links).
- PDFs over 50 MB still open normally but aren't kept in Recent, so it no longer stores gigabytes of copies on disk.
- Smaller fixes: downloaded and converted files never get a name Windows reserves (like `CON.pdf`); on macOS, opening
  the install folder shows the folder containing Folio rather than the inside of the app; the ChatGPT sign-in ignores
  malformed requests instead of failing; and the browser edition gets the same content security policy and 300 MB
  link limit as the desktop app.

## 1.10.1

- Drawing keeps the pointer captured during a stroke, including when it crosses the page boundary, and recovers
  cleanly when the window loses focus or a stroke is canceled.
- A redesigned signature dialog separates adding a signature from placing it on the page, with clearer camera and
  photo controls, a larger preview, keyboard placement, and an explicit approval footer that stays visible in small
  windows.
- The README now covers all current features, keyboard shortcuts, privacy, platform-specific updates, and limits,
  including saving a PDF copy to keep placed signatures.

## 1.10.0

- **Settings** in the ⋯ menu (Ctrl+,) gathers every preference in one place: theme, night reading, the default Ask AI
  provider, ChatGPT sign-in and Claude Code status, forgetting a remembered signature, and automatic updates. The
  separate theme and night-reading toggles, the update switch in About, the sign-out link in Ask AI, and Forget in the
  signature dialog moved there.

## 1.9.0

- **Linux .deb installs now update with the rest of your system.** The package adds Folio's signed apt repository,
  so new versions arrive through your regular software updates (or `sudo apt update && sudo apt upgrade`). Install
  this .deb once to switch over.
- Every release is checked to make sure Windows, macOS, and Linux all get the same version, before and after it's
  published and again every day.
- Release builds are ready to be signed for macOS (Developer ID, notarized, self-updating) and Windows (Azure Trusted
  Signing) as soon as the certificates are added.

## 1.8.2

- **Ask AI conversations stay with each document.** Your questions and answers are saved with the document on this
  computer, alongside its highlights and notes, and are there when you reopen it (even after restarting Folio). The **+**
  button starts a fresh conversation. Password-protected documents are never stored.
- Switching documents with the Ask AI panel open no longer carries the previous conversation over.

## 1.8.1

- A simpler toolbar without duplicate controls: highlighting happens by selecting text (or pressing H), so the separate
  Highlight tool is gone; notes live in the sidebar's **Notes** tab, so the extra notes button is gone; and **Sign**
  has its own icon instead of sharing Draw's pen.

## 1.8.0

- **Folio now runs on macOS and Linux.** Download a universal DMG for Mac (Apple Silicon and Intel), or a `.deb`
  (Ubuntu, Debian) or AppImage for Linux. Macs get native window buttons, ⌘ shortcuts, and "Open With" from Finder;
  Linux gets a desktop entry and PDF file association. AppImages update themselves; Macs show when a new version is out.
- Releases are now built and checked on GitHub Actions for all three platforms, and CI runs an end-to-end smoke test
  on Windows, macOS, and Linux.

## 1.7.0

- **Webpages look like the real site.** Converted pages keep their on-screen design (backgrounds, translucent and
  see-through panels, transparent images, and colors) instead of the site's print styles, at desktop width with no
  margins. Fade-in effects are captured finished, and sticky headers appear once instead of on every page.
- **Click an image** to **View larger** in a full-window viewer (sharp, with actual size and copy) or **Open in
  browser** when it has a web address. Images on converted webpages link to their original address.

## 1.6.0

- **Drop a webpage, get a PDF.** Drop, paste, or enter (Ctrl+Shift+O) a link to any webpage and Folio converts it to a
  PDF you can highlight, take notes on, and ask AI about, with the page's layout, images, and selectable text. PDF
  links still open directly.

## 1.5.1

- The sidebar keeps one width on every tab, so Pages, Outline, and Notes no longer change size when you switch between them.

## 1.5.0

- Selecting text shows a note box right away: type a note and press Enter to highlight with it (or click a color to
  highlight without one).
- Click any highlight to change its color, edit its note, ask AI about it, or **Remove** it in one click (or press Delete).
- Night reading keeps photos, figures, and other images in their true colors, on pages and thumbnails alike.
- A cleaner top bar: Notes, Ask AI, and Search stay visible; Save a copy, Print, Document info, Night reading, Focus
  mode, Dark theme, Keyboard shortcuts, and About Folio moved into the **⋯** menu.

## 1.4.0

- **Highlights and notes are first-class.** Select text and a toolbar pops up: click a color to highlight in one click
  (or press H), or choose Note (N) to highlight and write a note. Highlights, notes, drawings, and text boxes now save
  automatically and come back when you reopen a document.
- New **Notes** tab: every highlight with its note (click one to jump to it), a notes box for the whole document, and
  Copy all as Markdown.
- **Ask AI** about the whole document or a selected passage, with clickable page citations. Connect your ChatGPT plan
  with Sign in with ChatGPT, or use your Claude subscription through Claude Code. No API keys needed.
- Focus mode shows a discreet "Esc to exit focus mode" hint.

## 1.3.2

- Folio now lives in the Forward Future GitHub organization: source at github.com/Forward-Future/folio, downloads and
  updates at github.com/Forward-Future/folio-releases. Installed copies switch over automatically.

## 1.3.1

- Folio is now open source under the MIT License.
- Security hardening: a strict Content Security Policy, main-process calls accepted only from Folio's own page,
  locked-down subframes, Electron fuses (no `ELECTRON_RUN_AS_NODE`, `NODE_OPTIONS`, or inspector flags; app code must
  load from an integrity-checked archive), XFA forms disabled, and Electron 45.1.0.
- Link downloads no longer follow redirects from a public site into local-network addresses; the size limit is now 300 MB.
- Password-protected PDFs are no longer kept in Recent. Added **Clear all** to the Recent list.
- New original sample document (replaces a third-party paper).

## 1.3.0

- Drop a PDF link anywhere in Folio, paste one with Ctrl+V outside a text field, or choose **Open from URL**
  (Ctrl+Shift+O). Folio downloads it and opens it automatically. Redirects are followed, the file name comes from the
  server or the final URL, and failed downloads show a clear error while keeping the current document open.
- Night reading remembers its on/off setting across documents and restarts, independently of the interface theme.

## 1.2.0

- Handwritten signatures: capture dark ink on white paper with your camera, or upload a PNG, JPEG, or WebP photo.
  Crop and adjust ink sensitivity to remove the paper background. Processing stays on your device.
- Folio checks each page for PDF signature fields and likely signature lines. Suggestions never sign automatically;
  you review and approve each placement. Signatures are embedded as visual stamp annotations, not cryptographic
  signatures.
- Remembering a signature is optional, and you can forget it at any time.
- **About Folio** has an Automatic updates toggle, saved across restarts. Manual checks remain available when it's off.
- Restart-to-update runs silently, without the Setup wizard.

## 1.1.1

- Faster thumbnails, zooming, reading-progress storage, and search snippets.

## 1.1.0

- Reopens the last document at startup and remembers each document's page, position, zoom, rotation, sidebar, and
  two-page mode.
- Find shows matching-page snippets and match counts.
- **About Folio** shows the version, edition, installation folder, and update status.
- Restores the window's size, position, and maximized state.

## 1.0.2

- Update status and a **Check for updates** button on the home screen.

## 1.0.1

- The toolbar's bottom border stays visible under the window controls.

## 1.0.0

- First release.
