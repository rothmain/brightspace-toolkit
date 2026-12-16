# Themes

A theme is a ready-made look: colours, and optionally a mark (small logo) and a logo for Brightspace's own header on toolkit pages. Teachers pick one in the setup wizard's **Theme** step (also reachable from **Course Admin → Themes**), then fine-tune it on the Colours step. Applying a theme copies its values into the course's settings, so nothing changes for anyone until the teacher saves.

## Trying a theme without saving

**Try on my portal** shows a theme on the teacher's real Course Portal and Course Admin pages, only in that teacher's browser, for three hours or until they press **Stop** in the portal's top bar. Students and the saved settings never see it. This is the way to show a theme to someone (a department, a board team) without changing the course.

## What a theme can set

| Key | What it does |
| --- | --- |
| `colors.primary`, `accent`, `background`, `surface`, `text` | The portal and Course Admin colours. |
| `colors.stripe` | 2–5 colours shown as a thin angled stripe under the portal's top bar, instead of a plain accent line. |
| `colors.navbar` | Recolours Brightspace's navbar **on toolkit pages only**. Other Brightspace pages keep the Brightspace theme. Blank = no change. |
| `brand.mark` | A small logo file in the portal folder, shown in the portal's own header. |
| `brightspace.logo` | A logo file in the portal folder shown in Brightspace's header on toolkit pages. Brightspace's header is about 30px tall, so use a wide logo. |

## Built-in themes

Classic blue (default), Navy and orange, Forest, Plum, Charcoal. They are generic on purpose.

## School and board themes

Put the theme file and any images it names in the portal folder, and list the theme files in `themes.json`:

```
portal/
  themes.json            ["theme-hdsb.json"]
  theme-hdsb.json
  theme-hdsb-logo.png
  theme-hdsb-mark.png
```

They then appear in the Theme step for anyone using that folder. A teacher can also **Download my colours as a theme** and give the file to someone else, who uses **Use a theme file…**.

### Theme file format

```json
{
  "toolkitTheme": 1,
  "id": "hdsb",
  "name": "HDSB",
  "note": "One line shown on the theme card.",
  "colors": { "primary": "#0071ba", "accent": "#f05042", "background": "#f2f6fa", "surface": "#ffffff", "text": "#1c2733",
              "stripe": ["#0071ba", "#00bbe6", "#f05042", "#fed926"], "navbar": "#0071ba" },
  "brand": { "mark": "theme-hdsb-mark.png" },
  "brightspace": { "logo": "theme-hdsb-logo.png" }
}
```

## The HDSB theme (`themes/`)

A proposal built from the board's letterhead: HDSB blue `#0071BA`, sky `#00BBE6`, coral `#F05042` and yellow `#FED926`. The letterhead's angled banner becomes a 3px angled stripe, so no screen space is spent on decoration. Contrast: white on HDSB blue 5.2:1, HDSB blue links on white 5.2:1, coral lines on white 3.5:1 (lines and highlights only, not text). The logo files were taken from the letterhead; `theme-hdsb-logo.png` rearranges the stacked wordmark into two lines so it reads at Brightspace's header height. `theme-hdsb-logo-white.png` is the same for dark backgrounds.
