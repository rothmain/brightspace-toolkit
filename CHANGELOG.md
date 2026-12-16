# Changelog

## 0.27 (2026-12-16)

- Course Admin uses the slimmer Brightspace header too (setting `brightspace.compactHeader`). The code moved into `toolkit-core.js` as `compactBrightspace(cfg)`, shared by both pages.

## 0.25 (2026-12-16)

- **Themes.** New Theme step in the setup wizard (Course Admin has a Themes link to it): five generic built-in themes, plus school or board themes listed in `themes.json` in the portal folder. **Use** applies a theme to the settings; **Try on my portal** shows it on the real portal and Course Admin pages for that teacher only, for three hours or until **Stop**. Themes can be downloaded and shared as files. See docs/themes.md.
- New settings: `colors.stripe` (thin angled multi-colour stripe under the top bar), `colors.navbar` (Brightspace navbar colour on toolkit pages only) and `brightspace.logo` (Brightspace header logo on toolkit pages only). All blank by default, so existing settings look exactly as before.
- `themes/`: an HDSB theme proposal from the board letterhead, with logo files.

## 0.24 (2026-12-15)

- The navbar links are centred under the top row, so both header rows share the same centre line (portal and Course Admin pages).

## 0.23 (2026-12-15)

- The course name at the top is centred in the space between the logo and the icons on the right (portal and Course Admin pages).

## 0.22 (2026-12-15)

- **Friendly course name** (setting `brand.courseTitle`; wizard step "Logo and name"): shown at the top of Brightspace in place of the course code, and in the browser tab, on the portal and Course Admin pages. The real course code shows when you point at the name. Teachers can't rename course offerings at HDSB (the name is read-only on Course Offering Information), so this is the way to get a friendly name in front of students.
- Shared `applyCourseTitle(cfg)` in `toolkit-core.js`.

## 0.21 (2026-12-15)

- **Slimmer Brightspace header on the portal page** (setting `brightspace.compactHeader`, on by default; wizard Layout step). The portal runs inside Brightspace's own page on the same site, so it tightens the header row (logo, course name, mail, notifications) and the navbar around it: same links and icons, 157px down to 87px. Brightspace resizes the portal into the freed space. Only the portal page changes; anywhere else in Brightspace the header is normal.

## 0.20 (2026-12-15)

- Zoom grows from the top middle of what you're looking at, not the top-left corner.
- Smoother zoom: the stretched preview runs on the graphics card with a short ease; dragging the slider waits until you let go before the sharp redraw, and Ctrl + wheel waits 0.4 s after the last step.
- Google files zoomed above 100% stay centred and keep their 100% layout, so the sharp result lands exactly where the preview was. The lesson pane scrolls sideways when the page is wider than it (the portal can't scroll inside Google's frame). Course pages still lay themselves out again to fit.

## 0.19 (2026-12-15)

- One slim top bar (40px, thin accent line): panel buttons, the lesson title, a small grey zoom, "Open in new tab" and full screen. The separate lesson title bar is gone and the lesson starts just under the top bar, so the content gets the extra height.
- Removed the name and role badge from the top bar (Brightspace already shows who you are).
- Smooth zoom: while the slider or Ctrl + wheel is moving, the lesson is only stretched; a quarter second after it stops, the page is laid out again sharply. (Re-laying out on every step made it shake.)
- Full screen keeps the slim bar (title, zoom, new tab, exit) and hides everything else.

## 0.18 (2026-12-15)

- The zoom slider now works for **Google Docs, Slides and Sheets** too, and stays sharp. The portal zooms frames with CSS `zoom` instead of a scale transform, so the page inside lays itself out again at the larger size instead of being stretched (this was also the cause of the earlier blur). Course pages use the same method.
- Over a Google document the hint says to use the slider: Ctrl + wheel there is Google's frame, and Chrome zooms the whole page.

## 0.17 (2026-12-15)

- **Full screen** button in the lesson bar: hides the units list, side panel and portal header, covers Brightspace's own header and navbar, and asks the browser for true full screen. The button again (or Esc) brings everything back.
- Zoom no longer enlarges the whole page:
  - Word / PowerPoint / Excel in Brightspace's viewer: the portal's zoom slider and Ctrl + wheel drive the viewer's own zoom, so the document scales sharply and the toolbars and panels stay the same size. The viewer's + / – and the slider stay in step.
  - Ctrl + wheel anywhere over the lesson bar or a course page no longer triggers the browser's page zoom.
  - Google files keep their own view; their preview has no zoom, so use full screen for more room.

## 0.16 (2026-12-15)

- More room for content: the portal's zoom now only scales course pages (HTML lessons). Brightspace's document viewer, Google files and videos show at normal size with their own zoom, and the portal's zoom slider hides for them. (Before, a 185% portal zoom also blew up the viewers' toolbars.)
- Brightspace's document viewer loses its separate Print / Download strip (Download stays in its toolbar), so the document gets the full height.
- Checked: a Google Doc added with Brightspace's Google Drive button is stored as a link; it shows Google's live preview and "Open in new tab" opens the Google Docs editor. Files uploaded into Brightspace keep no link to Google, so they open in Brightspace's viewer.

## 0.15 (2026-12-15)

- "Open in new tab" opens the item on its own:
  - Google Docs, Slides and Sheets open in their Google editor; files kept in Drive open in Drive's viewer; Forms and folders open as linked.
  - Files uploaded to Brightspace open alone: PDFs, web pages and images directly, Word/PowerPoint/Excel in Brightspace's document viewer without the course header.

## 0.14 (2026-12-15)

- New setting `embeds.google` (wizard, Layout step): Google Docs, Slides and Sheets open as a clean read-only **preview** (default) or in the full Google **editor**, as Brightspace's Content page shows them. With the editor, anyone with edit access in Drive can edit in place.
- Files kept in Drive (Word, PDF, video) open in Google's file preview. Checked against a real course: Docs, Slides, Drive files and Forms all open inside the portal.
- Drive folders can't be shown inside another page with an HDSB Google account (Google returns 403), so they now show an "Open the folder in a new tab" button.

## 0.13 (2026-12-15)

- Word, PowerPoint, Excel and other files a browser can't display now open inside the portal through Brightspace's own document viewer (the same converted view, page list, print and download as the Content page) instead of downloading. Web pages, PDFs, images, audio and video still load directly. "Open in new tab" for those files goes to the Brightspace topic page.

## 0.12 (2026-12-15)

- After **Hide** or **Show** in the bulk bar runs, all ticks are cleared automatically. Cancelling the "Show to students?" question keeps them, since nothing changed. The bar's buttons are disabled while the changes save.
- Fix: the 0.10 and 0.11 commits accidentally saved `README.md` (0.10) and `portal/toolkit-core.js` (0.11) as empty files. Both are restored. Anyone who downloaded 0.11 needs this version.

## 0.11 (2026-12-15)

- A unit's or sub-unit's tick box now selects everything inside it (topics and sub-units below it). Untick the one or two to leave out; the unit's box shows a dash when only part of it is selected, and the unit itself then isn't changed, only the ticked items.
- Showing an item inside a hidden unit also shows the unit(s) above it, so students can actually reach it. The confirmation lists them.

## 0.10 (2026-12-15)

- Units stand out from topics in the portal's units list. New setting `layout.unitStyle`:
  - `bands` (default): top-level units are solid bars in the course's main colour; sub-units ("lessons", folders inside a unit) are tinted with an accent bar and a folder icon; topics stay plain, with a guide line showing what belongs to which unit.
  - `bold`: no fills, units in bold main colour with an underline, sub-units with an accent bar.
  - `plain`: the previous look.
- Wizard Layout step: "How units stand out from topics".
- Edit mode widens the units panel to 420px (not saved) so the controls don't squeeze the titles.

## 0.9 (2026-12-15)

- Teacher **edit mode** in the portal (pencil beside Units): for every unit and topic, an eye to hide or show it, a ⋯ editor for title and start, end and due dates, and tick boxes to hide or show several at once. Changes save straight to Brightspace; a "More in Brightspace" link covers everything else.
- Showing hidden content asks first, because Brightspace may notify students ("don't ask again today" available).
- Every save reads the item fresh and sends back all its other fields unchanged (description, link, dates, lock), so nothing else is overwritten. All portal reads now bypass the browser cache, which could otherwise hand back an old copy.
- Settings: `editing.enabled`, `editing.confirmShow`, on the wizard's Layout step.
- Tested in the sandbox: hide, show with confirmation, rename and restore.

## 0.8 (2026-12-15)

- **Fix:** students got "Could not load: 403" in the portal. The course-details call is teacher-only; the portal now reads the course name from the viewer's own enrolment, and no single refused call can blank the page.
- Completion in the units list: a tick on each completed topic and "done / total" per unit for students; "completed / class size" per topic for teachers. Read from Brightspace's topic completion records.
- Topics opened in the portal now count as visited in Brightspace (it loads Brightspace's own topic page invisibly, once per topic), so Class Progress and auto-complete topics stay accurate. Verified in the sandbox.
- Settings: `panels.completion` and `tracking.recordVisits` (both on), with switches on the wizard's Layout step.

## 0.7 (2026-12-15)

- New `course-admin.html`: replacement for Edit Course. Reads the course's own Course Administration page live, so it shows exactly the tools the viewer's role allows (37 in the HDSB sandbox). Tools grouped by task, A–Z view, search with `/`, most-used row per viewer, link back to the original page.
- New `toolkit-core.js` shared by all pages: defaults, settings loading, colours, icons, tool catalogue. The portal and wizard now use it.
- Icon library grown from 16 to 44: one icon for every Course Administration tool, plus Course Admin.
- Wizard: new Course Admin step (title, starting view, groups to rename, reorder or add, group and visibility per tool), "Show every icon" on the Icons step, preview switch between portal and Course Admin, checks for all four files, Course Admin link in the finish steps.

## 0.6 (2026-12-15)

- Portal reads all branding, colours, labels, layout and side-panel sections from `portal-config.json`; neutral defaults without it.
- New `portal-setup.html`: 7-step setup wizard that doubles as the settings console (edit mode when settings exist).
  - Mark upload (SVG cleaned, PNG/JPG), colour suggestions from the mark, generated 260 × 60 theme logo.
  - Colour pickers with WCAG contrast checks and the Brightspace foreground recommendation.
  - Layout, side-panel sections and labels.
  - 16 navbar icons in three styles, generated in the chosen colours.
  - Live preview of the real portal with unsaved settings.
  - Saves everything into the folder it runs in, then lists the theme, custom link and navbar steps with values to copy.
  - Export and import of settings between teachers and courses.
- Portal: each viewer's panel sizes and zoom are saved per course; teachers get a "Portal settings" link.
- Tested end to end in the HDSB sandbox course.

## 0.5

- Sidebar pop-out and pin, resizable panels, centred zoom slider, Ctrl + wheel zoom. Colours briefly hard-coded (removed in 0.6).
