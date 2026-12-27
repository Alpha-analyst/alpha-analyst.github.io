// Checks episodes.json before it goes live: run with `node --test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { prepare } from "../app.js";
import { alphaSVG, foeSVG, sigmaSVG, silhouetteSVG } from "../art.js";

const data = JSON.parse(readFileSync(new URL("../episodes.json", import.meta.url), "utf8"));

test("episodes.json has no problems", () => {
  const { problems } = prepare(data);
  assert.deepEqual(problems, []);
});

test("episodes are numbered in the order they appear", () => {
  const { episodes } = prepare(data);
  episodes.forEach((ep, i) => assert.equal(ep.number, i + 1));
});

test("aired episodes come before upcoming ones", () => {
  const statuses = data.episodes.map((e) => e.status);
  const firstUpcoming = statuses.indexOf("upcoming");
  if (firstUpcoming >= 0) assert.ok(statuses.slice(firstUpcoming).every((s) => s === "upcoming"));
});

test("every repo and live link is a GitHub, GitHub Pages, Colab or Streamlit address", () => {
  const ok = /^https:\/\/(github\.com\/Alpha-analyst\/|alpha-analyst\.github\.io\/|colab\.research\.google\.com\/github\/Alpha-analyst\/|[a-z0-9-]+\.streamlit\.app)/;
  for (const ep of data.episodes) for (const key of ["repo", "live"]) if (ep[key]) assert.match(ep[key], ok, `${ep.slug} ${key}`);
});

test("the validator catches a broken episode", () => {
  const broken = structuredClone(data);
  broken.episodes.push({ slug: "Bad Slug", arc: "nowhere", status: "aired", title: "" });
  const { problems } = prepare(broken);
  assert.ok(problems.length >= 4, problems.join("\n"));
});

test("art renders valid-looking SVG and escapes glyphs", () => {
  for (const svg of [alphaSVG(), alphaSVG({ mode: "head" }), sigmaSVG(), silhouetteSVG(), foeSVG({ slug: "x", glyph: "<&>", name: "T" })]) {
    assert.match(svg, /^<svg[\s\S]*<\/svg>$/);
  }
  assert.ok(foeSVG({ slug: "x", glyph: "<&>", name: "T" }).includes("&lt;&amp;&gt;"));
  assert.equal(foeSVG({ slug: "same", glyph: "a", name: "n" }), foeSVG({ slug: "same", glyph: "a", name: "n" }));
});

test("every cover file exists", () => {
  for (const ep of data.episodes) if (ep.cover) assert.ok(existsSync(new URL(`../${ep.cover}`, import.meta.url)), `${ep.slug}: ${ep.cover} is missing`);
});
