export default {
  slug: 'block-or-allow-ai-crawlers-robots-txt',
  title: 'Block or allow AI crawlers? A robots.txt guide',
  description: 'OpenAI, Anthropic and Google each run separate bots for training, search and user requests. What each does and what blocking it costs you.',
  date: '2026-11-07',
  answer: `Most small businesses that want to be found should allow the search bots (OAI-SearchBot, Claude-SearchBot, Googlebot) and decide separately about the training bots (GPTBot, ClaudeBot, Google-Extended). Blocking a search bot can remove you from that product's answers; blocking a training bot is a different choice.`,
  body: `
<h2>One company, several bots</h2>
<p>The mistake we see most is treating "AI crawler" as one thing. The big providers split their bots by job, and each has its own robots.txt name. Here is what each company's own documentation says.</p>
<h2>OpenAI</h2>
<p>OpenAI's <a href="https://developers.openai.com/api/docs/bots" rel="noopener">bots page</a> lists three:</p>
<ul>
<li><b>OAI-SearchBot</b> surfaces sites in ChatGPT's search features. If you block it, your site "will not be shown in ChatGPT search answers, though can still appear as navigational links."</li>
<li><b>GPTBot</b> crawls content that may be used to train OpenAI's generative AI foundation models. Blocking it signals your content shouldn't be used for training.</li>
<li><b>ChatGPT-User</b> handles user-initiated actions, such as visiting a page when someone asks a question. OpenAI notes robots.txt rules may not apply to these, and that it doesn't decide whether content appears in Search.</li>
</ul>
<p>OpenAI says changes can take about 24 hours to take effect for search.</p>
<h2>Anthropic</h2>
<p>Anthropic's <a href="https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler" rel="noopener">help article</a> describes three bots: <b>ClaudeBot</b> (collects content that could help train its models), <b>Claude-User</b> (fetches pages when a user's question calls for it) and <b>Claude-SearchBot</b> (improves search result quality). Blocking the last two may reduce your visibility in user-directed search results. Anthropic honors the Crawl-delay directive, and advises against blocking by IP address because it can stop the bot from reading your robots.txt at all.</p>
<h2>Google</h2>
<p><b>Google-Extended</b> is a separate token that manages whether content Google crawls may be used to train future Gemini models and for grounding in Gemini Apps and Vertex AI. Google's <a href="https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers" rel="noopener">crawler documentation</a> says it "does not impact a site's inclusion in Google Search nor is it used as a ranking signal in Google Search." AI Overviews fall under normal Search eligibility, per Google's <a href="https://developers.google.com/search/docs/appearance/ai-features" rel="noopener">AI features page</a>, which also says you can limit what shows in Search with nosnippet, max-snippet or noindex.</p>
<h2>A sensible default for a local business</h2>
<pre>User-agent: OAI-SearchBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Googlebot
Allow: /

# Your call: training bots
User-agent: GPTBot
Disallow: /

User-agent: ClaudeBot
Disallow: /
</pre>
<p>That example lets search products find and cite you while opting out of training use. It's one reasonable choice, not the only one. This site allows all of them, because Big AI Brain's whole idea is that knowledge should be given on purpose, and publishing openly is part of the mission. Your business may feel differently, and that's fine.</p>
<h2>Caveats</h2>
<ul>
<li>robots.txt is a request that well-behaved bots honor. It isn't a lock.</li>
<li>Bot names and policies change. Re-read the pages above before you edit, and test your file after.</li>
<li>Copying a block list from a forum can quietly remove you from a search product. Know what each line does.</li>
</ul>
<p>Related: <a href="/blog/ai-overviews-small-business-what-google-says/">what Google says about AI Overviews</a>.</p>
`,
  sources: [
    { name: 'OpenAI: Overview of OpenAI crawlers', url: 'https://developers.openai.com/api/docs/bots' },
    { name: 'Anthropic: Does Anthropic crawl data from the web, and how can site owners block the crawler?', url: 'https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler' },
    { name: 'Google: Common crawlers (Google-Extended)', url: 'https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers' },
    { name: 'Google Search Central: AI features and your website', url: 'https://developers.google.com/search/docs/appearance/ai-features' },
  ],
};
