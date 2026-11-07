export default {
  slug: 'llms-txt-explained-does-it-help',
  title: 'llms.txt explained: should your site have one?',
  description: 'llms.txt is a proposed file that gives AI agents a short map of your site. What it is, what Google says, and when it is worth ten minutes.',
  date: '2026-11-07',
  answer: `llms.txt is a community proposal, not a search-engine standard. Google's AI features guidance says you don't need AI text files to appear in AI Overviews. A small one is cheap and harmless, but it should never replace real pages, a sitemap or good internal links.`,
  body: `
<h2>What it is</h2>
<p>The <a href="https://llmstxt.org/" rel="noopener">llms.txt proposal</a> was published by Jeremy Howard of Answer.AI on September 3, 2024. It describes a Markdown file at your site root that gives AI agents a short, curated overview of the site with links to the detail. The format is simple: an H1 with the site name (the only required part), a blockquote summary, optional notes, then H2 sections holding lists of links, with an "Optional" section for things that can be skipped when space is tight.</p>
<p>The proposal's own text says it is open for community input. It does not claim search engines have adopted it. It points to adoption by documentation platforms and many sites, but that's different from a search engine reading it for ranking.</p>
<h2>What Google says</h2>
<p>Google's <a href="https://developers.google.com/search/docs/appearance/ai-features" rel="noopener">AI features guidance</a> says you don't need to create "new machine readable files, AI text files, or markup" to appear in AI Overviews or AI Mode. That page doesn't name llms.txt specifically, so be careful what you claim: Google hasn't said llms.txt is penalized, only that nothing like it is required. Treat any seller promising rankings from llms.txt with suspicion.</p>
<h2>So is it worth doing?</h2>
<p>For some sites, yes, as a small courtesy:</p>
<ul>
<li><b>Documentation and developer sites.</b> The proposal was built for agents that need to find the right doc page quickly. That's where it fits best.</li>
<li><b>Any site where you want to hand an AI tool a clean summary.</b> Writing the file forces you to state in a few sentences what your business is, which is useful on its own.</li>
<li><b>Not as a substitute</b> for a sitemap, internal links or clear page text. Those are what Google's guidance actually points at.</li>
</ul>
<h2>A ten-minute version</h2>
<pre># Your Business Name

&gt; One or two sentences: what you do, where, and for whom.

## Services
- [Service one](https://example.com/service-one/): what it covers and typical price range
- [Service two](https://example.com/service-two/): ...

## Helpful guides
- [How much does X cost](https://example.com/guides/cost/): ...

## Optional
- [About us](https://example.com/about/)
</pre>
<p>Only list pages that exist, only say things you can back up, and update it when your site changes. Big AI Brain has one at <a href="/llms.txt">/llms.txt</a>, which we treat as a nice-to-have, not a ranking tactic. We have no data showing it changes our traffic, and we won't pretend otherwise.</p>
<p>Next: <a href="/blog/block-or-allow-ai-crawlers-robots-txt/">which AI bots to allow in robots.txt</a>.</p>
`,
  sources: [
    { name: 'The /llms.txt file (llmstxt.org)', url: 'https://llmstxt.org/' },
    { name: 'Google Search Central: AI features and your website', url: 'https://developers.google.com/search/docs/appearance/ai-features' },
  ],
};
