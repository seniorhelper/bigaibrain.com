# Big AI Brain blog guide

Topics: SEO, AIO/GEO (showing up in AI answers) and agentic AI for small business. Queue: `_content/QUEUE.md`. Posts: `_content/posts/<slug>.mjs`. Generator: `node _tools/bab.mjs build` then `node _tools/bab.mjs check`.
(`_`-folders are not published by GitHub Pages' Jekyll build. Do NOT add a `.nojekyll` file or these become public.)

## Rules
- **Never invent** stats, quotes, people, reviewers, authors or dates. Every factual claim must come from a page you opened today, linked inline AND listed in `sources`. Search snippets don't count.
- **Prefer primary sources**: Google Search Central, OpenAI/Anthropic docs, schema.org, MCP site, W3C, NIST, OWASP. No competitor SEO blogs as the only source.
- **Answer first**: `answer` is 1-2 sentences that fully answer the title question.
- 300+ words of real substance, headings that are real questions, one table or checklist where it helps. No filler intros. Plain, human voice.
- **Label opinion** as opinion ("our take"). Say what we have not verified.
- No medical, legal, tax or investment advice. No claims that something guarantees rankings.
- The byline is the organization (Big AI Brain). Never create a person. Each post carries the "how this post was made" disclosure (the template adds it).
- Original wording only. No copying from sources beyond one short quote.
- One post per run, at most. Quality over volume (Google's scaled-content policy).
- Don't mention or link eyetoad.com in posts. The nofollow footer credit is the only link.

## Steps
1. Take the first `[todo]` in QUEUE.md.
2. Open every source listed (and search for any newer official page). Note exact facts and the date read.
3. Copy an existing `_content/posts/*.mjs` as the template; fields: slug, title (<=62 chars), description (<=155), date (YYYY-MM-DD), answer, body (HTML), sources.
4. Link 1-3 related posts inside the body.
5. `node _tools/bab.mjs build && node _tools/bab.mjs check`. Fix every FAIL.
6. Mark the queue line `[done YYYY-MM-DD]` and move it to Done.
7. Commit only the files you changed (post file, generated pages, blog/index.html, index.html, feed.xml, sitemap.xml, llms.txt, QUEUE.md). Push to main.
