// Big AI Brain kitchen: serves the next planned meals from _kitchen/menu.json, a few per day.
// Run by .github/workflows/kitchen.yml (daily) or by hand:  BRAIN_ADMIN_TOKEN=... node _tools/kitchen.mjs [count]
// Stateless: meals the brain already ate come back as "duplicate" and are skipped, so the menu is simply worked
// through in order. Stops early on repeated errors. Never prints the token.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const API = process.env.BRAIN_API || 'https://api.bigaibrain.com';
const TOKEN = process.env.BRAIN_ADMIN_TOKEN || '';
const WANT = Math.max(1, Math.min(25, parseInt(process.argv[2] || process.env.MEALS_PER_DAY || '10', 10)));
if (TOKEN.length < 16) { console.error('BRAIN_ADMIN_TOKEN missing'); process.exit(1); }

const menu = JSON.parse(fs.readFileSync(path.join(ROOT, '_kitchen', 'menu.json'), 'utf8'));
const sleep = ms => new Promise(r => setTimeout(r, ms));
let eaten = 0, dup = 0, refused = 0, errors = 0;
const served = [];

for (const m of menu) {
  if (eaten >= WANT || errors >= 4) break;
  const body = JSON.stringify({ kind: m.kind, prompt: m.prompt, answer: m.answer, nickname: m.nickname || 'All of Humanity', source: m.source || 'public' });
  try {
    const r = await fetch(API + '/api/admin/feed', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Admin-Token': TOKEN }, body });
    const j = await r.json().catch(() => ({}));
    if (j.ok) { eaten++; served.push(m.prompt); }
    else if (j.status === 'duplicate') dup++;
    else if (r.status === 400) { refused++; console.log('refused by filter:', m.prompt, '-', j.message); }
    else { errors++; console.log('error', r.status, m.prompt); }
  } catch (e) { errors++; console.log('network error:', e.message); }
  await sleep(1200);
}

const left = menu.length - dup - eaten - refused;
console.log(`eaten ${eaten}, already eaten ${dup}, refused ${refused}, errors ${errors}, left on the menu about ${left}`);
if (eaten) {
  const title = `Daily meal: ${eaten} new things from All of Humanity 🥗`;
  const bodyTxt = `Today I ate: ${served.slice(0, 5).join('; ')}${served.length > 5 ? '; and more' : ''}. I study them tonight.`;
  await fetch(API + '/api/admin/journey', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Admin-Token': TOKEN }, body: JSON.stringify({ title, body: bodyTxt.slice(0, 590) }) }).catch(() => {});
}
if (left <= 20) console.log('::warning::The kitchen menu is almost empty. Add more meals to _kitchen/menu.json.');
if (errors >= 4) process.exit(1);
