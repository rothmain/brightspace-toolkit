/* Brightspace Toolkit - shared core.
   Loaded as an ES module by course-portal.html, course-admin.html and portal-setup.html.
   Holds the default settings, settings loading, colour helpers, the icon library and the
   Course Administration tool catalogue. Nothing here belongs to one teacher, school or board. */

export const TOOLKIT_VERSION = '0.27';
export const CONFIG_FILE = 'portal-config.json';

/* ---------- Default settings (every key a tool reads has a default here) ---------- */
export const ADMIN_GROUPS = [
  { id: 'teach', name: 'Teach' },
  { id: 'assess', name: 'Assess and mark' },
  { id: 'students', name: 'Students' },
  { id: 'communicate', name: 'Communicate' },
  { id: 'setup', name: 'Course setup' }
];
export const DEFAULT_CONFIG = {
  schemaVersion: 1,
  brand: { name: '', courseTitle: '', mark: '', logo: '', logoLayout: 'mark+name', showMarkInHeader: true, version: 0 },
  theme: '',   // id of the theme these colours came from (information only)
  colors: { primary: '#006fbf', accent: '#006fbf', background: '#f4f6f9', surface: '#ffffff', text: '#1f2933',
            stripe: [],    // 2-5 colours: a thin angled stripe under the portal's top bar instead of a plain accent line
            navbar: '' },  // optional: recolour Brightspace's navbar on toolkit pages (blank = leave Brightspace's theme)
  layout: { unitStyle: 'bands', leftWidth: 352, rightWidth: 384, left: 'pinned', right: 'pinned', zoomMin: 50, zoomMax: 300 },
  panels: { due: true, announcements: true, stats: true, completion: true },
  embeds: { google: 'preview' },
  brightspace: { compactHeader: true, logo: '' },   // logo: optional image (in this folder) for Brightspace's header on toolkit pages   // tighten Brightspace's header and navbar on the portal page   // 'preview' (clean, read-only) | 'editor' (full Google editor, like Brightspace)
  tracking: { recordVisits: true },
  editing: { enabled: true, confirmShow: true },   // teacher edit mode in the portal's units list   // count portal views in Brightspace completion and Class Progress
  labels: { units: 'Units', side: 'This course', openNewTab: 'Open in new tab ↗' },
  icons: { style: 'duotone', selected: ['content', 'communication', 'assessments', 'grades', 'progress', 'quickeval', 'editcourse', 'portal', 'courseadmin'] },
  admin: {
    title: 'Course Admin',
    view: 'groups',            // 'groups' | 'az'
    showSearch: true,
    showFrequent: true,        // a row of each viewer's most used tools
    groups: ADMIN_GROUPS,      // order and names of the groups
    assign: {},                // tool key -> group id, overrides the catalogue
    hidden: []                 // tool keys not shown (still reachable from the original page)
  }
};

/* ---------- Small helpers ---------- */
export const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
export function merge(base, over) {
  const out = Array.isArray(base) ? [...base] : { ...base };
  if (!isObj(over)) return out;
  for (const k of Object.keys(over)) out[k] = isObj(base[k]) && isObj(over[k]) ? merge(base[k], over[k]) : over[k];
  return out;
}
export const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const HEX = /^#[0-9a-f]{6}$/i;
export const hex = c => HEX.test(c || '') ? c : null;
const rgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
export const toHex = (r, g, b) => '#' + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
export function mix(c, w, t) { const a = rgb(c), b = rgb(w); return toHex(...a.map((x, i) => x + (b[i] - x) * t)); }
export const lum = h => { const c = rgb(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
export const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
export const onColour = c => ratio('#ffffff', c) >= ratio('#000000', c) ? '#ffffff' : '#1f2933';

/* ---------- Where the page runs: course id and folder come from the address ---------- */
export function courseContext(loc = location) {
  const m = loc.pathname.match(/^\/content\/enforced\/(\d+)-([^/]+)\/(.*\/)?[^/]*$/);
  return {
    ou: new URLSearchParams(loc.search).get('ou') || (m && m[1]) || null,
    folder: m ? decodeURIComponent(m[3] || '') : '',
    folderUrl: m ? loc.origin + loc.pathname.replace(/[^/]*$/, '') : ''
  };
}

/* ---------- Settings ---------- */
export async function loadConfig() {
  if (new URLSearchParams(location.search).has('preview')) {
    try { const p = sessionStorage.getItem('portalPreviewConfig'); if (p) return [merge(DEFAULT_CONFIG, JSON.parse(p)), 'preview']; } catch (e) {}
  }
  let cfg = merge(DEFAULT_CONFIG, {}), source = 'defaults';
  try {
    const r = await fetch(CONFIG_FILE, { cache: 'no-store', credentials: 'include' });
    if (r.ok) { cfg = merge(DEFAULT_CONFIG, await r.json()); source = 'file'; }
  } catch (e) {}
  // "Try a theme": a teacher can look at a theme on the real pages without saving it. It lives in that
  // teacher's own browser only, for a few hours, so students and the saved settings never see it.
  const tp = themePreview();
  if (tp) { const t = (await loadThemes()).find(x => x.id === tp.id); if (t) return [applyTheme(cfg, t), 'theme:' + t.name]; }
  return [cfg, source];
}
/* Sets the shared CSS variables: --primary, --primary-soft, --on-primary, --accent, --accent-soft, --bg, --panel, --ink */
export function applyColours(c, el = document.documentElement) {
  const k = (c && c.colors) || {}, s = el.style;
  const primary = hex(k.primary) || DEFAULT_CONFIG.colors.primary, accent = hex(k.accent) || primary, surface = hex(k.surface) || '#ffffff';
  s.setProperty('--primary', primary); s.setProperty('--primary-soft', mix(primary, surface, .9)); s.setProperty('--on-primary', onColour(primary));
  s.setProperty('--accent', accent); s.setProperty('--accent-soft', mix(accent, surface, .9));
  s.setProperty('--panel', surface);
  if (hex(k.background)) s.setProperty('--bg', k.background);
  if (hex(k.text)) s.setProperty('--ink', k.text);
  s.setProperty('--stripe', stripeCss(k.stripe) || `linear-gradient(${accent}, ${accent})`);
}
// A few colours as a thin angled stripe (hard edges, slanted like a letterhead), or '' for none
export function stripeCss(list) {
  const c = (Array.isArray(list) ? list : []).map(hex).filter(Boolean).slice(0, 5);
  if (c.length < 2) return '';
  const w = [[], [], [55, 100], [45, 72, 100], [42, 64, 90, 100], [34, 56, 76, 92, 100]][c.length];
  let at = 0;
  return 'linear-gradient(100deg,' + c.map((col, i) => { const seg = `${col} ${at}% ${w[i]}%`; at = w[i]; return seg; }).join(',') + ')';
}
/* Live preview messages from the setup page (same site only) */
export function onPreview(fn) {
  window.addEventListener('message', e => {
    if (e.origin === location.origin && e.data && e.data.type === 'portal-config') fn(merge(DEFAULT_CONFIG, e.data.config));
  });
}

/* ---------- Icon library: 24 × 24 grid; "main" takes the main colour, "detail" the accent ---------- */
const CAL = '<rect x="3.5" y="5.5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3.5v4M16 3.5v4"/>';
const BOARD = '<rect x="5.5" y="4.5" width="13" height="16" rx="2"/><path d="M9 3.5h6v3H9z"/>';
export const ICONS = [
  // Navbar set
  { id: 'content', label: 'Content', nav: true, main: '<path d="M6 3.5h8.5L19 8v12.5H6z"/><path d="M14.5 3.5V8H19"/>', detail: '<path d="M9 12.5h7M9 16h5"/>' },
  { id: 'communication', label: 'Communication', nav: true, main: '<rect x="3" y="5.5" width="18" height="13" rx="2"/>', detail: '<path d="M3.5 7l8.5 6 8.5-6"/>' },
  { id: 'assessments', label: 'Assessments', nav: true, main: BOARD, detail: '<path d="M9 13.5l2 2 4-4.5"/>' },
  { id: 'grades', label: 'Grades', nav: true, main: '<circle cx="12" cy="9.5" r="6"/><path d="M8.5 14.5L7 21l5-2.5 5 2.5-1.5-6.5"/>', detail: '<path d="M12 6.8l.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2L9.1 8.9l2-.3z"/>' },
  { id: 'progress', label: 'Class Progress', nav: true, main: '<path d="M4 3.5v17h17"/>', detail: '<path d="M7.5 15.5l4-4.5 3 3 5-6"/>' },
  { id: 'quickeval', label: 'Quick Eval', nav: true, main: '<path d="M3.5 13.5l2.5-8h12l2.5 8v6h-17z"/><path d="M3.5 13.5H9l1 2h4l1-2h5.5"/>', detail: '<path d="M9.5 9l1.8 1.8L15 7.2"/>' },
  { id: 'editcourse', label: 'Edit Course', nav: true, main: '<path d="M11 4.5H5.5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1V13"/>', detail: '<path d="M17.5 3.5l3 3-8.5 8.5H9v-3z"/>' },
  { id: 'portal', label: 'Course Portal', nav: true, main: '<rect x="3" y="4" width="18" height="16" rx="2"/>', detail: '<path d="M8.5 4v16M15.5 4v16"/>' },
  { id: 'courseadmin', label: 'Course Admin', nav: true, main: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/>', detail: '<rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>' },
  { id: 'calendar', label: 'Calendar', nav: true, main: CAL, detail: '<path d="M8 13.5h3v3H8z"/>' },
  { id: 'classlist', label: 'Classlist', nav: true, main: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19.5c.8-3.3 3-5 5.5-5s4.7 1.7 5.5 5"/>', detail: '<circle cx="16.5" cy="9" r="2.5"/><path d="M16.5 14c2.2 0 3.6 1.4 4.2 4"/>' },
  { id: 'dropbox', label: 'Assignments', nav: true, main: '<path d="M3.5 14v5.5h17V14"/>', detail: '<path d="M12 4v10M8 10l4 4 4-4"/>' },
  { id: 'quizzes', label: 'Quizzes', nav: true, main: '<circle cx="12" cy="12" r="8.5"/>', detail: '<path d="M9.6 9.6a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1.1.8-1.1 1.6v.6M12 16.9v.2"/>' },
  { id: 'discussions', label: 'Discussions', nav: true, main: '<path d="M3.5 5h17v11h-9.5l-4.5 3.5V16h-3z"/>', detail: '<path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01"/>' },
  { id: 'news', label: 'Announcements', nav: true, main: '<path d="M3.5 10v4h3l7.5 4.5v-13L6.5 10z"/>', detail: '<path d="M17 9.5a3.5 3.5 0 0 1 0 5M19.5 7a7 7 0 0 1 0 10"/>' },
  { id: 'home', label: 'Course Home', nav: true, main: '<path d="M3.5 11L12 4l8.5 7v9.5h-17z"/>', detail: '<path d="M10 20.5V15h4v5.5"/>' },
  { id: 'meet', label: 'Video Meeting', nav: true, main: '<rect x="3" y="6.5" width="12.5" height="11" rx="2"/>', detail: '<path d="M15.5 10.5l5.5-3v9l-5.5-3"/>' },
  // Course Administration tools
  { id: 'attendance', label: 'Attendance', main: BOARD, detail: '<circle cx="12" cy="11.5" r="2"/><path d="M8.8 17c.6-1.6 1.8-2.4 3.2-2.4s2.6.8 3.2 2.4"/>' },
  { id: 'datedefaults', label: 'Availability Date Defaults', main: '<rect x="3.5" y="5.5" width="13" height="13" rx="2"/><path d="M3.5 10h13M7.5 3.5v4M12.5 3.5v4"/>', detail: '<circle cx="17" cy="17" r="4"/><path d="M17 15v2l1.4 1"/>' },
  { id: 'awards', label: 'Awards', main: '<path d="M7.5 4.5h9v4a4.5 4.5 0 0 1-9 0z"/><path d="M12 13v3.5M8.5 20h7M10 16.5h4"/>', detail: '<path d="M7.5 6h-3v1.5a3 3 0 0 0 3.1 3M16.5 6h3v1.5a3 3 0 0 1-3.1 3"/>' },
  { id: 'brokenlinks', label: 'Broken Links', main: '<path d="M10.5 7.5L12 6a3.5 3.5 0 0 1 5 5l-1.5 1.5M13.5 16.5L12 18a3.5 3.5 0 0 1-5-5l1.5-1.5"/>', detail: '<path d="M4 4.5l2.5 2.5M17.5 17l2.5 2.5M9 3.5v2M15 18.5v2"/>' },
  { id: 'checklists', label: 'Checklists', main: '<path d="M10.5 6.5h10M10.5 12h10M10.5 17.5h10"/>', detail: '<path d="M3.5 6.5l1.5 1.5 2.5-2.8M3.5 12l1.5 1.5 2.5-2.8M3.5 17.5l1.5 1.5 2.5-2.8"/>' },
  { id: 'competencies', label: 'Competencies', main: '<circle cx="11" cy="13" r="7.5"/><circle cx="11" cy="13" r="3.5"/>', detail: '<path d="M11 13l8-8M16.5 4.5H19.5V7.5"/>' },
  { id: 'coursebuilder', label: 'Course Builder', main: '<rect x="3.5" y="13" width="7.5" height="7.5" rx="1"/><rect x="13" y="13" width="7.5" height="7.5" rx="1"/>', detail: '<rect x="8.25" y="3.5" width="7.5" height="7.5" rx="1"/>' },
  { id: 'courseinfo', label: 'Course Offering Information', main: '<circle cx="12" cy="12" r="8.5"/>', detail: '<path d="M12 11v5.5M12 7.6v.2"/>' },
  { id: 'expectations', label: 'Expectations', main: '<path d="M5.5 21V3.5"/>', detail: '<path d="M5.5 4.5h12l-2.5 4 2.5 4h-12"/>' },
  { id: 'externaltools', label: 'External Learning Tools', main: '<path d="M7 8.5h10v4a5 5 0 0 1-10 0z"/><path d="M12 17.5V21"/>', detail: '<path d="M9.5 3.5v5M14.5 3.5v5"/>' },
  { id: 'faq', label: 'Frequently Asked Questions', main: '<path d="M3.5 5h17v11h-9.5l-4.5 3.5V16h-3z"/>', detail: '<path d="M10.2 8.7a1.9 1.9 0 1 1 2.6 1.8c-.5.2-.8.6-.8 1.1v.4M12 13.7v.2"/>' },
  { id: 'glossary', label: 'Glossary', main: '<path d="M5 4.5h11.5a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2z"/><path d="M5 18.5a2 2 0 0 1 2-2h11.5"/>', detail: '<path d="M9.5 13l2.5-6 2.5 6M10.4 11h3.2"/>' },
  { id: 'groups', label: 'Groups', main: '<circle cx="12" cy="8" r="2.8"/><path d="M7.5 19c.6-2.8 2.3-4.2 4.5-4.2s3.9 1.4 4.5 4.2"/>', detail: '<circle cx="5.5" cy="10" r="2"/><circle cx="18.5" cy="10" r="2"/><path d="M2.5 18c.4-1.8 1.4-2.8 2.9-3M21.5 18c-.4-1.8-1.4-2.8-2.9-3"/>' },
  { id: 'importexport', label: 'Import / Export / Copy', main: '<path d="M3.5 13v6.5h17V13"/>', detail: '<path d="M8 3.5v8M5 8.5l3 3 3-3M16 11.5v-8M13 6.5l3-3 3 3"/>' },
  { id: 'agents', label: 'Intelligent Agents', main: '<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 5v3"/>', detail: '<circle cx="9.5" cy="13" r="1"/><circle cx="14.5" cy="13" r="1"/><path d="M10 16.2h4M12 3.5v.1"/>' },
  { id: 'links', label: 'Links', main: '<path d="M9 11.5l-2 2a3 3 0 0 0 4.2 4.2l2-2M15 12.5l2-2a3 3 0 0 0-4.2-4.2l-2 2"/>', detail: '<path d="M10 14l4-4"/>' },
  { id: 'locations', label: 'Locations', main: '<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/>', detail: '<circle cx="12" cy="10" r="2.3"/>' },
  { id: 'managedates', label: 'Manage Dates', main: CAL, detail: '<path d="M13.5 19l4.5-4.5 1.5 1.5-4.5 4.5h-1.5z"/>' },
  { id: 'managefiles', label: 'Manage Files', main: '<path d="M3.5 6.5a1 1 0 0 1 1-1h5l2 2h8a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z"/>', detail: '<path d="M12 16.5v-5M9.5 14L12 11.5l2.5 2.5"/>' },
  { id: 'navthemes', label: 'Navigation & Themes', main: '<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.2 0 1.8-.7 1.8-1.6 0-1.2-1-1.6-1-2.6 0-.9.7-1.5 1.6-1.5H17a3.5 3.5 0 0 0 3.5-3.5c0-4.4-3.8-7.8-8.5-7.8z"/>', detail: '<circle cx="7.8" cy="12" r="1.1"/><circle cx="9.5" cy="7.8" r="1.1"/><circle cx="14.2" cy="7.5" r="1.1"/>' },
  { id: 'rubrics', label: 'Rubrics', main: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M3.5 14.5h17M9.5 4.5v15"/>', detail: '<path d="M12.8 17l1.2 1.1 2.4-2.3"/>' },
  { id: 'seating', label: 'Seating Chart', main: '<rect x="7" y="3.5" width="10" height="4" rx="1"/>', detail: '<rect x="4" y="11" width="5.5" height="3.5" rx=".8"/><rect x="14.5" y="11" width="5.5" height="3.5" rx=".8"/><rect x="4" y="17" width="5.5" height="3.5" rx=".8"/><rect x="14.5" y="17" width="5.5" height="3.5" rx=".8"/>' },
  { id: 'selfassess', label: 'Self Assessments', main: '<circle cx="10" cy="8" r="3.2"/><path d="M4.5 19.5c.8-3.3 3-5 5.5-5 1.2 0 2.3.4 3.2 1.1"/>', detail: '<path d="M14.5 17l2 2 4-4.5"/>' },
  { id: 'surveys', label: 'Surveys', main: BOARD, detail: '<path d="M9 16.5v-2M12 16.5V11M15 16.5v-4"/>' },
  { id: 'tools', label: 'Tools', main: '<path d="M14.5 3.5a5 5 0 0 0-4.6 6.9L3.5 16.8l3.7 3.7 6.4-6.4a5 5 0 0 0 6.9-4.6l-3 3-3.2-.6-.6-3.2 3-3a5 5 0 0 0-2.2-.2z"/>', detail: '<path d="M6.2 17.8h.01"/>' },
  { id: 'widgets', label: 'Widgets', main: '<rect x="3.5" y="3.5" width="7" height="7" rx="1"/><rect x="3.5" y="13.5" width="7" height="7" rx="1"/><rect x="13.5" y="13.5" width="7" height="7" rx="1"/>', detail: '<path d="M17 3.5v7M13.5 7h7"/>' },
  { id: 'generic', label: 'Tool', main: '<rect x="4" y="4" width="16" height="16" rx="3"/>', detail: '<path d="M9 12h6M12 9v6"/>' }
];
export const iconById = id => ICONS.find(i => i.id === id) || ICONS.find(i => i.id === 'generic');
/* style: 'duotone' (main + accent) | 'mono' (main only) | 'light' (white + accent, for dark bars) */
export function iconSvg(ic, colors, style = 'duotone', size = 48) {
  const p = (colors && colors.primary) || DEFAULT_CONFIG.colors.primary, a = (colors && colors.accent) || p;
  const main = style === 'light' ? '#ffffff' : p, detail = style === 'mono' ? p : a;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><title>${esc(ic.label)}</title><g stroke="${main}">${ic.main}</g><g stroke="${detail}">${ic.detail}</g></svg>`;
}
export const svgUrl = s => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);

/* ---------- Course Administration tools ---------- */
export const toolKey = name => String(name).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// Known tools: which icon and which default group. Tools not listed still show, in "Other tools".
export const TOOL_CATALOG = {
  'content': ['content', 'teach'], 'course-builder': ['coursebuilder', 'teach'], 'calendar': ['calendar', 'teach'],
  'checklists': ['checklists', 'teach'], 'glossary': ['glossary', 'teach'], 'frequently-asked-questions': ['faq', 'teach'],
  'links': ['links', 'teach'], 'external-learning-tools': ['externaltools', 'teach'],
  'dropbox': ['dropbox', 'assess'], 'assignments': ['dropbox', 'assess'], 'quizzes': ['quizzes', 'assess'], 'grades': ['grades', 'assess'],
  'rubrics': ['rubrics', 'assess'], 'quick-eval': ['quickeval', 'assess'], 'self-assessments': ['selfassess', 'assess'],
  'surveys': ['surveys', 'assess'], 'competencies': ['competencies', 'assess'], 'expectations': ['expectations', 'assess'], 'awards': ['awards', 'assess'],
  'classlist': ['classlist', 'students'], 'groups': ['groups', 'students'], 'attendance': ['attendance', 'students'],
  'class-progress': ['progress', 'students'], 'seating-chart': ['seating', 'students'],
  'news': ['news', 'communicate'], 'announcements': ['news', 'communicate'], 'discussions': ['discussions', 'communicate'], 'intelligent-agents': ['agents', 'communicate'],
  'course-offering-information': ['courseinfo', 'setup'], 'navigation-and-themes': ['navthemes', 'setup'], 'homepages': ['home', 'setup'],
  'widgets': ['widgets', 'setup'], 'tools': ['tools', 'setup'], 'manage-files': ['managefiles', 'setup'],
  'import-export-copy-components': ['importexport', 'setup'], 'manage-dates': ['managedates', 'setup'],
  'availability-date-defaults': ['datedefaults', 'setup'], 'broken-links': ['brokenlinks', 'setup'], 'locations': ['locations', 'setup']
};
export const originalAdminUrl = ou => `/d2l/lp/cmc/main.d2l?ou=${ou}`;
/* Reads the course's own Course Administration page, so the list always matches what this
   person's role may use in this course. Returns [{ key, name, href, icon, group }]. */
export async function loadCourseTools(ou) {
  const r = await fetch(originalAdminUrl(ou), { credentials: 'include' });
  if (!r.ok) throw new Error('Course Administration page returned ' + r.status);
  const doc = new DOMParser().parseFromString(await r.text(), 'text/html');
  const seen = new Set(), out = [];
  doc.querySelectorAll('a[href]').forEach(a => {
    const href = a.getAttribute('href'), name = a.textContent.replace(/\s+/g, ' ').trim();
    if (!name || !href || /^javascript:|^#/.test(href) || !a.parentElement || !a.parentElement.querySelector('img')) return;
    const key = toolKey(name);
    if (seen.has(key)) return; seen.add(key);
    const [icon, group] = TOOL_CATALOG[key] || ['generic', 'other'];
    out.push({ key, name, href: new URL(href, location.origin).href, icon, group, newWindow: a.getAttribute('target') === '_blank' });
  });
  return out;
}
/* Groups for display: settings order, then "Other tools" for anything unassigned */
export function arrangeTools(tools, adminCfg) {
  const a = merge(DEFAULT_CONFIG.admin, adminCfg || {}), hidden = new Set(a.hidden || []);
  const groups = (a.groups && a.groups.length ? a.groups : ADMIN_GROUPS).map(g => ({ ...g, tools: [] }));
  const other = { id: 'other', name: 'Other tools', tools: [] };
  tools.forEach(t => {
    if (hidden.has(t.key)) return;
    const gid = (a.assign && a.assign[t.key]) || t.group;
    (groups.find(g => g.id === gid) || other).tools.push(t);
  });
  groups.forEach(g => g.tools.sort((x, y) => x.name.localeCompare(y.name)));
  return [...groups, other].filter(g => g.tools.length);
}

// Friendly course name: on toolkit pages (portal, Course Admin), show cfg.brand.courseTitle in place of the
// course code in Brightspace's header. Brightspace's own name is unchanged and shows when you point at it.
// The pages run inside Brightspace's page on the same site, which is what makes this possible.
export function applyCourseTitle(cfg) {
  const want = ((cfg.brand && cfg.brand.courseTitle) || '').trim();
  let top; try { if (!window.frameElement) return; top = window.top.document; } catch (e) { return; }
  let tries = 0;
  const run = () => {
    const a = top.querySelector('.d2l-navigation-s-title-container a.d2l-navigation-s-link');
    if (!a) { if (++tries < 40) setTimeout(run, 250); return; }
    centreTitle(top);
    if (!a.dataset.officialName) a.dataset.officialName = a.textContent.trim();
    const official = a.dataset.officialName;
    a.textContent = want || official;
    a.title = want ? official : '';
    if (want && top.title.includes(official)) top.title = top.title.replace(official, want);
  };
  run();
}

// Centre the course name between the logo and the icons, and centre the navbar links under the top row
function centreTitle(top) {
  const mh = top.querySelector('d2l-labs-navigation-main-header');
  if (mh && mh.shadowRoot && !mh.shadowRoot.querySelector('#portal-title-centre')) {
    const s = top.createElement('style'); s.id = 'portal-title-centre';
    s.textContent = '.d2l-labs-navigation-header-container>slot[name=left]{flex:1 1 auto!important;min-width:0;display:flex}' +
                    '.d2l-labs-navigation-header-container>div{flex:0 0 12px!important}';
    mh.shadowRoot.appendChild(s);
  }
  if (!top.getElementById('portal-title-centre')) {
    const s = top.createElement('style'); s.id = 'portal-title-centre';
    s.textContent = 'd2l-labs-navigation-main-header .d2l-labs-navigation-header-left,.d2l-navigation-s-header-logo-area{flex:1 1 auto!important;min-width:0;display:flex!important}' +
                    '.d2l-navigation-s-title-container{flex:1 1 auto!important;min-width:0;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
                    '.d2l-navigation-s-title-divider{display:none!important}' +
                    '.d2l-navigation-s-main-wrapper{justify-content:center!important;width:100%!important}';   // navbar links centred under the top row
    top.head.appendChild(s);
    [50, 600].forEach(ms => setTimeout(() => { try { top.defaultView.dispatchEvent(new Event('resize')); } catch (e) {} }, ms));   // let the navbar re-measure
  }
}

/* ---------- Themes ----------
   A theme is a set of colours (and optionally a mark and a Brightspace header logo). Built-in themes are
   generic; a school or board adds its own as theme-<id>.json files in the portal folder, listed in themes.json.
   Applying a theme copies its values into the settings, so a teacher can still change anything afterwards. */
export const THEMES = [
  { id: 'classic', name: 'Classic blue', note: 'The toolkit default. Calm and familiar.',
    colors: { primary: '#006fbf', accent: '#006fbf', background: '#f4f6f9', surface: '#ffffff', text: '#1f2933', stripe: [], navbar: '' } },
  { id: 'navy-orange', name: 'Navy and orange', note: 'Dark navy with a bright orange accent.',
    colors: { primary: '#0b2341', accent: '#fa5409', background: '#f4f6f9', surface: '#ffffff', text: '#1f2933', stripe: [], navbar: '' } },
  { id: 'forest', name: 'Forest', note: 'Deep green with a warm gold accent.',
    colors: { primary: '#1f5d3a', accent: '#c98a00', background: '#f3f6f2', surface: '#ffffff', text: '#1d2a22', stripe: ['#1f5d3a', '#3f8f5c', '#c98a00'], navbar: '' } },
  { id: 'plum', name: 'Plum', note: 'Purple with a raspberry accent.',
    colors: { primary: '#4b2a6b', accent: '#d6336c', background: '#f6f4f8', surface: '#ffffff', text: '#241c2c', stripe: ['#4b2a6b', '#8a4fb3', '#d6336c'], navbar: '' } },
  { id: 'charcoal', name: 'Charcoal', note: 'Neutral greys with a teal accent. Lets the content stand out.',
    colors: { primary: '#2b2f36', accent: '#138a7e', background: '#f3f4f6', surface: '#ffffff', text: '#1f2328', stripe: [], navbar: '' } }
];
export const THEMES_FILE = 'themes.json';   // optional list of theme files in this folder: ["theme-hdsb.json", ...]
let themeCache = null;
export async function loadThemes(force) {
  if (themeCache && !force) return themeCache;
  const list = THEMES.map(t => ({ ...t, builtIn: true }));
  try {
    const r = await fetch(THEMES_FILE, { cache: 'no-store', credentials: 'include' });
    if (r.ok) {
      const files = (await r.json()).filter(f => typeof f === 'string' && /^[\w.-]+\.json$/.test(f));
      for (const f of files) {
        try {
          const t = await (await fetch(f, { cache: 'no-store', credentials: 'include' })).json();
          if (isObj(t) && t.id && isObj(t.colors)) { const i = list.findIndex(x => x.id === t.id); const item = { ...t, file: f }; i >= 0 ? (list[i] = item) : list.push(item); }
        } catch (e) { /* skip a broken theme file */ }
      }
    }
  } catch (e) {}
  return (themeCache = list);
}
// The settings with a theme's look applied. Content settings (labels, layout, admin) are left alone.
export function applyTheme(cfg, t) {
  const patch = { theme: t.id, colors: { ...DEFAULT_CONFIG.colors, ...t.colors } };
  if (isObj(t.brand)) patch.brand = { ...(t.brand.mark ? { mark: t.brand.mark, showMarkInHeader: true } : {}), ...(t.brand.logoLayout ? { logoLayout: t.brand.logoLayout } : {}) };
  patch.brightspace = { logo: (isObj(t.brightspace) && t.brightspace.logo) || '' };
  return merge(cfg, patch);
}
// A theme file made from the current settings, for sharing
export function themeFromConfig(cfg, id, name, note) {
  const t = { toolkitTheme: 1, id, name, note: note || '', colors: { ...cfg.colors } };
  if (cfg.brightspace && cfg.brightspace.logo) t.brightspace = { logo: cfg.brightspace.logo };
  return t;
}
const previewKey = () => 'toolkitThemePreview.' + (courseContext().ou || '');
export function themePreview() {
  try { const p = JSON.parse(localStorage.getItem(previewKey()) || 'null'); if (p && p.until > Date.now()) return p; localStorage.removeItem(previewKey()); } catch (e) {}
  return null;
}
export function setThemePreview(id, hours = 3) {
  try { id ? localStorage.setItem(previewKey(), JSON.stringify({ id, until: Date.now() + hours * 3600e3 })) : localStorage.removeItem(previewKey()); } catch (e) {}
}

// Brightspace's own header on toolkit pages: optional navbar colour, stripe along the top, and logo.
// Only what the settings ask for changes; with none of them set, Brightspace's theme shows as it is.
export function applyBrightspaceTheme(cfg) {
  let top; try { if (!window.frameElement) return; top = window.top.document; } catch (e) { return; }
  const k = cfg.colors || {}, nav = hex(k.navbar), stripe = stripeCss(k.stripe), logo = cfg.brightspace && cfg.brightspace.logo;
  const ctx = courseContext();
  let st = top.getElementById('toolkit-bs-theme');
  if (!st) { st = top.createElement('style'); st.id = 'toolkit-bs-theme'; top.head.appendChild(st); }
  let css = '';
  if (nav) {
    const fg = onColour(nav);
    css += `d2l-labs-navigation-main-footer,d2l-labs-navigation-main-footer.d2l-branding-navigation-background-color,.d2l-branding-navigation-background-color{background-color:${nav}!important}` +
           `.d2l-navigation-s-main-wrapper{--d2l-branding-navigation-foreground-color:${fg};color:${fg}}`;
  }
  st.textContent = css;
  // The line along the very top is drawn inside the navigation component's own shadow DOM
  let bandTries = 0;
  const band = () => {
    const nav = top.querySelector('d2l-labs-navigation'), b = nav && nav.shadowRoot && nav.shadowRoot.querySelector('d2l-labs-navigation-band');
    if (!b || !b.shadowRoot) { if (++bandTries < 40) setTimeout(band, 250); return; }
    let bs = b.shadowRoot.getElementById('toolkit-band');
    if (!bs) { bs = top.createElement('style'); bs.id = 'toolkit-band'; b.shadowRoot.appendChild(bs); }
    bs.textContent = stripe ? `:host{background:${stripe} top/100% 4px no-repeat,#ffffff!important}` : '';
  };
  if (stripe || top.querySelector('d2l-labs-navigation')) band();
  let tries = 0;
  const swapLogo = () => {
    const el = top.querySelector('d2l-labs-navigation-link-image.d2l-navigation-s-logo');
    if (!el) { if (++tries < 40) setTimeout(swapLogo, 250); return; }
    if (el.dataset.officialSrc === undefined) el.dataset.officialSrc = el.getAttribute('src') || '';
    el.setAttribute('src', logo && ctx.folderUrl ? ctx.folderUrl + logo : el.dataset.officialSrc);
  };
  if (logo || top.querySelector('d2l-labs-navigation-link-image[data-official-src]')) swapLogo();
}

/* ---------- Compact Brightspace header (setting: brightspace.compactHeader) ----------
   Toolkit pages run in Brightspace's own page on the same site, so it can tighten the header and navbar
   around it: same links and icons, about half the height. Only on toolkit pages (portal, Course Admin); reloading anything
   else in Brightspace shows the normal header. */
export function compactBrightspace(cfg) {
  if (!cfg || (cfg.brightspace && cfg.brightspace.compactHeader === false)) return;
  let top; try { if (!window.frameElement) return; top = window.top.document; } catch (e) { return; }
  const add = (root, id, css) => { if (!root || root.querySelector('#' + id)) return false; const s = top.createElement('style'); s.id = id; s.textContent = css; root.appendChild(s); return true; };
  let tries = 0;
  const run = () => {
    const mh = top.querySelector('d2l-labs-navigation-main-header'), mf = top.querySelector('d2l-labs-navigation-main-footer');
    if (!mh || !mh.shadowRoot || !mf || !mf.shadowRoot) { if (++tries < 40) setTimeout(run, 250); return; }
    add(mh.shadowRoot, 'portal-compact', '.d2l-labs-navigation-header-container{height:44px!important;min-height:0!important}');
    add(mf.shadowRoot, 'portal-compact', '.d2l-labs-navigation-centerer{height:auto!important}:host{min-height:0!important}');
    add(top.head, 'portal-compact',
      'd2l-labs-navigation-main-header .d2l-labs-navigation-header-left,d2l-labs-navigation-main-header .d2l-labs-navigation-header-right,' +
      'd2l-labs-navigation-main-header .d2l-navigation-s-header-logo-area,d2l-labs-navigation-main-header .d2l-navigation-s-course-menu{height:44px!important}' +
      '.d2l-navigation-s-main-wrapper{height:36px!important;min-height:0!important}' +
      'd2l-labs-navigation-link-image.d2l-navigation-s-logo{max-height:30px!important}');
    [50, 500, 1500].forEach(ms => setTimeout(() => { try { window.top.dispatchEvent(new Event('resize')); } catch (e) {} }, ms));
  };
  run();
}

