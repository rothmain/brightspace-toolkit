# portal-config.json

The portal and the setup wizard share this file. It lives in the same course folder as `course-portal.html`. The wizard writes it; you can also edit it by hand. Anything missing falls back to the default shown.

```json
{
  "schemaVersion": 1,
  "brand": {
    "courseTitle": "",   // friendly course name shown at the top on toolkit pages (blank = course code)
    "name": "",                     // text used in the generated theme logo
    "mark": "",                     // icon file in this folder, e.g. "brand-mark.svg" (svg, png or jpg)
    "logo": "",                     // generated 260 × 60 theme logo, "brand-logo.svg"
    "logoLayout": "mark+name",      // "mark+name" | "mark" | "name"
    "showMarkInHeader": true,       // mark in the portal's top bar when opened on its own
    "version": 0                    // set on save; added to image URLs so browsers fetch new files
  },
  "theme": "",   // id of the theme the colours came from (information only)
  "colors": {
    "stripe": [],   // 2-5 colours: thin angled stripe under the top bar (blank = accent line)
    "navbar": "",   // Brightspace navbar colour on toolkit pages only (blank = Brightspace theme)
    "primary": "#006fbf",           // navbar colour, links, headings
    "accent": "#006fbf",            // highlights: top-bar line, chosen topic, sliders, focus outlines
    "background": "#f4f6f9",
    "surface": "#ffffff",           // panels
    "text": "#1f2933"
  },
  "layout": {
    "unitStyle": "bands",   // bands | bold | plain — how units and sub-units stand out from topics
    "leftWidth": 352, "rightWidth": 384,    // starting panel widths in px
    "left": "pinned", "right": "pinned",    // "pinned" (docked) | "hidden"
    "zoomMin": 50, "zoomMax": 300           // lesson zoom range in %
  },
  "panels": { "due": true, "announcements": true, "stats": true, "completion": true },
  "brightspace": { "compactHeader": true, "logo": "" },   // slimmer Brightspace header and navbar on the portal page
  "embeds": { "google": "preview" },   // preview | editor — how Google Docs, Slides and Sheets open
  "tracking": { "recordVisits": true },   // portal views count in Brightspace completion and Class Progress
  "editing": { "enabled": true, "confirmShow": true },   // teacher edit mode; ask before showing content
  "labels": { "units": "Units", "side": "This course", "openNewTab": "Open in new tab ↗" },
  "icons": {
    "style": "duotone",             // "duotone" | "mono" | "light"
    "selected": ["content", "communication", "assessments", "grades", "progress", "quickeval", "editcourse", "portal"]
  },
  "admin": {
    "title": "Course Admin",
    "view": "groups",               // "groups" | "az" (each viewer can switch)
    "showSearch": true,
    "showFrequent": true,           // row of each viewer's most used tools
    "groups": [{ "id": "teach", "name": "Teach" }, { "id": "assess", "name": "Assess and mark" },
               { "id": "students", "name": "Students" }, { "id": "communicate", "name": "Communicate" },
               { "id": "setup", "name": "Course setup" }],
    "assign": {},                   // tool key -> group id, e.g. { "rubrics": "teach" }
    "hidden": []                    // tool keys not shown, e.g. ["locations"]
  },
  "meta": { "savedAt": "", "savedBy": "", "tool": "" }   // written by the wizard
}
```

(JSON has no comments; they are here only to explain.)

## Files the wizard writes

| File | From |
| --- | --- |
| `portal-config.json` | All settings above |
| `brand-mark.svg` / `.png` / `.jpg` | The uploaded mark. SVGs are cleaned first: scripts, event handlers and outside links are removed. |
| `brand-logo.svg` | 260 × 60 logo for the Brightspace theme, built from the mark and name |
| `icon-<id>.svg` | 48 px navbar icons in the chosen colours and style |

Tool keys are the tool's name in lower case with dashes (`quick-eval`, `navigation-and-themes`, `import-export-copy-components`). Known tools and their default groups are in `TOOL_CATALOG` in `toolkit-core.js`; any tool Brightspace adds later still appears, under "Other tools", with a generic icon.

Icon ids (navbar set): `content`, `communication`, `assessments`, `grades`, `progress`, `quickeval`, `editcourse`, `portal`, `calendar`, `classlist`, `dropbox`, `quizzes`, `discussions`, `news`, `home`, `meet`, `courseadmin`, plus one per Course Administration tool (see `ICONS` in `toolkit-core.js`).

## Per-viewer choices

Portal panel sizes, open panels and zoom, and Course Admin's view and most-used counts, are saved in each viewer's browser (`localStorage`, key `coursePortal.v4.<orgUnitId>`). The config only sets the starting values.

## Preview mode

`course-portal.html?preview=1` reads settings from `sessionStorage` (`portalPreviewConfig`) and also accepts `postMessage({type: 'portal-config', config})` from the same site. The wizard uses this for its live preview.
