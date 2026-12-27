import { alphaSVG, sigmaSVG, foeSVG, silhouetteSVG } from "./art.js";

const $ = (sel, root = document) => root.querySelector(sel);
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/** Validates the data and adds episode numbers. Exported for the tests. */
export function prepare(data) {
  const problems = [];
  const arcIds = new Set(data.arcs.map((a) => a.id));
  const slugs = new Set();
  data.episodes.forEach((ep, i) => {
    const where = `episode ${i + 1} (${ep.slug || "no slug"})`;
    if (!ep.slug || !/^[a-z0-9-]+$/.test(ep.slug)) problems.push(`${where}: slug must be lower-case letters, digits and hyphens`);
    if (slugs.has(ep.slug)) problems.push(`${where}: slug is used twice`);
    slugs.add(ep.slug);
    if (!arcIds.has(ep.arc)) problems.push(`${where}: arc "${ep.arc}" is not in the arcs list`);
    if (!["aired", "upcoming"].includes(ep.status)) problems.push(`${where}: status must be "aired" or "upcoming"`);
    if (!ep.title) problems.push(`${where}: title is missing`);
    if (ep.status === "aired") {
      for (const key of ["repo", "problem", "hero", "recap"]) if (!ep[key]) problems.push(`${where}: ${key} is missing`);
      if (!ep.foe?.name || !ep.foe?.glyph || !ep.foe?.line) problems.push(`${where}: foe needs name, glyph and line`);
      if (!Array.isArray(ep.build) || ep.build.length === 0) problems.push(`${where}: build needs at least one line`);
      if (!ep.result?.value || !ep.result?.label) problems.push(`${where}: result needs value and label`);
    } else if (!ep.teaser) problems.push(`${where}: an upcoming episode needs a teaser`);
    for (const key of ["repo", "live"]) if (ep[key] && !/^https:\/\//.test(ep[key])) problems.push(`${where}: ${key} must start with https://`);
    if (ep.cover && !/^covers\/[a-z0-9-]+\.webp$/.test(ep.cover)) problems.push(`${where}: cover must be covers/<name>.webp`);
  });
  const episodes = data.episodes.map((ep, i) => ({ ...ep, number: i + 1 }));
  return { ...data, episodes, problems };
}

function renderCover(series, episodes) {
  const aired = episodes.filter((e) => e.status === "aired");
  const upcoming = episodes.length - aired.length;
  $("#cover-season").textContent = `Season ${series.season}: ${aired.length} episodes aired${upcoming ? `, ${upcoming} in production` : ""}`;
  $("#cover-sub").textContent = series.subtitle;
  $("#cover-log").textContent = series.logline;
  $("#cover-kana").textContent = series.katakana;
  $("#cover-art").insertAdjacentHTML("beforeend", `<div class="cover-hero">${alphaSVG({ mode: "full", title: "Alpha, the analyst, with Sigma the drone and a hologram price chart" })}</div>`);
  if (aired.length) {
    $("#start").href = `#ep-${aired[0].slug}`;
    $("#latest").href = `#ep-${aired[aired.length - 1].slug}`;
    $("#latest").textContent = `Watch the latest: episode ${aired[aired.length - 1].number}`;
  }
}

function renderGuide(arcs, episodes) {
  const html = arcs
    .map((arc) => {
      const eps = episodes.filter((e) => e.arc === arc.id);
      if (!eps.length) return "";
      return `<section class="arc" aria-labelledby="arc-${esc(arc.id)}">
        <div class="arc-head"><h3 id="arc-${esc(arc.id)}">${esc(arc.title)}</h3><p>${esc(arc.blurb)}</p></div>
        <ol class="arc-list" start="${eps[0].number}">
          ${eps
            .map(
              (e) => `<li><a class="guide-row ${e.status}" href="#ep-${esc(e.slug)}">
                <span class="gr-num" aria-hidden="true">${e.number}</span>
                <span class="gr-title">${esc(e.title)}</span>
                <span class="gr-meta">${e.status === "aired" ? esc(e.result.value) : "Coming soon"}</span>
              </a></li>`
            )
            .join("")}
        </ol>
      </section>`;
    })
    .join("");
  $("#guide-list").innerHTML = html;
}

function repoName(url) {
  return url ? url.replace("https://github.com/", "") : "";
}

function renderEpisode(ep, prev, arcTitle) {
  if (ep.status !== "aired") {
    return `<article class="ep ep-upcoming" id="ep-${esc(ep.slug)}" data-number="${ep.number}" data-title="${esc(ep.title)}" aria-labelledby="t-${esc(ep.slug)}">
      <div class="panel p-title">
        <p class="ep-num"><span class="ep-num-word">Episode</span> <span class="ep-num-big">${ep.number}</span></p>
        <p class="ep-arc">${esc(arcTitle)}</p>
        <h2 class="ep-title" id="t-${esc(ep.slug)}">${esc(ep.title)}</h2>
      </div>
      <div class="panel p-soon">
        <div class="soon-art">${silhouetteSVG()}</div>
        <div class="soon-text">
          <p class="caption">Next time on Alpha Analyst</p>
          <p class="soon-teaser">${esc(ep.teaser)}</p>
          <p class="soon-status">In production. This episode airs when the repo ships.</p>
        </div>
      </div>
    </article>`;
  }

  const previously = prev && prev.status === "aired" ? `<p class="previously">Previously: Alpha ${esc(prev.recap)}.</p>` : `<p class="previously">Where it all starts.</p>`;
  const links = [
    `<a class="btn btn-ink" href="${esc(ep.repo)}" rel="noopener">Read the code on GitHub</a>`,
    ep.live ? `<a class="btn btn-spot" href="${esc(ep.live)}" rel="noopener">${esc(ep.liveLabel || "Open the live app")}</a>` : "",
  ].join("");

  const cover = ep.cover
    ? `<figure class="panel p-cover"><img src="${esc(ep.cover)}" width="1280" height="720" loading="lazy" decoding="async" alt="Cover for episode ${ep.number}, ${esc(ep.title)}: Alpha faces ${esc(ep.foe.name)}."></figure>`
    : "";
  return `<article class="ep${ep.cover ? " has-cover" : ""}" id="ep-${esc(ep.slug)}" data-number="${ep.number}" data-title="${esc(ep.title)}" aria-labelledby="t-${esc(ep.slug)}">
    ${cover}
    <div class="panel p-title">
      <p class="ep-num"><span class="ep-num-word">Episode</span> <span class="ep-num-big">${ep.number}</span></p>
      <p class="ep-arc">${esc(arcTitle)}</p>
      <h2 class="ep-title" id="t-${esc(ep.slug)}">${esc(ep.title)}</h2>
      ${previously}
    </div>

    <div class="panel p-foe">
      <p class="caption">${esc(ep.problem)}</p>
      <div class="foe-row">
        <div class="foe-art">${foeSVG({ slug: ep.slug, glyph: ep.foe.glyph, name: ep.foe.name })}</div>
        <div class="bubble bubble-foe"><p>${esc(ep.foe.line)}</p><span class="speaker">${esc(ep.foe.name)}</span></div>
      </div>
    </div>

    <div class="panel p-hero">
      <div class="hero-row">
        <div class="hero-art">${alphaSVG({ mode: "head", title: "Alpha" })}</div>
        <div class="bubble bubble-hero"><p>${esc(ep.hero)}</p><span class="speaker">Alpha</span></div>
      </div>
      <h3 class="moves-title">What Alpha built</h3>
      <ul class="moves">${ep.build.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
    </div>

    <div class="panel p-result">
      <div class="result-inner">
        <p class="sfx" aria-hidden="true">${esc(ep.result.sfx || "")}</p>
        <p class="result-value">${esc(ep.result.value)}</p>
        <p class="result-label">${esc(ep.result.label)}</p>
        <ul class="powers" aria-label="Skills used">${(ep.powers || []).map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      </div>
      <div class="result-sigma">${sigmaSVG()}</div>
    </div>

    <div class="ep-links">
      ${links}
      <span class="repo-name">${esc(repoName(ep.repo))}</span>
    </div>
  </article>`;
}

function renderAuthor(series) {
  const a = series.author;
  $("#author").innerHTML = `<div class="author-inner">
    <div class="author-art">${alphaSVG({ mode: "head", title: "Alpha" })}</div>
    <div>
      <h2 id="author-title">Behind Alpha: ${esc(a.name)}</h2>
      <p>${esc(a.role)}, based in ${esc(a.city)}. Alpha is the version of me that ships one project at a time. Every episode on this page is real work you can open, run and check.</p>
      <p class="author-links">
        <a class="btn btn-ink" href="${esc(a.github)}" rel="noopener">See all repos on GitHub</a>
        <a class="btn btn-paper" href="${esc(a.linkedin)}" rel="noopener">Connect on LinkedIn</a>
      </p>
    </div>
  </div>`;
}

function wireNavigation() {
  const eps = [...document.querySelectorAll(".ep")];
  const now = $("#bar-now");
  const prevBtn = $("#prev");
  const nextBtn = $("#next");
  let current = -1;

  const update = () => {
    // The current episode is the last one whose top has passed a third of the screen.
    const line = window.innerHeight * 0.33;
    let idx = -1;
    eps.forEach((el, i) => {
      if (el.getBoundingClientRect().top <= line) idx = i;
    });
    if (idx !== current) {
      current = idx;
      now.textContent = idx < 0 ? "Cover" : `Episode ${eps[idx].dataset.number}: ${eps[idx].dataset.title}`;
      prevBtn.disabled = idx < 0;
      nextBtn.disabled = idx >= eps.length - 1;
      nextBtn.textContent = idx < 0 ? "Start episode 1" : "Next episode";
    }
    const max = document.documentElement.scrollHeight - window.innerHeight;
    $("#progress").style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
  };

  const go = (i) => {
    if (i < 0) return window.scrollTo({ top: 0, behavior: smooth() });
    const el = eps[Math.min(i, eps.length - 1)];
    el.scrollIntoView({ behavior: smooth(), block: "start" });
    try { history.replaceState(null, "", `#${el.id}`); } catch { /* some embedded viewers block this */ }
    el.querySelector("h2")?.focus({ preventScroll: true });
  };
  prevBtn.addEventListener("click", () => go(current - 1));
  nextBtn.addEventListener("click", () => go(current + 1));
  document.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || /input|textarea|select/i.test(e.target.tagName)) return;
    if (e.key === "ArrowRight") go(current + 1);
    if (e.key === "ArrowLeft") go(current - 1);
  });
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  eps.forEach((el) => el.querySelector("h2")?.setAttribute("tabindex", "-1"));
  update();

  // Open a deep link such as #ep-dcf-valuation after the episodes exist.
  if (location.hash.startsWith("#ep-")) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

const smooth = () => (matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");

async function main() {
  let raw = globalThis.__EPISODES__;
  if (!raw) try {
    const res = await fetch("episodes.json", { cache: "no-cache" });
    if (!res.ok) throw new Error(`episodes.json answered ${res.status}`);
    raw = await res.json();
  } catch (err) {
    $("#episodes").innerHTML = `<p class="load-error">The episodes could not load (${esc(err.message)}). Open this page through a web server, for example <code>python3 -m http.server</code>, or visit <a href="https://github.com/Alpha-analyst">github.com/Alpha-analyst</a>.</p>`;
    return;
  }
  const data = prepare(raw);
  if (data.problems.length) console.warn("episodes.json problems:\n" + data.problems.join("\n"));
  const arcTitle = Object.fromEntries(data.arcs.map((a) => [a.id, a.title]));
  renderCover(data.series, data.episodes);
  renderGuide(data.arcs, data.episodes);
  $("#episodes").innerHTML = data.episodes.map((ep, i) => renderEpisode(ep, data.episodes[i - 1], arcTitle[ep.arc])).join("");
  renderAuthor(data.series);
  wireNavigation();
  document.body.classList.add("ready");
}

if (typeof document !== "undefined") main();
