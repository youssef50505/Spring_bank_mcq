"use strict";

const test = require("node:test");
const assert = require("node:assert");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const DIST = path.join(ROOT, "dist");
const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{231A}-\u{23FF}\u{FE0F}\u{20E3}]/u;

function build() {
  execFileSync(process.execPath, ["build.mjs"], { cwd: ROOT, stdio: "pipe" });
  return fs.readFileSync(path.join(DIST, "index.html"), "utf8");
}

const html = build();
const source = fs.readFileSync(path.join(ROOT, "spring_boot_questions.html"), "utf8");

test("all 248 questions keep their options, answer and explanation", () => {
  assert.strictEqual((html.match(/class="question-block"/g) || []).length, 248);
  assert.strictEqual((html.match(/class="options"/g) || []).length, 248);
  assert.strictEqual((html.match(/class="answer-text"/g) || []).length, 248);
  assert.strictEqual((html.match(/class="explanation-text"/g) || []).length, 248);
  assert.strictEqual((html.match(/class="question-number"/g) || []).length, 248);
});

test("the old deployed path still gets the same page", () => {
  const legacy = fs.readFileSync(path.join(DIST, "spring_boot_questions.html"), "utf8");
  assert.strictEqual(legacy, html);
});

test("the page asks for nothing outside itself and runs no script", () => {
  const remote = html.match(/(?:src|href)="https?:\/\/[^"]+"/g);
  assert.strictEqual(remote, null, `remote assets: ${remote}`);
  assert.strictEqual((html.match(/<script/g) || []).length, 0);
});

test("the interface carries no emoji", () => {
  const hits = source.match(EMOJI);
  assert.strictEqual(hits, null, `the source contains ${hits && [...new Set(hits)].join(" ")}`);
  assert.strictEqual(html.match(EMOJI), null);
});

test("the build minifies without dropping Arabic content", () => {
  assert.ok(html.length < source.length * 0.85, "the page is barely minified");
  assert.ok(!html.includes("<!--"));
  assert.ok(html.includes("بنك أسئلة اختبار سبرينج بوت"));
  assert.ok(html.includes("عدد الأسئلة: 248 سؤال"));
  assert.ok(html.trim().endsWith("</html>"));
});

test("the source file is untouched by the build", () => {
  const again = execFileSync(process.execPath, ["build.mjs"], { cwd: ROOT, stdio: "pipe" });
  assert.ok(again.length >= 0);
  assert.strictEqual(fs.readFileSync(path.join(ROOT, "spring_boot_questions.html"), "utf8"), source);
});
