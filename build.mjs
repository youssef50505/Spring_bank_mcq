#!/usr/bin/env node
/**
 * Production build for a single-file page.
 *
 * The CSS is inline and there is no JavaScript, so the build minifies the HTML
 * with html-minifier-terser and writes dist/index.html, plus a copy under the
 * old file name so the existing Vercel URL keeps working. The source is never
 * rewritten.
 */
import { minify } from 'html-minifier-terser';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(ROOT, 'dist');
const SOURCE = 'spring_boot_questions.html';
// The deployed page used to live at this path; keep it alive.
const LEGACY_NAME = 'spring_boot_questions.html';
const QUESTIONS = 248;

const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{231A}-\u{23FF}\u{FE0F}\u{20E3}]/u;
const gzip = (buffer) => zlib.gzipSync(buffer, { level: 9 }).length;

async function build() {
  await fsp.rm(OUT, { recursive: true, force: true });
  await fsp.mkdir(OUT, { recursive: true });

  const source = fs.readFileSync(path.join(ROOT, SOURCE), 'utf8');

  const remote = source.match(/(?:src|href)="https?:\/\/[^"]+"/g);
  if (remote) throw new Error(`the page loads remote assets: ${remote.join(', ')}`);
  const emoji = source.match(EMOJI);
  if (emoji) throw new Error(`the interface contains emoji: ${[...new Set(emoji)].join(' ')}`);

  const count = (source.match(/class="question-block"/g) || []).length;
  if (count !== QUESTIONS) throw new Error(`expected ${QUESTIONS} questions, found ${count}`);

  // Backticked tokens are inline code: turn them into real <code dir="ltr"> elements
  // so the Latin run is isolated from the surrounding RTL text and the @ stays in
  // front of the annotation name instead of being reordered to the end.
  const CODE_CSS = [
    'code[dir="ltr"]{direction:ltr;unicode-bidi:isolate;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;',
    'font-size:.92em;background:#eef0ff;color:#3b3f8f;padding:.05em .3em;border-radius:4px;',
    'overflow-wrap:anywhere;white-space:normal}',
  ].join('');
  const inlineCode = (text) => text.replace(/`([^`\n]+)`/g, '<code dir="ltr">$1</code>');
  const withCode = inlineCode(source).replace('</style>', CODE_CSS + '</style>');

  const html = await minify(withCode, {
    collapseWhitespace: true,
    conservativeCollapse: true,
    removeComments: true,
    minifyCSS: true,
    removeRedundantAttributes: true,
    useShortDoctype: true,
  });

  for (const marker of ['question-block', 'options', 'answer-text', 'explanation-text']) {
    const before = (source.match(new RegExp(marker, 'g')) || []).length;
    const after = (html.match(new RegExp(marker, 'g')) || []).length;
    if (before !== after) throw new Error(`minification lost ${before - after} "${marker}" blocks`);
  }

  await fsp.writeFile(path.join(OUT, 'index.html'), html);
  await fsp.writeFile(path.join(OUT, LEGACY_NAME), html);

  const sourceBytes = Buffer.byteLength(source);
  const builtBytes = Buffer.byteLength(html);
  const gz = gzip(fs.readFileSync(path.join(OUT, 'index.html')));
  console.log('file                        source      built      gzip');
  console.log(
    `${'index.html'.padEnd(26)} ${String(sourceBytes).padStart(9)}  ${String(builtBytes).padStart(9)}  ${String(gz).padStart(8)}`
  );
  const saved = Math.round((1 - builtBytes / sourceBytes) * 100);
  console.log(`\ntotal ${sourceBytes} -> ${builtBytes} bytes (${saved}% smaller), ${gz} bytes gzipped`);
  console.log(`${QUESTIONS} questions, no scripts, no external requests`);
  console.log(`build written to ${path.relative(ROOT, OUT)}/ (index.html + ${LEGACY_NAME})`);
}

build().catch((error) => {
  console.error(error.message || error);
  process.exit(1);
});
