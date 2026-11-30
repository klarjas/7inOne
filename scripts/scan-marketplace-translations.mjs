#!/usr/bin/env node
/**
 * Read-only Smart Translation Scanner for the 7inOne marketplace.
 *
 * Scans the existing i18n runtime, UI message dictionary, and marketplace
 * HTML for missing locale entries and untranslated-text candidates.
 * It does not edit source files or contact external translation services.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = process.cwd();
const FILES = {
  i18n: path.join(ROOT, 'frontend/public/marketplace/i18n.js'),
  app: path.join(ROOT, 'frontend/public/marketplace/app.js'),
  html: path.join(ROOT, 'frontend/public/marketplace/index.html')
};
const LOCALES = ['km', 'en', 'zh-CN'];
const hasKhmer = (value) => /[\u1780-\u17FF]/u.test(value);
const clean = (value) => String(value || '').replace(/\s+/g, ' ').trim();

function readRequired(file) {
  if (!fs.existsSync(file)) throw new Error(`Required file not found: ${path.relative(ROOT, file)}`);
  return fs.readFileSync(file, 'utf8');
}

function createI18nRuntime(source) {
  const window = {
    addEventListener() {},
    dispatchEvent() {},
    localStorage: { getItem() { return 'km'; }, setItem() {} },
    document: null
  };
  const context = vm.createContext({ window });
  new vm.Script(source, { filename: 'marketplace/i18n.js' }).runInContext(context);
  return window.SiteI18n;
}

function extractObjectLiteral(source, declaration) {
  const declarationIndex = source.indexOf(declaration);
  if (declarationIndex < 0) return null;
  const start = source.indexOf('{', declarationIndex);
  if (start < 0) return null;

  let depth = 0;
  let quote = null;
  let escaped = false;
  let lineComment = false;
  let blockComment = false;
  for (let index = start; index < source.length; index += 1) {
    const char = source[index];
    const next = source[index + 1];
    if (lineComment) {
      if (char === '\n') lineComment = false;
      continue;
    }
    if (blockComment) {
      if (char === '*' && next === '/') { blockComment = false; index += 1; }
      continue;
    }
    if (quote) {
      if (escaped) escaped = false;
      else if (char === '\\') escaped = true;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === '/' && next === '/') { lineComment = true; index += 1; continue; }
    if (char === '/' && next === '*') { blockComment = true; index += 1; continue; }
    if (char === '"' || char === "'" || char === '`') { quote = char; continue; }
    if (char === '{') depth += 1;
    if (char === '}') {
      depth -= 1;
      if (depth === 0) return source.slice(start, index + 1);
    }
  }
  return null;
}

function readMessageDictionary(appSource) {
  const literal = extractObjectLiteral(appSource, 'const MARKETPLACE_UI_MESSAGES');
  if (!literal) return {};
  try {
    return vm.runInNewContext('(' + literal + ')', Object.create(null), { timeout: 1000 });
  } catch (error) {
    throw new Error('Could not safely parse MARKETPLACE_UI_MESSAGES: ' + error.message);
  }
}

function scanHtml(html, i18n) {
  const references = [];
  const attributePattern = /\bdata-i18n(?:-attr)?\s*=\s*(["'])(.*?)\1/gs;
  for (const match of html.matchAll(attributePattern)) {
    if (match[0].startsWith('data-i18n-attr')) {
      for (const entry of match[2].split(';')) {
        const separator = entry.indexOf(':');
        if (separator > 0) references.push({ key: entry.slice(separator + 1).trim(), kind: 'attribute' });
      }
    } else {
      references.push({ key: match[2].trim(), kind: 'text' });
    }
  }

  const sourceWithoutNonUi = html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ');
  const candidates = [];
  const textNodePattern = />([^<>]+)</g;
  for (const match of sourceWithoutNonUi.matchAll(textNodePattern)) {
    const text = clean(match[1]);
    if (!text || !hasKhmer(text)) continue;
    const offset = match.index ?? 0;
    const line = html.slice(0, offset).split('\n').length;
    const context = html.slice(Math.max(0, offset - 180), offset);
    if (/data-i18n(?:-attr)?\s*=/.test(context.slice(context.lastIndexOf('<')))) continue;
    candidates.push({ line, text: text.slice(0, 140) });
  }

  const attributePattern = /\\b(title|placeholder|aria-label|alt)\\s*=\\s*(["'])(.*?)\\2/gs;
  for (const match of html.matchAll(attributePattern)) {
    if (!hasKhmer(match[3])) continue;
    const offset = match.index ?? 0;
    const tagStart = html.lastIndexOf('<', offset);
    const tag = html.slice(tagStart, offset);
    if (/data-i18n-attr\\s*=/.test(tag)) continue;
    candidates.push({
      line: html.slice(0, offset).split('\\n').length,
      text: `@${match[1]}: ${clean(match[3]).slice(0, 120)}`
    });
  }

  const missingReferences = references.filter(({ key }) =>
    key && LOCALES.some((locale) => {
      try { i18n.t(key, undefined, locale); return false; } catch { return true; }
    })
  );
  return { references, missingReferences, candidates };
}

function scanMessages(messages) {
  const missing = [];
  const sameAsSource = [];
  for (const [key, translations] of Object.entries(messages)) {
    for (const locale of ['en', 'zh-CN']) {
      const value = translations?.[locale];
      if (typeof value !== 'string' || !value.trim()) {
        missing.push({ key, locale });
      } else if (value.trim() === key.trim()) {
        sameAsSource.push({ key, locale });
      }
    }
  }
  return { count: Object.keys(messages).length, missing, sameAsSource };
}

function scanJavaScriptUiCandidates(appSource) {
  const candidates = [];
  const callPattern = /\\b(alert|confirm|prompt|showToast|showNotification|notify|toast)\\s*\\(\\s*(["'])(.*?)\\2/gs;
  for (const match of appSource.matchAll(callPattern)) {
    if (!hasKhmer(match[3])) continue;
    candidates.push({
      line: appSource.slice(0, match.index ?? 0).split('\\n').length,
      function: match[1],
      text: clean(match[3]).slice(0, 140)
    });
  }
  return candidates;
}

function main() {
  const i18nSource = readRequired(FILES.i18n);
  const appSource = readRequired(FILES.app);
  const htmlSource = readRequired(FILES.html);
  const i18n = createI18nRuntime(i18nSource);
  const messages = readMessageDictionary(appSource);
  const messageReport = scanMessages(messages);
  const htmlReport = scanHtml(htmlSource, i18n);
  const javascriptCandidates = scanJavaScriptUiCandidates(appSource);
  const catalogReport = Object.fromEntries(LOCALES.map((locale) => {
    const status = i18n.getCatalogStatus(locale);
    return [locale, { ready: status.ready, missingRequiredKeys: status.missing.length, missing: status.missing }];
  }));

  const result = {
    scanner: '7inOne Smart Translation Scanner',
    mode: 'read-only',
    catalogs: catalogReport,
    runtimeMessages: messageReport,
    html: {
      translationReferences: htmlReport.references.length,
      missingTranslationReferences: htmlReport.missingReferences,
      untranslatedKhmerCandidates: htmlReport.candidates.length,
      candidateSamples: htmlReport.candidates.slice(0, 30)
    },
    javascript: {
      untranslatedKhmerUiCandidates: javascriptCandidates.length,
      candidateSamples: javascriptCandidates.slice(0, 30)
    }
  };

  console.log('\n=== 7inOne Smart Translation Report ===');
  console.log('Mode: read-only (no source files changed)\n');
  console.log('Catalog readiness:');
  for (const [locale, status] of Object.entries(catalogReport)) {
    console.log(`  ${locale.padEnd(5)} ${status.ready ? 'READY' : 'INCOMPLETE'} — ${status.missingRequiredKeys} required key(s) missing`);
  }
  console.log(`\nRuntime message dictionary: ${messageReport.count} entries`);
  console.log(`  Missing English/Chinese values: ${messageReport.missing.length}`);
  console.log(`  Values identical to Khmer source (review candidates): ${messageReport.sameAsSource.length}`);
  console.log(`\nHTML translation references: ${htmlReport.references.length}`);
  console.log(`  References missing from one or more catalogs: ${htmlReport.missingReferences.length}`);
  console.log(`  Untranslated Khmer text/attribute candidates: ${htmlReport.candidates.length}`);
  console.log(`\\nJavaScript UI message candidates (alert/toast/confirm): ${javascriptCandidates.length}`);

  if (htmlReport.missingReferences.length) {
    console.log('\nMissing HTML references:');
    for (const item of htmlReport.missingReferences.slice(0, 40)) console.log(`  [${item.kind}] ${item.key}`);
  }
  if (messageReport.missing.length) {
    console.log('\nMissing runtime message values:');
    for (const item of messageReport.missing.slice(0, 40)) console.log(`  [${item.locale}] ${item.key}`);
  }
  if (htmlReport.candidates.length) {
    console.log('\nKhmer text candidates for manual review (heuristic; may include non-UI text):');
    for (const item of htmlReport.candidates.slice(0, 30)) console.log(`  L${item.line}: ${item.text}`);
  }

  if (process.argv.includes('--json')) console.log('\n' + JSON.stringify(result, null, 2));
  const hasBlockingIssues = messageReport.missing.length > 0 || htmlReport.missingReferences.length > 0;
  if (process.argv.includes('--strict') && hasBlockingIssues) process.exitCode = 1;
}

try {
  main();
} catch (error) {
  console.error('[translation:scan] ' + error.message);
  process.exitCode = 1;
}
