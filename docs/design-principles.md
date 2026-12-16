# Design principles

The goal is a framework other teachers can use to set up their own courses easily. Every tool in this repo follows these rules.

1. **No hard-coding.** No names, colours, logos, course ids, folder names or URLs belonging to one teacher, school or board. Course and folder come from where the page is running; everything else comes from a settings file.
2. **Settings file per tool, in the course.** Each tool reads a JSON file next to it (the portal uses `portal-config.json`). Missing settings fall back to neutral defaults, so a tool works before setup.
3. **A wizard for first setup, and the same wizard as the settings console.** When settings exist, the wizard opens in edit mode and every step can be reached directly. No setting exists that the wizard cannot change.
4. **Show the result before saving.** Live previews use the real tool with unsaved settings.
5. **Export and import.** Settings travel as one file, so looks and setups can be shared between teachers.
6. **Teacher permissions only.** Brightspace's documented API (Valence) with the user's own session and CSRF token. Where Brightspace has no API for a step (themes, navbars, custom links), the wizard gives exact click-by-click steps and values instead of using internal endpoints.
7. **Safe uploads.** Files from teachers are cleaned before they are saved in the course (for example, scripts are stripped from SVGs).
8. **Accessible by default.** Contrast checks against the WCAG guidelines, keyboard support, labelled controls.
9. **Neutral wording.** Text in the tools is written for any teacher in any course.

## Brightspace limits found so far

- Manage Files API can save into existing folders but this tenant's folder-creation route rejects every request format tried, so the teacher makes the folder in Manage Files.
- Themes copy the logo when saved. Replacing the file in course files does not change the theme.
- Theme settings: name, logo (≤ 260 × 60, SVG recommended), one primary colour with Light/Dark foreground, one accent colour, logo link. No fonts, bar height or CSS.
- Custom links: Same window, Same window no navbar, New window/tab. The **create** form has an icon picker and **Limit to specific roles**; the edit form for an existing link showed neither.
- Course Administration icons come from Brightspace's built-in image library and cannot be changed; the toolkit replaces the page instead, reading its links live.
- `.js` files in course files are served as `application/x-javascript` with `nosniff` and load fine as ES modules.
- Students cannot call `GET /d2l/api/lp/{v}/courses/{ou}` (403); `GET /d2l/api/lp/{v}/enrollments/myenrollments/{ou}` gives any role the course name and their role.
- Topic completion: `GET /d2l/api/le/{v}/{ou}/content/topics/{topicId}/completions/` lists completion records (teachers see the class). Opening `/d2l/le/content/{ou}/viewContent/{topicId}/View` records the visit and auto-completion.
- Content updates: `PUT /d2l/api/le/{v}/{ou}/content/topics/{id}` and `.../content/modules/{id}` replace the whole item. Read it first, send every field back (Description as `{Content, Type: "Html"}`), change only what the teacher changed. Module dates are `ModuleStartDate` / `ModuleEndDate` / `ModuleDueDate`.
- API GETs can come back from the browser cache; use `cache: 'no-store'` for anything read before a write.
- Office files in course files download if loaded directly. Brightspace converts them to PDF; `/d2l/le/content/{ou}/fullscreen/{topicId}/View?asv=False&skipHeader=True` shows that converted copy in its viewer with no header, and embeds same-origin.
- Zooming an embedded frame: CSS `zoom` on the iframe (frame sized to pane ÷ zoom) re-lays out the page inside, including cross-origin Google Docs, and stays sharp. A `transform: scale()` stretches it and blurs.
- The navbar and header can't be resized through themes, but a page running in a custom link on the same site can style its parent: `window.top.document`, plus `<style>` added inside the open shadow roots of `d2l-labs-navigation-main-header` and `d2l-labs-navigation-main-footer`.
