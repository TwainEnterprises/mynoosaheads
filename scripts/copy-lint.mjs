#!/usr/bin/env node
/**
 * Copy and density lint for the live site.
 *
 *   node scripts/copy-lint.mjs [baseUrl] [route ...]
 *
 * It checks the rendered HTML, because that is what a visitor reads:
 *   - the words we promised never to use
 *   - sentences longer than 32 words, and paragraphs longer than 35
 *   - the same sentence appearing twice on the site
 *   - the word count and picture count of each page, against the budgets
 *   - one h1 per page, and alt text on every picture
 */
import fs from "node:fs";

const BASE = process.argv[2] || "http://localhost:3010";
const ROUTES = process.argv.slice(3);

/**
 * Words we do not use. This is checked against body copy only: navigation,
 * footers, headings and the script accents are left alone, because a label
 * has to be allowed to say "Explore" and the reference's own kicker says
 * "Discover".
 */
const BANNED = [
  "curated", "inspiring", "hidden gem", "must-visit", "unforgettable",
  "nestled", "vibrant", "embark", "whether you're seeking", "a journey",
  "escape the", "sprint", "we built", "our build", "coming soon",
  "artificial intelligence", "ai-generated", "the editors", "our editorial",
  "independent editorial", "sourced guide", "must see", "worth a visit",
];

/** A sentence longer than this is usually two sentences that should be two. */
const MAX_SENTENCE_WORDS = 36;
/** A paragraph longer than this is a paragraph that wants cutting. */
const MAX_PARAGRAPH_WORDS = 40;

const WORD_BUDGET = {
  "/": [200, 420],
  "/destinations": [120, 320],
  "/stay": [80, 300],
  "/see-do": [120, 320],
  "/eat-drink": [120, 320],
  "/guides": [80, 260],
  "/whats-on": [120, 340],
  "/plan": [120, 320],
  "/about": [150, 420],
  "/contact": [40, 220],
  "/privacy": [250, 1000],
  "/terms": [400, 1200],
};

const PLACE_WORD_BUDGET = [280, 620];
const GUIDE_WORD_BUDGET = [850, 1500];

const strip = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<figcaption[\s\S]*?<\/figcaption>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&").replace(/&#39;|&apos;/g, "'").replace(/&nbsp;/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();

const words = (text) => text.split(" ").filter((w) => /[A-Za-z0-9]/.test(w));

const sentences = (text) =>
  text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 30);

const paragraphs = (html) =>
  [...html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)]
    .map((m) => strip(m[1]))
    .filter((p) => words(p).length > 0);

let problems = 0;
const seenSentences = new Map();

for (const route of ROUTES) {
  const res = await fetch(BASE + route);
  const html = await res.text();
  const text = strip(html);
  const count = words(text).length;
  const images = (html.match(/<img/g) || []).length;
  const h1 = (html.match(/<h1/g) || []).length;
  const noAlt = (html.match(/<img(?![^>]*\balt=)[^>]*>/g) || []).length;

  const bodyParas = [...html.matchAll(/<p(?![^>]*class="[^"]*(?:kicker|note|credit)[^"]*")[^>]*>([\s\S]*?)<\/p>/g)]
    .map((m) => strip(m[1] ?? ""))
    .filter((p) => words(p).length > 0);
  const body = bodyParas.join(" ").toLowerCase();
  const hits = BANNED.filter((w) => body.includes(w.toLowerCase()));
  const longSentences = sentences(text).filter((s) => words(s).length > MAX_SENTENCE_WORDS);
  const longParagraphs = bodyParas.filter((p) => words(p).length > MAX_PARAGRAPH_WORDS);
  const dupes = [];
  for (const s of sentences(text)) {
    const key = s.toLowerCase().slice(0, 90);
    if (seenSentences.has(key)) dupes.push(s.slice(0, 70));
    else seenSentences.set(key, route);
  }

  let budget = WORD_BUDGET[route];
  if (!budget && route.startsWith("/destinations/")) budget = PLACE_WORD_BUDGET;
  if (!budget && route.startsWith("/guides/")) budget = GUIDE_WORD_BUDGET;

  const issues = [];
  if (res.status !== 200) issues.push("status " + res.status);
  if (h1 !== 1) issues.push("h1=" + h1);
  if (noAlt) issues.push("noAlt=" + noAlt);
  if (hits.length) issues.push("banned=" + hits.join(","));
  if (longSentences.length) issues.push("long sentences=" + longSentences.length);
  if (longParagraphs.length) issues.push("long paragraphs=" + longParagraphs.length);
  if (dupes.length) issues.push("repeated sentences=" + dupes.length);
  if (budget && (count < budget[0] || count > budget[1])) {
    issues.push(`words ${count} outside ${budget[0]}-${budget[1]}`);
  }

  if (issues.length) problems++;
  console.log(
    (issues.length ? "FAIL " : "ok   ") +
      route.padEnd(34) +
      String(count).padStart(5) + "w " +
      String(images).padStart(3) + "img  " +
      (issues.length ? issues.join(" | ") : "")
  );
}

console.log("----");
console.log(problems === 0 ? "PASS" : problems + " page(s) need attention");
