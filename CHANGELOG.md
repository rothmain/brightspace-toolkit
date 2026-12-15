# Changelog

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
