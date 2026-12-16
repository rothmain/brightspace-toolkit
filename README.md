# Brightspace Toolkit

Tools that let a teacher reshape their own Brightspace (D2L) course without admin rights, IT tickets or code. Everything runs inside Brightspace with the teacher's own login, and is set up through a wizard.

Built and tested at HDSB (eHUB, `hdsb.elearningontario.ca`, Brightspace 20.26.11) in a teacher sandbox course.

![Course portal in the sandbox](docs/portal-v0.6.jpg)

![Course Admin page](docs/course-admin-v0.7.jpg)

## What's here

| Folder | What it is |
| --- | --- |
| `portal/course-portal.html` | Full-width course view: units on the left, lesson in the middle with a zoom slider, due dates, announcements and marks on the right. Side panels resize, hide, pop out or pin. Fits any screen size. |
| (portal edit mode) | Teachers can hide, show, rename and date units and topics from the portal's units list, one at a time or in bulk. |
| `portal/course-admin.html` | Replacement for Edit Course (Course Administration): large icons in your colours, tools grouped by task, search (press `/`), A–Z view, and each person's most used tools at the top. The tool list is read live from the course, so it only shows what the viewer's role allows. |
| `portal/toolkit-core.js` | Shared code: default settings, settings loading, colours, the 44-icon library and the Course Administration tool catalogue. |
| `portal/portal-setup.html` | Setup wizard and settings console. A teacher picks a logo, name, colours, layout and icons; it saves them into the course and lists the last steps to do in Brightspace's own screens. |
| `examples/rothmain/` | A finished example: settings file, mark, 260 × 60 theme logo. |
| `docs/` | Settings reference, teacher setup guide, design rules. |

## Quick start (teachers)

1. In your course, open **Course Admin → Manage Files**, make a folder called `portal`, and upload `course-portal.html`, `course-admin.html`, `portal-setup.html` and `toolkit-core.js` into it.
2. Open `portal-setup.html` from that folder (click it, then open it in a new window).
3. Follow the steps. **Save to this course** writes your settings, logo and icons into the same folder.
4. The last step lists what to do in **Navigation & Themes** (theme, link, navbar), with every value ready to copy.

Full guide: [docs/teacher-setup.md](docs/teacher-setup.md).

## Design rules

- **Nothing hard-coded.** No teacher, school or board names, colours or logos in the code. All of it comes from `portal-config.json`, made by the wizard. Without that file the portal uses neutral defaults.
- **Every design choice gets a setting, the wizard shows it, and the settings console can change it later.** The wizard is the settings console: once settings exist it opens in edit mode and any step can be changed.
- **Shareable.** Settings export and import as one JSON file, so a teacher can copy a colleague's look and then make it their own.
- **Teacher-level only.** Uses Brightspace's documented API (Valence) with the viewer's own session. No admin permissions, no outside servers, no student data leaves Brightspace.

More in [docs/design-principles.md](docs/design-principles.md).

## Status

Prototype, version 0.25. See [CHANGELOG.md](CHANGELOG.md). Themes: [docs/themes.md](docs/themes.md).
