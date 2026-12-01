// Big AI Brain blog generator. Node 18+, no dependencies.
//   node _tools/bab.mjs build   -> render every _content/posts/*.mjs, rebuild blog index, home list, feed.xml, sitemap, llms.txt posts
//   node _tools/bab.mjs check   -> sanity checks (sources, answer box, dates, banned patterns)
// Post spec: _content/posts/<slug>.mjs exporting default { slug,title,description,date,updated,answer,body,sources:[{name,url}] }
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const SITE = 'https://www.bigaibrain.com';
const POSTS_DIR = path.join(ROOT, '_content', 'posts');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fmt = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8').split('\r\n').join('\n');
const wr = (f, s) => { fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true }); fs.writeFileSync(path.join(ROOT, f), s); };

// Hand-made legacy posts (kept as they are; listed in indexes)
const LEGACY = [
  { slug: 'day-three-spinach-chlorella-and-a-library-card', title: 'Day three: spinach, chlorella and a library card', desc: 'Meal-driven neuron growth, the Library lobe opens, a crash we own up to, and the safeguards that keep a baby AI healthy.', date: '2026-10-14' },
  { slug: 'day-one-we-built-an-ai-from-scratch', title: "Day one: we built an AI from scratch, and it's adorable", desc: "What's inside Big AI Brain on its birthday, why it starts out dumb on purpose, and how you can help raise it.", date: '2026-10-12' },
  { slug: 'given-not-taken', title: 'Given, not taken: a different way to build an AI', desc: 'Why Big AI Brain only learns from knowledge people choose to give, how credit and consent work, and what it means for the future of the project.', date: '2026-10-12' },
  { slug: 'how-a-from-scratch-ai-learns', title: 'How a from-scratch AI actually learns (no PhD required)', desc: "A plain-English tour of Big AI Brain's learning loop: next-character prediction, the nightly study session, the report card, and how it grows new neurons.", date: '2026-10-12' },
];

async function loadPosts() {
  if (!fs.existsSync(POSTS_DIR)) return [];
  const out = [];
  for (const f of fs.readdirSync(POSTS_DIR).filter(f => f.endsWith('.mjs')).sort()) {
    const m = await import(pathToFileURL(path.join(POSTS_DIR, f)).href);
    out.push(m.default);
  }
  return out;
}

// Header/footer are lifted from a stable hand-made post so site chrome stays identical.
function chrome() {
  const t = rd('blog/given-not-taken/index.html');
  const headerStart = t.indexOf('<body>');
  const mainStart = t.indexOf('<main class="doc">');
  const mainEnd = t.indexOf('</main>') + '</main>'.length;
  const ga = t.slice(t.indexOf("<!-- GA4 -->"), t.indexOf("</head>"));
  const css = (t.match(/<link rel="stylesheet" href="[^"]*">/g) || ["<link rel=\"stylesheet\" href=\"/assets/style.css\">"]).join("\n");
  return { header: t.slice(headerStart, mainStart), footer: t.slice(mainEnd), ga, css };
}

function render(p, c, all) {
  const url = `${SITE}/blog/${p.slug}/`;
  const others = all.filter(o => o.slug !== p.slug).slice(0, 3);
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': url + '#webpage', url, name: `${p.title} | Big AI Brain Blog`, description: p.description, isPartOf: { '@id': SITE + '/#website' },
        breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: SITE + '/blog/' },
          { '@type': 'ListItem', position: 3, name: p.title, item: url } ] } },
      { '@type': 'BlogPosting', '@id': url + '#post', headline: p.title, description: p.description, datePublished: p.date, dateModified: p.updated || p.date,
        author: { '@type': 'Organization', name: 'Big AI Brain', '@id': SITE + '/#org' }, publisher: { '@id': SITE + '/#org' },
        image: SITE + '/assets/og-image.png', mainEntityOfPage: url,
        citation: p.sources.map(s => s.url) },
    ],
  };
  const sources = p.sources.map(s => `<li><a href="${esc(s.url)}" rel="noopener">${esc(s.name)}</a></li>`).join('\n');
  const more = others.length ? `<h2>Keep reading</h2>\n<ul>\n${others.map(o => `<li><a href="/blog/${o.slug}/">${esc(o.title)}</a></li>`).join('\n')}\n</ul>` : '';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(p.title)} | Big AI Brain Blog</title>
<meta name="description" content="${esc(p.description)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow">
<meta name="theme-color" content="#060a1a">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Big AI Brain">
<meta property="og:title" content="${esc(p.title)} | Big AI Brain Blog">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/assets/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="alternate" type="application/rss+xml" title="Big AI Brain Blog" href="/feed.xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet">
${c.css}
<script type="application/ld+json">
${JSON.stringify(ld)}
</script>
${c.ga}</head>
${c.header}<main class="doc"><div class="wrap">
<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> › <a href="/blog/">Blog</a> › ${esc(p.title)}</nav>
<p class="eyebrow">Brain blog · ${fmt(p.date)}${p.updated && p.updated !== p.date ? ' · Updated ' + fmt(p.updated) : ''}</p><h1>${esc(p.title)}</h1>
<p class="lead"><b>Short answer:</b> ${p.answer}</p>
${p.body}
<h2>Sources</h2>
<p>Every factual claim above comes from these pages, which we read on ${fmt(p.updated || p.date)}:</p>
<ul>
${sources}
</ul>
<p class="tiny"><i>How this post was made:</i> drafted with AI help from the sources listed above, then checked and published by the Big AI Brain team. Spot a mistake? Tell us through the Contact link below and we will fix it.</p>
${more}
<p><a href="/blog/">← All posts</a></p>
</div></main>${c.footer}`;
}

async function build() {
  const posts = (await loadPosts()).sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
  const c = chrome();
  for (const p of posts) wr(`blog/${p.slug}/index.html`, render(p, c, posts));

  const items = [
    ...posts.map(p => ({ slug: p.slug, title: p.title, desc: p.description, date: p.date })),
    ...LEGACY,
  ].sort((a, b) => b.date.localeCompare(a.date));

  const card = (i, short) => `<a class="post card" href="/blog/${i.slug}/"><time>${fmt(i.date)}</time><b>${esc(i.title)}</b><span>${esc(i.desc)}</span></a>`;

  // blog index
  let bi = rd('blog/index.html');
  bi = bi.replace(/<div class="posts">[\s\S]*?<\/div>\n<\/div><\/main>/, `<div class="posts">${items.map(i => card(i)).join('')}</div>\n</div></main>`);
  bi = bi.replace(/"blogPost": \[[^\]]*\]/, `"blogPost": [${items.map(i => `{"@id": "${SITE}/blog/${i.slug}/#post"}`).join(', ')}]`);
  bi = bi.replace(/"item": "\/blog\/"/, `"item": "${SITE}/blog/"`);
  if (!bi.includes('rel="alternate" type="application/rss+xml"')) bi = bi.replace('<link rel="icon"', '<link rel="alternate" type="application/rss+xml" title="Big AI Brain Blog" href="/feed.xml">\n<link rel="icon"');
  wr('blog/index.html', bi);

  // home: latest 3
  let h = rd('index.html');
  h = h.replace(/(<div class="posts">\n)[\s\S]*?(\n      <\/div>\n      <p><a href="\/blog\/">All posts)/, `$1${items.slice(0, 3).map(i => '        ' + card(i)).join('\n')}$2`);
  wr('index.html', h);

  // feed.xml
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>Big AI Brain Blog</title><link>${SITE}/blog/</link><description>Plain-English posts on SEO, AI search (AIO/GEO), agentic AI and the from-scratch AI the world feeds.</description><language>en-us</language>
${items.slice(0, 30).map(i => `<item><title>${esc(i.title)}</title><link>${SITE}/blog/${i.slug}/</link><guid>${SITE}/blog/${i.slug}/</guid><pubDate>${new Date(i.date + 'T12:00:00Z').toUTCString()}</pubDate><description>${esc(i.desc)}</description></item>`).join('\n')}
</channel></rss>
`;
  wr('feed.xml', feed);

  // sitemap: add/refresh blog URLs, blog index lastmod, feed not included
  let sm = rd('sitemap.xml');
  const newest = items[0].date;
  for (const p of posts) {
    const loc = `${SITE}/blog/${p.slug}/`;
    const entry = `  <url><loc>${loc}</loc><lastmod>${p.updated || p.date}</lastmod></url>\n`;
    const re = new RegExp(`  <url><loc>${loc.replace(/[/.]/g, '\\$&')}</loc>.*?</url>\\n`);
    sm = re.test(sm) ? sm.replace(re, entry) : sm.replace('</urlset>', entry + '</urlset>');
  }
  sm = sm.replace(/(<loc>https:\/\/www\.bigaibrain\.com\/blog\/<\/loc><lastmod>)[^<]*/, `$1${newest}`);
  wr('sitemap.xml', sm);

  // llms.txt: managed block of blog posts
  let l = rd('llms.txt');
  const block = `## Blog posts\n<!--BLOG-->\n${items.map(i => `- [${i.title}](${SITE}/blog/${i.slug}/): ${i.desc}`).join('\n')}\n<!--/BLOG-->\n`;
  l = /<!--BLOG-->/.test(l) ? l.replace(/## Blog posts\n<!--BLOG-->[\s\S]*<!--\/BLOG-->\n/, block) : l.trimEnd() + '\n\n' + block;
  wr('llms.txt', l);
  console.log(`built ${posts.length} posts, ${items.length} total in indexes`);
}

async function check() {
  const posts = await loadPosts();
  let bad = 0;
  const fail = m => { console.log('FAIL', m); bad++; };
  for (const p of posts) {
    const w = p.body.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
    if (w < 300) fail(`${p.slug}: only ${w} words (min 300)`);
    if (!p.answer || p.answer.length < 60) fail(`${p.slug}: missing answer`);
    if (p.sources.length < 1) fail(`${p.slug}: needs a source`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(p.date)) fail(`${p.slug}: bad date`);
    if (p.title.length > 62) fail(`${p.slug}: title ${p.title.length} chars`);
    if (p.description.length > 155) fail(`${p.slug}: description ${p.description.length} chars`);
    for (const s of p.sources) if (!/^https:\/\//.test(s.url)) fail(`${p.slug}: non-https source`);
    if (!p.body.includes('href="https://')) fail(`${p.slug}: body has no inline source link`);
    if (/in today's fast-paced|game-?changer|revolutioni[sz]e/i.test(p.body)) fail(`${p.slug}: filler phrase`);
  }
  console.log(bad ? `${bad} problem(s)` : `ok: ${posts.length} posts pass`);
  process.exit(bad ? 1 : 0);
}

const cmd = process.argv[2];
if (cmd === 'build') await build();
else if (cmd === 'check') await check();
else console.log('usage: node _tools/bab.mjs build|check');
