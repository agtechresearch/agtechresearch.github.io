#!/usr/bin/env node
/**
 * Sync weekly lab-meeting reviews from a published Google Sheets CSV.
 *
 * Source : one or more "Publish to web → CSV" URLs (env REVIEWS_CSV_URLS, newline/space separated)
 * Output : src/data/paperReviewsSheet.json  (merged with the static archive in paperReviews.ts)
 *
 * Expected header row (Korean; matched loosely, first row containing "리뷰 날짜"):
 *   리뷰 날짜 | 발표자 | 구분 | 제목 | 학술지 / 세미나 | 연도 | 주제 (Topic) | 발표 자료 | 원문 링크 | 웹사이트 공개
 * Required per row: 리뷰 날짜, 발표자, 제목, 발표 자료(URL).
 */
import { readFileSync, writeFileSync, appendFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(root, 'src/data/paperReviewsSheet.json');
const MEMBERS = path.join(root, 'src/data/members.ts');

const TOPICS = [
  'Crop & Pest Vision',
  'Robotics & Control',
  'Greenhouse & Energy',
  '3D & BEV Vision',
  'Time-Series & Smart Farming',
  'Generative AI & Diffusion',
];

const warnings = [];
const warn = (msg) => {
  warnings.push(msg);
  console.warn(`::warning::${msg}`);
};

// ---------- CSV (RFC 4180) ----------
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  text = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else quoted = false;
      } else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') {
      row.push(field);
      field = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else field += c;
  }
  if (field !== '' || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

// ---------- helpers ----------
const norm = (s) => (s ?? '').toString().replace(/\s+/g, '').toLowerCase();

const COLUMN_ALIASES = {
  date: ['리뷰날짜', '날짜', 'date'],
  presenter: ['발표자', 'presenter'],
  category: ['구분', 'category'],
  title: ['제목', 'title'],
  venue: ['학술지/세미나', '학술지', 'venue'],
  paperYear: ['연도', '논문연도', 'year'],
  topic: ['주제(topic)', '주제', 'topic'],
  reviewDocUrl: ['발표자료', '발표자료링크', 'slides'],
  paperUrl: ['원문링크', '원문/학위논문', '원문', 'paperurl'],
  publish: ['웹사이트공개', '공개', 'publish'],
};

function mapHeader(headerRow) {
  const idx = {};
  headerRow.forEach((h, i) => {
    const key = norm(h);
    for (const [field, aliases] of Object.entries(COLUMN_ALIASES)) {
      if (idx[field] === undefined && aliases.includes(key)) idx[field] = i;
    }
  });
  return idx;
}

function parseDate(raw) {
  const nums = (raw ?? '').match(/\d+/g);
  if (!nums || nums.length < 2) return null;
  const [y, m, d] = nums.map(Number);
  if (y < 2000 || y > 2100 || m < 1 || m > 12) return null;
  const mm = String(m).padStart(2, '0');
  if (!d) return { date: `${y}.${mm}`, year: y };
  if (d < 1 || d > 31) return null;
  return { date: `${y}.${mm}.${String(d).padStart(2, '0')}`, year: y };
}

const firstUrl = (raw) => (raw ?? '').match(/https?:\/\/\S+/)?.[0]?.replace(/[),.;]+$/, '');

function parseCategory(raw) {
  const k = norm(raw);
  if (!k) return 'paper';
  if (k.includes('학위') || k.includes('thesis') || k.includes('졸업')) return 'thesis';
  if (k.includes('세미나') || k.includes('강좌') || k.includes('seminar') || k.includes('발표')) return 'seminar';
  return 'paper';
}

function loadNameMap() {
  const src = readFileSync(MEMBERS, 'utf8');
  const map = new Map();
  const re = /name:\s*'([^']+)',\s*koreanName:\s*'([^']+)'/g;
  let m;
  while ((m = re.exec(src))) {
    const en = m[1].replace(/,\s*Ph\.D\.$/, '');
    const english = m[2] === '서현권' ? 'Prof. Hyun Kwon Suh' : en;
    map.set(norm(m[2]), english);
    map.set(norm(en), english);
  }
  return map;
}

const slug = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(' ')
    .filter((w) => w.length > 2 && !['the', 'and', 'for', 'with', 'from', 'using'].includes(w))
    .slice(0, 3)
    .join('-') || 'review';

async function isPubliclyViewable(url) {
  if (!/(drive|docs)\.google\.com/.test(url)) return true; // only Google links are checked
  try {
    const res = await fetch(url, { redirect: 'manual' });
    const loc = res.headers.get('location') ?? '';
    return !(res.status === 401 || res.status === 403 || loc.includes('accounts.google.com'));
  } catch {
    return true;
  }
}

// ---------- main ----------
const urls = (process.env.REVIEWS_CSV_URLS ?? '').split(/\s+/).filter(Boolean);
if (!urls.length) {
  console.log('REVIEWS_CSV_URLS is not set — nothing to sync.');
  process.exit(0);
}

const names = loadNameMap();
const items = [];
const seen = new Set();

for (const url of urls) {
  const res = await fetch(url, { redirect: 'follow' });
  const text = await res.text();
  if (!res.ok || /^\s*<!doctype html/i.test(text)) {
    console.error(`::error::CSV를 가져오지 못했습니다 (${res.status}): ${url}`);
    process.exit(1);
  }
  const rows = parseCsv(text);
  const headerAt = rows.findIndex((r) => r.some((c) => norm(c).includes('리뷰날짜')));
  if (headerAt < 0) {
    console.error(`::error::'리뷰 날짜' 헤더 행을 찾지 못했습니다: ${url}`);
    process.exit(1);
  }
  const col = mapHeader(rows[headerAt]);
  const get = (r, f) => (col[f] === undefined ? '' : (r[col[f]] ?? '').trim());

  for (let i = headerAt + 1; i < rows.length; i++) {
    const r = rows[i];
    const line = `${i + 1}행`;
    if (!r.some((c) => c.trim())) continue;
    if (/^(x|n|no|아니오|비공개)$/i.test(get(r, 'publish'))) continue;

    const d = parseDate(get(r, 'date'));
    const presenterRaw = get(r, 'presenter');
    const title = get(r, 'title');
    const reviewDocUrl = firstUrl(get(r, 'reviewDocUrl'));
    if (!d || !presenterRaw || !title || !reviewDocUrl) {
      warn(`${line} 건너뜀 — 날짜/발표자/제목/발표 자료 링크 중 빠진 값이 있습니다 (${title || '제목 없음'}).`);
      continue;
    }
    const presenter = names.get(norm(presenterRaw)) ?? presenterRaw;
    if (!names.has(norm(presenterRaw))) warn(`${line} 발표자 '${presenterRaw}'가 People 명단에 없어 그대로 표시합니다.`);

    const key = `${d.date}|${norm(presenter)}|${norm(title)}`;
    if (seen.has(key)) continue;
    seen.add(key);

    const item = {
      id: `${d.date.replaceAll('.', '-')}-${presenter.split(' ').pop().toLowerCase().replace(/[^a-z0-9]/g, '') || 'lab'}-${slug(title)}`,
      date: d.date,
      year: d.year,
      category: parseCategory(get(r, 'category')),
      title,
      presenter,
      reviewDocUrl,
    };
    const venue = get(r, 'venue');
    if (venue) item.venue = venue;
    const py = Number((get(r, 'paperYear').match(/\d{4}/) ?? [])[0]);
    if (py) item.paperYear = py;
    const topicRaw = get(r, 'topic');
    const topic = TOPICS.find((t) => norm(t) === norm(topicRaw));
    if (topic) item.topic = topic;
    else if (topicRaw) warn(`${line} 주제 '${topicRaw}'는 정해진 목록에 없어 비워둡니다.`);
    const paperUrl = firstUrl(get(r, 'paperUrl'));
    if (paperUrl) item.paperUrl = paperUrl;

    if (!(await isPubliclyViewable(reviewDocUrl)))
      warn(`${line} 발표 자료가 비공개로 보입니다 — '링크가 있는 모든 사용자'로 공유해 주세요: ${title}`);

    items.push(item);
  }
}

items.sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
const ids = new Map();
for (const it of items) {
  const n = ids.get(it.id) ?? 0;
  ids.set(it.id, n + 1);
  if (n) it.id = `${it.id}-${n + 1}`;
}

writeFileSync(OUT, JSON.stringify(items, null, 2) + '\n');
console.log(`Synced ${items.length} sheet entries → ${path.relative(root, OUT)}`);

if (process.env.GITHUB_STEP_SUMMARY) {
  const lines = [`### 랩미팅 리뷰 동기화`, `- 시트 항목: ${items.length}건`];
  if (warnings.length) lines.push('', '#### 확인 필요', ...warnings.map((w) => `- ${w}`));
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, lines.join('\n') + '\n');
}
if (warnings.length) writeFileSync(path.join(root, '.sync-warnings.md'), warnings.map((w) => `- ${w}`).join('\n') + '\n');
