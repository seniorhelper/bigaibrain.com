export default {
  slug: 'structured-data-rules-small-business-sites',
  title: 'Schema markup rules every small business site should follow',
  description: 'Structured data can help search engines read your page, but Google sets firm rules. Match the visible text, skip fake reviews, expect no guarantees.',
  date: '2026-11-07',
  answer: `Add structured data only for things a visitor can actually see on the page, and never to fake reviews or misstate who you are. Google says markup can make a page eligible for rich results but doesn't guarantee them, and doesn't present markup as required for ranking.`,
  body: `
<h2>The rules, from Google's own page</h2>
<p>Google's <a href="https://developers.google.com/search/docs/appearance/structured-data/sd-policies" rel="noopener">structured data general guidelines</a> are plain. The ones that matter most to a local business:</p>
<ul>
<li><b>Mark up only what's visible.</b> The page says: "Don't mark up content that is not visible to readers of the page." If your schema says you're open Sundays and the page doesn't, that's a problem.</li>
<li><b>No misleading markup.</b> Irrelevant or deceptive markup, such as fake reviews, is prohibited. Markup also shouldn't misrepresent ownership, affiliation or what the site is mainly for.</li>
<li><b>Be complete and relevant.</b> Mark up all visible items of a type and make sure the markup represents the page's main content.</li>
<li><b>Breaking the rules can cost you.</b> Violations can trigger a manual action that removes a page's eligibility for rich results. Google notes this does not change how the page ranks in regular web search.</li>
</ul>
<h2>What markup does and doesn't do</h2>
<p>Structured data enables rich result features; it doesn't guarantee they appear, and Google's guidelines page doesn't say it's required to rank. Google's <a href="https://developers.google.com/search/docs/appearance/ai-features" rel="noopener">AI features guidance</a> adds that there is no special schema.org markup you must add to appear in AI Overviews, and that any markup you do use must match the visible text.</p>
<h2>A sensible minimum for a small business</h2>
<ol>
<li><b>Organization or LocalBusiness</b> with your real name, URL, logo, phone and service area. Only include an address if the business publicly has one.</li>
<li><b>BreadcrumbList</b> on inner pages, matching the visible breadcrumb trail.</li>
<li><b>Article or BlogPosting</b> on posts, with the real author or organization and the true publish and modified dates. Don't change the modified date unless you changed the content.</li>
<li><b>Validate</b> before publishing with Google's Rich Results Test or the Schema Markup Validator.</li>
</ol>
<h2>What to leave out</h2>
<ul>
<li>Star ratings you wrote yourself. Don't mark up reviews that aren't real and visible.</li>
<li>Hidden FAQ text. If you have a real FAQ visible on the page, you may mark it up, but never mark up questions visitors can't see. Check Google's current Search Central documentation before promising anyone an FAQ rich result.</li>
<li>Staff or reviewers who don't exist.</li>
</ul>
<p>The theme is the same as the rest of this blog: be accurate, be visible, be real. See also <a href="/blog/using-ai-to-write-blog-posts-without-a-penalty/">using AI to write posts without a penalty</a>.</p>
`,
  sources: [
    { name: 'Google Search Central: General structured data guidelines', url: 'https://developers.google.com/search/docs/appearance/structured-data/sd-policies' },
    { name: 'Google Search Central: AI features and your website', url: 'https://developers.google.com/search/docs/appearance/ai-features' },
  ],
};
