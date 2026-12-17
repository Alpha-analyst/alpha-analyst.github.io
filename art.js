// Original character art for Alpha Analyst, drawn as inline SVG.
// Alpha (the analyst), Sigma (his pocket drone) and the episode foes are all
// designed for this page. No existing characters or franchise art are used.

const INK = "#0a0a0a";
const SPOT = "var(--spot)";
// Alpha is an original chibi kid analyst designed for this page: a big round head,
// fluffy bangs with one arrow-shaped curl that points up like a rising chart,
// oversized blue glasses, a blue hoodie and a calculator he never puts down.
const SKIN = "#f6d1b4";
const CHEEK = "#ff9aa8";

// Shapes shared by the drawing and the silhouette.
const P = {
  body: "M118 482 C116 372 150 300 200 296 C250 300 284 372 282 482 Z",
  ears: "M112 212 Q92 208 96 234 Q102 256 122 248 Z M288 212 Q308 208 304 234 Q298 256 278 248 Z",
  face: "M108 212 C108 150 150 124 200 124 C250 124 292 150 292 212 C292 262 254 298 200 298 C146 298 108 262 108 212 Z",
  hair: "M106 204 C96 124 148 94 200 94 C252 94 304 124 294 204 L282 178 L270 196 L258 160 L240 180 L226 150 L208 176 L192 148 L174 178 L160 154 L146 190 L130 164 Z",
  curl: "M194 98 C184 78 194 62 214 54 L206 46 L232 44 L228 70 L220 62 C206 70 204 84 208 98 Z",
};

/** Alpha, the kid analyst. `mode`: "full" (with calculator and hologram chart) or "head". */
export function alphaSVG({ mode = "full", title = "Alpha, the analyst" } = {}) {
  const viewBox = mode === "head" ? "88 36 224 272" : "40 20 380 470";
  const eye = (cx) => `
      <circle cx="${cx}" cy="218" r="27" fill="#fff" fill-opacity=".55" stroke="${SPOT}" stroke-width="6"/>
      <ellipse cx="${cx}" cy="220" rx="11" ry="15" fill="${INK}" stroke="none"/>
      <circle cx="${cx - 4}" cy="213" r="5" fill="#fff" stroke="none"/>
      <circle cx="${cx + 4}" cy="227" r="2.4" fill="#fff" stroke="none"/>`;
  return `<svg class="art art-alpha" viewBox="${viewBox}" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
  <g stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
    ${mode === "full" ? `
    <!-- stubby legs and sneakers -->
    <path fill="#fff" d="M162 470 L162 488 L194 488 L194 470 Z M206 470 L206 488 L238 488 L238 470 Z"/>
    <path fill="var(--sfx)" d="M154 484 Q154 474 176 476 Q198 476 198 490 L154 490 Z M202 490 Q202 476 224 476 Q246 474 246 484 L246 490 Z"/>
    <!-- blue hoodie with a yellow alpha -->
    <path fill="${SPOT}" d="${P.body}"/>
    <path fill="none" stroke="var(--sfx)" stroke-width="5" d="M184 310 L182 342 M216 310 L218 342"/>
    <!-- the calculator he never puts down -->
    <g transform="rotate(-6 200 404)">
      <rect x="152" y="350" width="96" height="108" rx="12" fill="#f3f3f3"/>
      <rect x="163" y="361" width="74" height="24" rx="4" fill="#cdeccc" stroke-width="3"/>
      <text x="231" y="380" font-size="17" font-family="'Dela Gothic One', Impact, sans-serif" text-anchor="end" stroke="none" fill="${INK}">+12%</text>
      <g stroke-width="3" fill="#fff">
        <rect x="164" y="394" width="18" height="14" rx="3"/><rect x="191" y="394" width="18" height="14" rx="3"/><rect x="218" y="394" width="18" height="14" rx="3" fill="var(--sfx)"/>
        <rect x="164" y="414" width="18" height="14" rx="3"/><rect x="191" y="414" width="18" height="14" rx="3"/><rect x="218" y="414" width="18" height="14" rx="3" fill="var(--sfx)"/>
        <rect x="164" y="434" width="18" height="14" rx="3"/><rect x="191" y="434" width="18" height="14" rx="3"/><rect x="218" y="434" width="18" height="14" rx="3" fill="${SPOT}"/>
      </g>
    </g>
    <circle cx="150" cy="412" r="14" fill="${SKIN}"/><circle cx="252" cy="404" r="14" fill="${SKIN}"/>
    <circle cx="276" cy="460" r="11" fill="var(--sfx)" stroke-width="4"/>
    <text x="276" y="466" font-size="15" font-family="serif" text-anchor="middle" stroke="none" fill="${INK}">α</text>` : ""}
    <!-- big round head -->
    <path fill="${SKIN}" d="${P.ears}"/>
    <path fill="${SKIN}" d="${P.face}"/>
    <ellipse cx="138" cy="254" rx="15" ry="9" fill="${CHEEK}" fill-opacity=".75" stroke="none"/>
    <ellipse cx="262" cy="254" rx="15" ry="9" fill="${CHEEK}" fill-opacity=".75" stroke="none"/>
    <!-- fluffy bangs and the arrow curl -->
    <path fill="${INK}" d="${P.curl}"/>
    <path fill="${INK}" d="${P.hair}"/>
    <path fill="none" stroke="${SPOT}" stroke-width="5" d="M146 128 Q170 112 196 110 M220 110 Q244 114 262 128"/>
    <!-- thin, cheerful brows above the glasses -->
    <path fill="none" stroke-width="4" d="M150 180 Q164 172 178 178 M222 178 Q236 172 250 180"/>
    <!-- oversized glasses, big shiny eyes -->
    ${eye(166)}
    ${eye(234)}
    <path fill="none" stroke="${SPOT}" stroke-width="6" d="M193 216 Q200 208 207 216"/>
    <path fill="none" stroke-width="3" d="M139 214 L118 208 M261 214 L282 208"/>
    <!-- tiny nose, huge grin -->
    <path fill="none" stroke-width="3" d="M198 244 Q201 248 204 244"/>
    <path fill="#7a1d2a" stroke-width="4" d="M172 258 Q200 298 228 258 Z"/>
    <path fill="#fff" stroke="none" d="M177 261 L223 261 L220 268 L180 268 Z"/>
    <path fill="#ff7b8a" stroke="none" d="M186 278 Q200 292 214 278 Q200 270 186 278 Z"/>
    ${mode === "full" ? `
    <!-- hologram chart, his power -->
    <g transform="rotate(-8 360 300)">
      <rect x="300" y="236" width="112" height="96" rx="6" fill="${SPOT}" fill-opacity=".16" stroke="${SPOT}" stroke-width="3"/>
      <path fill="none" stroke="${SPOT}" stroke-width="3" d="M312 312 L334 296 L350 304 L372 270 L398 256"/>
      <g stroke-width="2.5">
        <line x1="322" y1="266" x2="322" y2="300"/><rect x="317" y="276" width="10" height="16" fill="#fff"/>
        <line x1="344" y1="262" x2="344" y2="292"/><rect x="339" y="268" width="10" height="16" fill="${INK}"/>
        <line x1="366" y1="252" x2="366" y2="284"/><rect x="361" y="258" width="10" height="18" fill="#fff"/>
        <line x1="388" y1="244" x2="388" y2="270"/><rect x="383" y="248" width="10" height="14" fill="#fff"/>
      </g>
    </g>` : ""}
  </g>
  ${mode === "full" ? `<g class="sigma-in-hero" transform="translate(74 300) scale(.9)">${sigmaInner()}</g>` : ""}
</svg>`;
}

function sigmaInner() {
  return `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
    <path fill="none" d="M-22 -36 Q0 -48 22 -36 M-14 -42 L-14 -30 M14 -42 L14 -30" />
    <line x1="0" y1="-24" x2="0" y2="-36"/>
    <rect x="-28" y="-24" width="56" height="48" rx="14" fill="#fff"/>
    <rect x="-18" y="-14" width="36" height="28" rx="6" fill="${SPOT}"/>
    <text x="0" y="8" font-size="22" font-family="serif" text-anchor="middle" fill="#fff" stroke="none">σ</text>
    <path fill="none" d="M-28 6 L-38 12 M28 6 L38 12"/>
  </g>`;
}

/** Sigma, the pocket drone. */
export function sigmaSVG(title = "Sigma, Alpha's drone") {
  return `<svg class="art art-sigma" viewBox="-44 -52 88 84" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">${sigmaInner()}</svg>`;
}

// Small seeded random so each foe keeps its own shape on every visit.
function seeded(str) {
  let h = 2166136261;
  for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

function escapeXML(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
}

/** An ink-blob foe with a glyph on its body. Shape is derived from the slug. */
export function foeSVG({ slug, glyph, name }) {
  const rand = seeded(slug);
  const points = 14;
  const pts = [];
  for (let i = 0; i < points; i++) {
    const a = (i / points) * Math.PI * 2;
    const spike = i % 2 === 0 ? 1 : 0.78 + rand() * 0.12;
    const r = (78 + rand() * 22) * spike;
    pts.push([100 + Math.cos(a) * r, 108 + Math.sin(a) * r * 0.92]);
  }
  // Smooth closed path through the points.
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < points; i++) {
    const p = pts[i];
    const n = pts[(i + 1) % points];
    const mx = (p[0] + n[0]) / 2;
    const my = (p[1] + n[1]) / 2;
    d += ` Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
  }
  d += " Z";
  const tilt = (rand() * 16 - 8).toFixed(1);
  const g = escapeXML(glyph);
  const size = g.length > 2 ? 30 : 40;
  return `<svg class="art art-foe" viewBox="0 0 200 210" role="img" aria-label="${escapeXML(name)}, this episode's villain" xmlns="http://www.w3.org/2000/svg">
  <g transform="rotate(${tilt} 100 108)">
    <path d="${d}" fill="${INK}" stroke="${INK}" stroke-width="4"/>
    <path d="M58 80 L88 92 M142 80 L112 92" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="76" cy="100" rx="13" ry="10" fill="#fff"/><circle cx="80" cy="101" r="5" fill="var(--danger)"/>
    <ellipse cx="124" cy="100" rx="13" ry="10" fill="#fff"/><circle cx="120" cy="101" r="5" fill="var(--danger)"/>
    <path d="M78 126 L88 120 L98 128 L108 120 L118 128 L124 122" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>
    <text x="100" y="${168 + (size === 30 ? -2 : 0)}" font-size="${size}" font-family="'Dela Gothic One', Impact, sans-serif" text-anchor="middle" fill="var(--sfx)">${g}</text>
  </g>
</svg>`;
}

/** A silhouette used for episodes still in production. */
export function silhouetteSVG(title = "An episode still in production") {
  return `<svg class="art art-silhouette" viewBox="40 20 380 470" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
    <g fill="${INK}" stroke="${INK}" stroke-width="5" stroke-linejoin="round">
      <path d="${P.body}"/><path d="${P.ears}"/><path d="${P.face}"/><path d="${P.curl}"/><path d="${P.hair}"/>
    </g>
    <text x="236" y="300" font-size="120" font-family="'Dela Gothic One', Impact, sans-serif" text-anchor="middle" fill="var(--sfx)">?</text>
  </svg>`;
}
