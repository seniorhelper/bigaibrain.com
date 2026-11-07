export default {
  slug: 'ai-overviews-small-business-what-google-says',
  title: 'How to show up in Google AI Overviews: what Google says',
  description: 'Google says there is no special trick for AI Overviews or AI Mode. Here is what it does ask for, and a plain checklist for a small business site.',
  date: '2026-11-07',
  answer: `There is no secret setting. Google's own documentation says there are "no additional requirements to appear in AI Overviews or AI Mode, nor other special optimizations necessary." If your page is indexed and can show a snippet in regular search, it is eligible. What helps is the same boring work that always helped.`,
  body: `
<h2>What Google actually says</h2>
<p>Google's page on <a href="https://developers.google.com/search/docs/appearance/ai-features" rel="noopener">AI features and your website</a> is short and blunt. To be shown as a supporting link in an AI Overview or AI Mode answer, a page has to be indexed and eligible to appear in Search with a snippet. That's it for requirements. The same page says you don't need "new machine readable files, AI text files, or markup," and that there's no special schema.org structured data you must add.</p>
<p>It also warns that nothing is guaranteed: indexing and serving aren't promised even for pages that meet every requirement. So anyone selling a guaranteed AI Overview placement is selling something Google itself says can't be guaranteed.</p>
<h2>The checklist Google gives you</h2>
<p>Google's best-practice list for these features reads like ordinary SEO. Here it is in plain words, with what it means for a small business:</p>
<ul>
<li><b>Let Google crawl you.</b> Check that robots.txt, your host and any CDN aren't blocking Googlebot. A surprising number of "we don't show up" problems start here.</li>
<li><b>Link your pages together.</b> Internal links are how Google finds and understands your content. Every service page should be reachable from your menu or another page.</li>
<li><b>Put the important stuff in text.</b> Prices, hours, service areas and answers belong in real page text, not only inside images or PDFs.</li>
<li><b>Make the page pleasant.</b> Google lists page experience as a best practice. Fast, readable on a phone, no popups covering the answer.</li>
<li><b>Match your markup to what people see.</b> If you use structured data, it has to agree with the visible page.</li>
<li><b>Keep Business Profile and Merchant Center current</b> if you use them.</li>
<li><b>Verify the site in Search Console.</b> That's where you find indexing problems.</li>
</ul>
<h2>How to see whether it's working</h2>
<p>Google says AI Overview and AI Mode traffic is counted in the Search Console Performance report under the "Web" search type. There's no separate AI report to wait for. Watch the queries and pages that gain impressions, and compare before and after you improve a page.</p>
<h2>What we'd do first (our opinion, not Google's)</h2>
<ol>
<li>Open each important page with a one or two sentence direct answer, the way this post does. It's good for people skimming and gives any system an easy passage to quote.</li>
<li>Write headings as the real questions customers ask.</li>
<li>Put your real specifics in: prices or ranges, timelines, service area, who does the work.</li>
<li>Fix the crawl and indexing basics before anything fancy.</li>
</ol>
<p>That's the whole strategy. It's not glamorous, which is the point. For the related decision about AI company crawlers, see <a href="/blog/block-or-allow-ai-crawlers-robots-txt/">should you block or allow AI crawlers</a>.</p>
`,
  sources: [
    { name: 'Google Search Central: AI features and your website', url: 'https://developers.google.com/search/docs/appearance/ai-features' },
    { name: 'Google Search Central: Creating helpful, reliable, people-first content', url: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content' },
  ],
};
